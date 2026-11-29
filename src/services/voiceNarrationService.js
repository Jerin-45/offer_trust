/**
 * VerifyHire Voice Narration Service
 * Manages Web Speech API (speechSynthesis) and optional MP3 voiceovers.
 */

import { VOICE_CONFIG } from '../data/platformDemoNarration';

class VoiceNarrationService {
  constructor() {
    this.speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    this.audioElement = null;
    this.currentUtterance = null;
    this.voices = [];
    this.selectedVoice = null;
    this.volume = VOICE_CONFIG.defaultVolume;
    this.isMuted = false;
    this.audioCache = new Map(); // cache HEAD checks for mp3 files

    if (this.speechSupported) {
      this.initVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = () => this.initVoices();
      }
    }
  }

  initVoices() {
    if (!this.speechSupported) return;
    this.voices = window.speechSynthesis.getVoices();
    this.selectedVoice = this.pickBestEnglishVoice(this.voices);
  }

  pickBestEnglishVoice(voices) {
    if (!voices || voices.length === 0) return null;

    // 1. Try Indian English voice (e.g. en-IN, en_IN, Google Indian English, Rishi, Veena)
    const indianVoice = voices.find(v => 
      (v.lang && (v.lang.toLowerCase() === 'en-in' || v.lang.toLowerCase() === 'en_in')) ||
      (v.name && (v.name.includes('India') || v.name.includes('Indian')))
    );
    if (indianVoice) return indianVoice;

    // 2. Try British or US English voice
    const usGbVoice = voices.find(v =>
      v.lang && (v.lang.toLowerCase() === 'en-us' || v.lang.toLowerCase() === 'en-gb')
    );
    if (usGbVoice) return usGbVoice;

    // 3. Any English voice
    const anyEnglish = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('en'));
    if (anyEnglish) return anyEnglish;

    // 4. Default voice
    return voices[0] || null;
  }

  /**
   * Check if a custom MP3 audio file exists at the given path
   */
  async checkAudioFileExists(audioPath) {
    if (!audioPath) return false;
    if (this.audioCache.has(audioPath)) {
      return this.audioCache.get(audioPath);
    }

    try {
      const response = await fetch(audioPath, { method: 'HEAD' });
      const exists = response.ok;
      this.audioCache.set(audioPath, exists);
      return exists;
    } catch {
      this.audioCache.set(audioPath, false);
      return false;
    }
  }

  /**
   * Speaks narration for a step.
   * Checks for MP3 file first; falls back to Web Speech API.
   * Calls onEnd callback when speech finishes.
   */
  async speakStep({ text, audioFile, rate = VOICE_CONFIG.defaultRate, onEnd, onError, onStart }) {
    this.stop(); // Stop any active speech or audio

    if (this.isMuted) {
      return;
    }

    // 1. Check for custom recorded MP3 file first
    const hasCustomAudio = await this.checkAudioFileExists(audioFile);

    if (hasCustomAudio) {
      try {
        this.audioElement = new Audio(audioFile);
        this.audioElement.volume = this.volume;

        this.audioElement.onplay = () => {
          if (onStart) onStart({ type: 'audio', source: audioFile });
        };

        this.audioElement.onended = () => {
          if (onEnd) onEnd();
        };

        this.audioElement.onerror = () => {
          // If audio fails, fallback to speech synthesis
          this.fallbackToSpeechSynthesis({ text, rate, onEnd, onError, onStart });
        };

        const playPromise = this.audioElement.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.warn('Audio play prevented:', err);
            if (onError) onError(err);
          });
        }
        return;
      } catch (e) {
        console.warn('Error playing MP3, falling back to speech synthesis:', e);
      }
    }

    // 2. Fallback to Web Speech API
    this.fallbackToSpeechSynthesis({ text, rate, onEnd, onError, onStart });
  }

  fallbackToSpeechSynthesis({ text, rate, onEnd, onError, onStart }) {
    if (!this.speechSupported) {
      if (onError) onError(new Error('speechSynthesis not supported'));
      return;
    }

    try {
      window.speechSynthesis.cancel(); // clear queue

      // Refresh voices if not yet populated
      if (!this.selectedVoice || this.voices.length === 0) {
        this.initVoices();
      }

      const utterance = new SpeechSynthesisUtterance(text);
      this.currentUtterance = utterance;

      if (this.selectedVoice) {
        utterance.voice = this.selectedVoice;
        utterance.lang = this.selectedVoice.lang || 'en-IN';
      } else {
        utterance.lang = 'en-IN';
      }

      utterance.rate = rate || VOICE_CONFIG.defaultRate;
      utterance.pitch = VOICE_CONFIG.defaultPitch;
      utterance.volume = this.isMuted ? 0 : this.volume;

      utterance.onstart = () => {
        if (onStart) onStart({ type: 'speech', voice: this.selectedVoice?.name || 'Default' });
      };

      utterance.onend = () => {
        this.currentUtterance = null;
        if (onEnd) onEnd();
      };

      utterance.onerror = (e) => {
        this.currentUtterance = null;
        if (e.error !== 'canceled' && e.error !== 'interrupted') {
          console.warn('Speech synthesis utterance error:', e);
          if (onError) onError(e);
        }
      };

      window.speechSynthesis.speak(utterance);

      // Chrome bug workaround: SpeechSynthesis can stall if not kept alive
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch (err) {
      console.warn('Speech synthesis speak error:', err);
      if (onError) onError(err);
    }
  }

  pause() {
    if (this.audioElement && !this.audioElement.paused) {
      this.audioElement.pause();
    }
    if (this.speechSupported && window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
    }
  }

  resume() {
    if (this.audioElement && this.audioElement.paused && !this.isMuted) {
      this.audioElement.play().catch(() => {});
    }
    if (this.speechSupported && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  }

  stop() {
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement.currentTime = 0;
      this.audioElement = null;
    }
    if (this.speechSupported) {
      window.speechSynthesis.cancel();
      this.currentUtterance = null;
    }
  }

  setVolume(newVolume) {
    this.volume = Math.max(0, Math.min(1, newVolume));
    if (this.audioElement) {
      this.audioElement.volume = this.volume;
    }
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (muted) {
      this.stop();
    }
  }

  getVoiceName() {
    return this.selectedVoice?.name || 'English (Indian / International)';
  }
}

export const voiceService = new VoiceNarrationService();

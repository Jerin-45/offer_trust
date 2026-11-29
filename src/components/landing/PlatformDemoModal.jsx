import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  Maximize,
  X,
  ShieldCheck,
  Building2,
  FileText,
  Fingerprint,
  Mail,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Zap,
  Subtitles,
  Sliders,
  Volume1,
  Mic,
  MicOff,
  Info,
  QrCode,
  Bell
} from 'lucide-react';
import { DEMO_STEPS, VOICE_CONFIG } from '../../data/platformDemoNarration';
import { voiceService } from '../../services/voiceNarrationService';

const TOTAL_STEPS = DEMO_STEPS.length;

export function PlatformDemoModal({ isOpen, onClose, triggerRef }) {
  const modalRef = useRef(null);
  const videoRef = useRef(null);
  const playerContainerRef = useRef(null);

  // Video availability state
  const [hasVideo, setHasVideo] = useState(false);
  const [videoChecked, setVideoChecked] = useState(false);
  const [activeMode, setActiveMode] = useState('walkthrough'); // 'video' | 'walkthrough'

  // Custom Video Player Controls
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoMuted, setVideoMuted] = useState(true);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  const [videoCurrentTime, setVideoCurrentTime] = useState(0);

  // Walkthrough State
  const [currentStep, setCurrentStep] = useState(0);
  const [isWalkthroughPlaying, setIsWalkthroughPlaying] = useState(true);
  const [stepProgress, setStepProgress] = useState(0);
  const [salaryRevealed, setSalaryRevealed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Voice Narration & Audio Controls
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [volume, setVolume] = useState(1.0);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [speechBlocked, setSpeechBlocked] = useState(false);
  const [activeVoiceLabel, setActiveVoiceLabel] = useState('en-IN Voice');
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Keep track of timeout for inter-step pauses
  const interStepTimeoutRef = useRef(null);
  const progressTimerRef = useRef(null);

  // Check prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Check if video file exists at /videos/offertrust-demo.mp4
  useEffect(() => {
    if (!isOpen) return;

    let isMounted = true;
    const checkVideo = async () => {
      try {
        const response = await fetch('/videos/offertrust-demo.mp4', { method: 'HEAD' });
        if (isMounted) {
          if (response.ok) {
            setHasVideo(true);
            setActiveMode('video');
          } else {
            setHasVideo(false);
            setActiveMode('walkthrough');
          }
          setVideoChecked(true);
        }
      } catch (err) {
        if (isMounted) {
          setHasVideo(false);
          setActiveMode('walkthrough');
          setVideoChecked(true);
        }
      }
    };

    checkVideo();
    return () => {
      isMounted = false;
    };
  }, [isOpen]);

  // Lock body scroll and trap keyboard focus inside modal
  useEffect(() => {
    if (!isOpen) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusableSelector = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const focusables = modalRef.current?.querySelectorAll(focusableSelector);
    if (focusables && focusables.length > 0) {
      setTimeout(() => focusables[0].focus(), 120);
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleModalClose();
        return;
      }

      // Trap focus
      if (e.key === 'Tab' && modalRef.current) {
        const elements = modalRef.current.querySelectorAll(focusableSelector);
        if (elements.length === 0) return;

        const firstElement = elements[0];
        const lastElement = elements[elements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);

      // Cancel speech when closed
      voiceService.stop();
      if (triggerRef?.current) {
        triggerRef.current.focus();
      }
    };
  }, [isOpen, triggerRef]);

  // Handle modal close
  const handleModalClose = () => {
    voiceService.stop();
    if (interStepTimeoutRef.current) clearTimeout(interStepTimeoutRef.current);
    if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    onClose();
  };

  // Synchronized Voice Narration & Step Advancement
  const speakCurrentStep = () => {
    if (!isOpen || activeMode !== 'walkthrough' || !isWalkthroughPlaying) {
      return;
    }

    const stepData = DEMO_STEPS[currentStep];
    if (!stepData) return;

    // Clear any pending inter-step timeout
    if (interStepTimeoutRef.current) {
      clearTimeout(interStepTimeoutRef.current);
      interStepTimeoutRef.current = null;
    }

    setStepProgress(0);

    if (voiceEnabled) {
      setIsSpeaking(true);
      setSpeechBlocked(false);

      const estimatedDurationMs = stepData.minDurationMs || 8000;
      const startTime = Date.now();

      // Progress bar ticker while speech is active
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
      progressTimerRef.current = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const pct = Math.min(96, (elapsed / estimatedDurationMs) * 100);
        setStepProgress(pct);
      }, 80);

      voiceService.speakStep({
        text: stepData.narration,
        audioFile: stepData.audioFile,
        rate: VOICE_CONFIG.defaultRate,
        onStart: (info) => {
          setIsSpeaking(true);
          setSpeechBlocked(false);
          setActiveVoiceLabel(info.type === 'audio' ? 'Studio Audio' : voiceService.getVoiceName());
        },
        onEnd: () => {
          setIsSpeaking(false);
          setStepProgress(100);
          if (progressTimerRef.current) clearInterval(progressTimerRef.current);

          // Short pause between steps before auto-advancing
          interStepTimeoutRef.current = setTimeout(() => {
            setCurrentStep((prev) => {
              if (prev < TOTAL_STEPS - 1) {
                return prev + 1;
              } else {
                setIsWalkthroughPlaying(false);
                return prev;
              }
            });
          }, VOICE_CONFIG.pauseBetweenStepsMs);
        },
        onError: (err) => {
          setIsSpeaking(false);
          if (progressTimerRef.current) clearInterval(progressTimerRef.current);

          // If blocked by browser user gesture policy
          if (err && (err.name === 'NotAllowedError' || err.message?.includes('not allowed'))) {
            setSpeechBlocked(true);
          }

          // Advance safely via fallback duration
          interStepTimeoutRef.current = setTimeout(() => {
            setCurrentStep((prev) => (prev < TOTAL_STEPS - 1 ? prev + 1 : prev));
          }, estimatedDurationMs);
        }
      });
    } else {
      // Voice is off: advance using step duration timer
      const durationMs = stepData.minDurationMs || 8000;
      const startTime = Date.now();

      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
      progressTimerRef.current = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const pct = Math.min(100, (elapsed / durationMs) * 100);
        setStepProgress(pct);

        if (pct >= 100) {
          clearInterval(progressTimerRef.current);
          interStepTimeoutRef.current = setTimeout(() => {
            setCurrentStep((prev) => {
              if (prev < TOTAL_STEPS - 1) return prev + 1;
              setIsWalkthroughPlaying(false);
              return prev;
            });
          }, VOICE_CONFIG.pauseBetweenStepsMs);
        }
      }, 70);
    }
  };

  // Re-run speech whenever step changes or walkthrough plays
  useEffect(() => {
    if (!isOpen || activeMode !== 'walkthrough') return;

    if (isWalkthroughPlaying) {
      speakCurrentStep();
    } else {
      voiceService.pause();
    }

    return () => {
      if (interStepTimeoutRef.current) clearTimeout(interStepTimeoutRef.current);
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    };
  }, [isOpen, activeMode, currentStep, isWalkthroughPlaying, voiceEnabled]);

  // Reset salary toggle state when on step 4 (Salary Confidentiality)
  useEffect(() => {
    if (currentStep === 4) {
      const timer = setTimeout(() => setSalaryRevealed(true), 2500);
      return () => clearTimeout(timer);
    } else {
      setSalaryRevealed(false);
    }
  }, [currentStep]);

  // Video element handlers
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const duration = videoRef.current.duration || 1;
    setVideoCurrentTime(current);
    setVideoProgress((current / duration) * 100);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setVideoDuration(videoRef.current.duration || 0);
  };

  const toggleVideoPlay = () => {
    if (!videoRef.current) return;
    if (videoPlaying) {
      videoRef.current.pause();
      setVideoPlaying(false);
    } else {
      videoRef.current.play();
      setVideoPlaying(true);
    }
  };

  const toggleVideoMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoMuted;
    setVideoMuted(!videoMuted);
  };

  const handleVideoSeek = (e) => {
    if (!videoRef.current || !videoDuration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    const targetTime = pos * videoDuration;
    videoRef.current.currentTime = targetTime;
    setVideoProgress(pos * 100);
  };

  const handleFullscreen = () => {
    if (!playerContainerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      playerContainerRef.current.requestFullscreen();
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Walkthrough navigation actions
  const handleJumpToStep = (index) => {
    voiceService.stop();
    if (interStepTimeoutRef.current) clearTimeout(interStepTimeoutRef.current);
    if (progressTimerRef.current) clearInterval(progressTimerRef.current);

    setCurrentStep(index);
    setStepProgress(0);
    setIsWalkthroughPlaying(true);
  };

  const handleNextStep = () => {
    if (currentStep < TOTAL_STEPS - 1) {
      handleJumpToStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      handleJumpToStep(currentStep - 1);
    }
  };

  const handleReplayWalkthrough = () => {
    handleJumpToStep(0);
  };

  const handleToggleVoice = () => {
    const nextState = !voiceEnabled;
    setVoiceEnabled(nextState);
    voiceService.setMuted(!nextState);

    if (!nextState) {
      voiceService.stop();
    } else {
      // Re-trigger narration for current step
      setTimeout(() => speakCurrentStep(), 100);
    }
  };

  const handleVolumeChange = (newVol) => {
    setVolume(newVol);
    voiceService.setVolume(newVol);
    if (newVol > 0 && !voiceEnabled) {
      setVoiceEnabled(true);
      voiceService.setMuted(false);
    }
  };

  const handleEnableBlockedVoice = () => {
    setSpeechBlocked(false);
    setVoiceEnabled(true);
    voiceService.setMuted(false);
    speakCurrentStep();
  };

  if (!isOpen) return null;

  const currentStepData = DEMO_STEPS[currentStep] || DEMO_STEPS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleModalClose();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="platform-demo-title"
    >
      {/* Modal Frame with Blue-to-Green Gradient Border */}
      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.92, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 25 }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        className="relative w-full max-w-5xl rounded-3xl p-1 sm:p-1.5 bg-gradient-to-tr from-[#2B2BFF] via-[#39FF14]/50 to-[#2B2BFF] shadow-[0_25px_80px_rgba(43,43,255,0.4)] overflow-hidden"
      >
        {/* Inner Dark Navy Container */}
        <div className="relative rounded-[22px] bg-[#0A1128] text-white flex flex-col max-h-[92vh] overflow-hidden">
          {/* Header Bar with Three Window Dots and Monospace Title */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#070B19]/90 shrink-0">
            {/* Window Dots & Monospace Title */}
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56] shadow-xs" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E] shadow-xs" />
              <span className="w-3 h-3 rounded-full bg-[#39FF14] shadow-[0_0_8px_rgba(57,255,20,0.6)]" />

              <span
                id="platform-demo-title"
                className="text-xs sm:text-sm font-mono font-bold text-[#39FF14] tracking-wider ml-2 flex items-center gap-2"
              >
                <span>OFFERTRUST PLATFORM DEMO</span>
                <span className="hidden sm:inline-block text-[10px] bg-[#39FF14]/15 border border-[#39FF14]/40 px-2 py-0.5 rounded-full text-[#39FF14]">
                  VOICE NARRATION ACTIVE
                </span>
              </span>
            </div>

            {/* Top Right Controls: Switch Mode (if video exists) & Close */}
            <div className="flex items-center gap-2">
              {hasVideo && (
                <div className="hidden sm:flex items-center bg-white/10 rounded-full p-0.5 border border-white/10 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      voiceService.stop();
                      setActiveMode('video');
                    }}
                    className={`px-3 py-1 rounded-full font-mono text-[11px] font-bold transition-all ${
                      activeMode === 'video'
                        ? 'bg-[#39FF14] text-[#0A1128] shadow-xs'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Custom Video
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMode('walkthrough');
                      speakCurrentStep();
                    }}
                    className={`px-3 py-1 rounded-full font-mono text-[11px] font-bold transition-all ${
                      activeMode === 'walkthrough'
                        ? 'bg-[#39FF14] text-[#0A1128] shadow-xs'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Walkthrough
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleModalClose}
                aria-label="Close platform demo modal"
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[#39FF14]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Autoplay / Blocked Audio Banner Hint */}
          {speechBlocked && (
            <div className="bg-[#2B2BFF] text-white px-4 py-2 text-xs flex items-center justify-between gap-3 shadow-md border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <VolumeX className="w-4 h-4 text-[#39FF14]" />
                <span className="font-medium">Audio was blocked by browser auto-play policy.</span>
              </div>
              <button
                type="button"
                onClick={handleEnableBlockedVoice}
                className="px-3 py-1 bg-[#39FF14] hover:bg-[#32E612] text-[#0A1128] rounded-full font-heading font-black text-xs transition-all shadow-sm cursor-pointer"
              >
                Click to Enable Voice Narration
              </button>
            </div>
          )}

          {/* Main Content Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
            {activeMode === 'video' && hasVideo ? (
              /* Custom Video Player Mode */
              <div
                ref={playerContainerRef}
                className="relative rounded-2xl overflow-hidden bg-black aspect-video flex flex-col justify-between border border-white/15 group"
              >
                <video
                  ref={videoRef}
                  src="/videos/offertrust-demo.mp4"
                  poster="/videos/demo-poster.jpg"
                  autoPlay
                  muted={videoMuted}
                  playsInline
                  preload="metadata"
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onEnded={() => setVideoPlaying(false)}
                  onPlay={() => setVideoPlaying(true)}
                  onPause={() => setVideoPlaying(false)}
                  onClick={toggleVideoPlay}
                  className="w-full h-full object-contain cursor-pointer"
                />

                {!videoPlaying && (
                  <button
                    type="button"
                    onClick={toggleVideoPlay}
                    aria-label="Play video"
                    className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-[#39FF14] text-[#0A1128] flex items-center justify-center shadow-[0_0_40px_rgba(57,255,20,0.8)] hover:scale-110 active:scale-95 transition-all cursor-pointer z-20"
                  >
                    <Play className="w-8 h-8 fill-[#0A1128] ml-1" />
                  </button>
                )}

                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/95 via-black/70 to-transparent flex flex-col gap-2 z-20 opacity-95 group-hover:opacity-100 transition-opacity">
                  <div
                    onClick={handleVideoSeek}
                    className="relative w-full h-2 bg-white/20 hover:h-2.5 rounded-full cursor-pointer transition-all overflow-hidden"
                  >
                    <div
                      className="h-full bg-gradient-to-r from-[#2B2BFF] to-[#39FF14] rounded-full shadow-[0_0_10px_#39FF14]"
                      style={{ width: `${videoProgress}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-white pt-1">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={toggleVideoPlay}
                        aria-label={videoPlaying ? 'Pause video' : 'Play video'}
                        className="p-1 hover:text-[#39FF14] transition-colors"
                      >
                        {videoPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                      </button>

                      <button
                        type="button"
                        onClick={toggleVideoMute}
                        aria-label={videoMuted ? 'Unmute video' : 'Mute video'}
                        className="p-1 hover:text-[#39FF14] transition-colors"
                      >
                        {videoMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </button>

                      <span className="text-[11px] text-slate-300">
                        {formatTime(videoCurrentTime)} / {formatTime(videoDuration)}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleFullscreen}
                        aria-label="Toggle fullscreen"
                        className="p-1 hover:text-[#39FF14] transition-colors"
                      >
                        <Maximize className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Built-in Voice-Synchronized 6-Step Walkthrough */
              <div className="space-y-5">
                {/* Step Progress Indicators & Controls Header */}
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#39FF14]/20 border border-[#39FF14]/40 font-mono font-black text-xs text-[#39FF14]">
                        STEP {currentStep + 1} OF {TOTAL_STEPS}
                      </span>
                      <h4 className="text-sm sm:text-base font-heading font-black text-white">
                        {currentStepData.title}
                      </h4>
                    </div>

                    {/* Step Controls: Voice, Captions, Replay, Prev, Play/Pause, Next */}
                    <div className="flex items-center gap-2 flex-wrap self-end sm:self-auto">
                      {/* Voice On/Off Toggle */}
                      <button
                        type="button"
                        onClick={handleToggleVoice}
                        title={voiceEnabled ? 'Mute voice narration' : 'Unmute voice narration'}
                        aria-label={voiceEnabled ? 'Mute voice narration' : 'Enable voice narration'}
                        className={`p-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                          voiceEnabled
                            ? 'bg-[#39FF14]/20 text-[#39FF14] border border-[#39FF14]/40 shadow-[0_0_10px_rgba(57,255,20,0.2)]'
                            : 'bg-white/10 text-slate-400 hover:text-white border border-white/10'
                        }`}
                      >
                        {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                        <span className="text-[11px] font-mono font-bold hidden md:inline">
                          {voiceEnabled ? 'Voice ON' : 'Voice OFF'}
                        </span>
                      </button>

                      {/* Volume Slider Trigger / Container */}
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setShowVolumeSlider(!showVolumeSlider)}
                          title="Adjust Volume"
                          aria-label="Adjust voice volume"
                          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-all cursor-pointer"
                        >
                          <Sliders className="w-3.5 h-3.5" />
                        </button>

                        {showVolumeSlider && (
                          <div className="absolute right-0 top-full mt-2 p-3 rounded-2xl bg-[#070B19] border border-white/20 shadow-2xl z-30 flex items-center gap-2 w-36 animate-in fade-in zoom-in-95">
                            <Volume1 className="w-3.5 h-3.5 text-slate-400" />
                            <input
                              type="range"
                              min="0"
                              max="1"
                              step="0.05"
                              value={volume}
                              onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                              className="w-full accent-[#39FF14] cursor-pointer h-1.5 bg-white/20 rounded-lg"
                            />
                            <span className="text-[10px] font-mono text-white">{Math.round(volume * 100)}%</span>
                          </div>
                        )}
                      </div>

                      {/* Captions Toggle Button */}
                      <button
                        type="button"
                        onClick={() => setShowCaptions(!showCaptions)}
                        title={showCaptions ? 'Hide captions' : 'Show captions'}
                        aria-label={showCaptions ? 'Disable captions' : 'Enable captions'}
                        className={`p-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                          showCaptions
                            ? 'bg-[#2B2BFF] text-white border border-[#2B2BFF]/50 shadow-sm'
                            : 'bg-white/10 text-slate-400 hover:text-white border border-white/10'
                        }`}
                      >
                        <Subtitles className="w-3.5 h-3.5" />
                        <span className="text-[11px] font-mono font-bold hidden md:inline">Captions</span>
                      </button>

                      {/* Replay */}
                      <button
                        type="button"
                        onClick={handleReplayWalkthrough}
                        title="Replay walkthrough from step 1"
                        aria-label="Replay walkthrough from beginning"
                        className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-all cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>

                      {/* Previous Step */}
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        disabled={currentStep === 0}
                        aria-label="Previous step"
                        className="p-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 hover:text-white transition-all cursor-pointer"
                      >
                        <SkipBack className="w-3.5 h-3.5" />
                      </button>

                      {/* Play / Pause */}
                      <button
                        type="button"
                        onClick={() => {
                          const nextPlay = !isWalkthroughPlaying;
                          setIsWalkthroughPlaying(nextPlay);
                          if (!nextPlay) voiceService.pause();
                          else voiceService.resume();
                        }}
                        aria-label={isWalkthroughPlaying ? 'Pause narration and walkthrough' : 'Resume narration and walkthrough'}
                        className="px-3 py-1.5 rounded-xl bg-[#2B2BFF] hover:bg-[#1A1AFF] text-white font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                      >
                        {isWalkthroughPlaying ? (
                          <>
                            <Pause className="w-3.5 h-3.5 fill-white" />
                            <span className="hidden sm:inline">Pause</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-white" />
                            <span className="hidden sm:inline">Resume</span>
                          </>
                        )}
                      </button>

                      {/* Next Step */}
                      <button
                        type="button"
                        onClick={handleNextStep}
                        disabled={currentStep === TOTAL_STEPS - 1}
                        aria-label="Next step"
                        className="p-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 hover:text-white transition-all cursor-pointer"
                      >
                        <SkipForward className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* 6 Step Progress Bars */}
                  <div className="grid grid-cols-6 gap-2">
                    {DEMO_STEPS.map((step, idx) => {
                      const isPast = idx < currentStep;
                      const isCurrent = idx === currentStep;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleJumpToStep(idx)}
                          aria-label={`Jump to step ${idx + 1}: ${step.shortTitle}`}
                          className="group h-2 rounded-full bg-white/15 overflow-hidden transition-all relative cursor-pointer focus-visible:ring-1 focus-visible:ring-[#39FF14]"
                        >
                          <div
                            className={`h-full transition-all ${
                              isPast
                                ? 'w-full bg-[#39FF14]'
                                : isCurrent
                                ? 'bg-gradient-to-r from-[#2B2BFF] to-[#39FF14]'
                                : 'w-0'
                            }`}
                            style={{ width: isCurrent ? `${stepProgress}%` : undefined }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Animated Walkthrough Stage Card */}
                <div className="relative min-h-[320px] rounded-2xl bg-[#070B19] border border-white/10 p-5 sm:p-7 overflow-hidden flex flex-col justify-between shadow-inner">
                  <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#2B2BFF]/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#39FF14]/5 rounded-full blur-3xl pointer-events-none" />

                  {/* STEP 1: Upload & OCR */}
                  {currentStep === 0 && (
                    <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300 relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                        <div className="flex items-center gap-2">
                          <FileText className="w-5 h-5 text-[#39FF14]" />
                          <span className="text-xs font-mono font-bold text-white">OCR Optical Scanner Active</span>
                        </div>
                        <span className="text-xs font-mono text-[#39FF14] bg-[#39FF14]/15 px-2.5 py-0.5 rounded-full border border-[#39FF14]/30">
                          Extracted 5 Entities
                        </span>
                      </div>

                      <div className="relative rounded-xl bg-[#0A1128] border border-white/15 p-4 overflow-hidden">
                        {!reducedMotion && (
                          <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#39FF14] to-transparent shadow-[0_0_15px_#39FF14] animate-ocr-scan pointer-events-none" />
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1">
                            <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase">
                              Target Enterprise
                            </span>
                            <span className="font-heading font-black text-white text-sm text-[#39FF14] block truncate">
                              Tata Consultancy Services Ltd.
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">Corporate CIN: L22210MH1995PLC084781</span>
                          </div>

                          <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1">
                            <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase">
                              Candidate Recipient
                            </span>
                            <span className="font-heading font-bold text-white text-sm block truncate">
                              Alex Morgan
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">Software Professional (Identity Checked)</span>
                          </div>

                          <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1">
                            <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase">
                              Designation
                            </span>
                            <span className="font-heading font-bold text-white text-sm block truncate">
                              Senior Lead Cloud Architect
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">Department: Enterprise Infrastructure</span>
                          </div>

                          <div className="p-3 rounded-lg bg-[#39FF14]/10 border border-[#39FF14]/30 space-y-1">
                            <span className="text-[10px] font-mono font-bold text-[#39FF14] block uppercase">
                              Verified CTC Band
                            </span>
                            <span className="font-mono font-black text-white text-sm block">
                              ₹ 38,50,000 LPA
                            </span>
                            <span className="text-[10px] font-mono text-slate-300">Normalized Annual Package</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 font-normal leading-relaxed pt-1">
                        <strong>Forensic Action:</strong> {currentStepData.forensicAction}
                      </p>
                    </div>
                  )}

                  {/* STEP 2: SHA-256 Hashing */}
                  {currentStep === 1 && (
                    <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300 relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                        <div className="flex items-center gap-2">
                          <Fingerprint className="w-5 h-5 text-[#39FF14]" />
                          <span className="text-xs font-mono font-bold text-white">SHA-256 Engine Running</span>
                        </div>
                        <span className="text-xs font-mono text-[#39FF14] bg-[#39FF14]/15 px-2.5 py-0.5 rounded-full border border-[#39FF14]/30">
                          256-Bit Immutable Output
                        </span>
                      </div>

                      <div className="rounded-xl bg-[#0A1128] border border-white/15 p-5 space-y-3">
                        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                          Document Cryptographic Digest:
                        </span>

                        <div className="p-3.5 rounded-xl bg-black/60 border border-[#39FF14]/30 font-mono text-xs sm:text-sm text-[#39FF14] break-all tracking-wider shadow-inner">
                          e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#39FF14]/20 border border-[#39FF14]/50 rounded-full text-xs font-mono font-bold text-[#39FF14]">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Fingerprint Matched: Integrity 100% Genuine</span>
                          </div>
                          <span className="text-[11px] font-mono text-slate-400">Zero Byte Alterations</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 font-normal leading-relaxed pt-1">
                        <strong>Forensic Action:</strong> {currentStepData.forensicAction}
                      </p>
                    </div>
                  )}

                  {/* STEP 3: MCA Registry Validation */}
                  {currentStep === 2 && (
                    <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300 relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                        <div className="flex items-center gap-2">
                          <Building2 className="w-5 h-5 text-[#39FF14]" />
                          <span className="text-xs font-mono font-bold text-white">Ministry of Corporate Affairs (MCA) Live Check</span>
                        </div>
                        <span className="text-xs font-mono text-[#39FF14] bg-[#39FF14]/15 px-2.5 py-0.5 rounded-full border border-[#39FF14]/30">
                          Active Incorporated Company
                        </span>
                      </div>

                      <div className="rounded-xl bg-[#0A1128] border border-white/15 p-5 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Registered Corporate Entity</span>
                            <h5 className="text-base font-heading font-black text-white">Tata Consultancy Services Limited</h5>
                            <p className="text-xs font-mono text-[#39FF14]">CIN: L22210MH1995PLC084781</p>
                          </div>
                          <div className="px-3.5 py-1.5 rounded-full bg-[#39FF14]/20 border border-[#39FF14]/60 text-[#39FF14] font-mono font-bold text-xs flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-[#39FF14]" />
                            <span>VERIFIED ENTERPRISE</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-white/10 text-xs font-mono">
                          <div>
                            <span className="text-slate-400 block text-[10px]">INCORPORATION:</span>
                            <span className="text-white font-bold">1995 (Active 29 Yrs)</span>
                          </div>
                          <div>
                            <span className="text-slate-400 block text-[10px]">ROC LOCATION:</span>
                            <span className="text-white font-bold">RoC Mumbai</span>
                          </div>
                          <div>
                            <span className="text-slate-400 block text-[10px]">CATEGORY:</span>
                            <span className="text-white font-bold">Public Listed</span>
                          </div>
                          <div>
                            <span className="text-slate-400 block text-[10px]">TRUST SCORE:</span>
                            <span className="text-[#39FF14] font-bold">98 / 100</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 font-normal leading-relaxed pt-1">
                        <strong>Forensic Action:</strong> {currentStepData.forensicAction}
                      </p>
                    </div>
                  )}

                  {/* STEP 4: Email Domain DNS */}
                  {currentStep === 3 && (
                    <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300 relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                        <div className="flex items-center gap-2">
                          <Mail className="w-5 h-5 text-[#39FF14]" />
                          <span className="text-xs font-mono font-bold text-white">Signatory Email & Domain DNS Analysis</span>
                        </div>
                        <span className="text-xs font-mono text-[#39FF14] bg-[#39FF14]/15 px-2.5 py-0.5 rounded-full border border-[#39FF14]/30">
                          Domain Authenticated
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-red-950/30 border border-red-500/40 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold text-red-400 uppercase">Scam Impersonator Heuristic</span>
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30">FLAGGED ✗</span>
                          </div>
                          <p className="text-xs font-mono text-white break-all">careers-tcs-recruitment@gmail.com</p>
                          <p className="text-[11px] text-red-300 leading-tight">
                            Generic freemail address (@gmail/@yahoo) attempting brand spoofing. Automated high-risk warning triggered.
                          </p>
                        </div>

                        <div className="p-4 rounded-xl bg-[#39FF14]/10 border border-[#39FF14]/40 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold text-[#39FF14] uppercase">Authentic Corporate Domain</span>
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#39FF14]/20 text-[#39FF14] border border-[#39FF14]/40">VERIFIED ✓</span>
                          </div>
                          <p className="text-xs font-mono text-white break-all">talent.acquisition@tcs.com</p>
                          <p className="text-[11px] text-slate-300 leading-tight">
                            Official corporate MX records validated. Enterprise DKIM & SPF cryptographic signatures match authorized issuing entity.
                          </p>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 font-normal leading-relaxed pt-1">
                        <strong>Forensic Action:</strong> {currentStepData.forensicAction}
                      </p>
                    </div>
                  )}

                  {/* STEP 5: Salary Confidentiality */}
                  {currentStep === 4 && (
                    <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300 relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                        <div className="flex items-center gap-2">
                          <Lock className="w-5 h-5 text-[#39FF14]" />
                          <span className="text-xs font-mono font-bold text-white">Candidate Salary Sovereignty & Privacy</span>
                        </div>
                        <span className="text-xs font-mono text-[#39FF14] bg-[#39FF14]/15 px-2.5 py-0.5 rounded-full border border-[#39FF14]/30">
                          Candidate-Controlled Cryptography
                        </span>
                      </div>

                      <div className="rounded-xl bg-[#0A1128] border border-white/15 p-5 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="space-y-1">
                            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                              Verified CTC Compensation Disclosure
                            </span>
                            <div className="flex items-center gap-2 font-mono text-xl sm:text-2xl font-black">
                              <span className={salaryRevealed ? 'text-[#39FF14]' : 'text-slate-400'}>
                                {salaryRevealed ? '₹ 38,50,000 LPA' : '₹ ••,••,••• LPA (Confidential)'}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-xs font-mono text-slate-300">
                              {salaryRevealed ? 'Consent: GRANTED' : 'Consent: MASKED'}
                            </span>
                            <button
                              type="button"
                              onClick={() => setSalaryRevealed(!salaryRevealed)}
                              aria-label="Toggle candidate salary disclosure consent"
                              className="relative w-14 h-7 rounded-full bg-slate-800 p-1 transition-colors cursor-pointer border border-white/20"
                            >
                              <div
                                className={`w-5 h-5 rounded-full bg-[#39FF14] shadow-xs transition-transform ${
                                  salaryRevealed ? 'translate-x-7' : 'translate-x-0'
                                }`}
                              />
                            </button>
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300 font-mono">
                          {salaryRevealed ? (
                            <span className="text-[#39FF14] flex items-center gap-1.5">
                              <Eye className="w-4 h-4" />
                              Candidate permission active: Lateral recruiters can verify exact CTC figure.
                            </span>
                          ) : (
                            <span className="text-slate-400 flex items-center gap-1.5">
                              <EyeOff className="w-4 h-4" />
                              Zero-Knowledge protection: Recruiters verify authenticity without seeing unredacted numbers.
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 font-normal leading-relaxed pt-1">
                        <strong>Forensic Action:</strong> {currentStepData.forensicAction}
                      </p>
                    </div>
                  )}

                  {/* STEP 6: Risk Report & Verdict */}
                  {currentStep === 5 && (
                    <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300 relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="w-5 h-5 text-[#39FF14]" />
                          <span className="text-xs font-mono font-bold text-white">Final Forensic Risk Verdict</span>
                        </div>
                        <span className="text-xs font-mono text-[#39FF14] bg-[#39FF14]/15 px-2.5 py-0.5 rounded-full border border-[#39FF14]/30">
                          Confidence Index 96%
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center rounded-xl bg-[#0A1128] border border-white/15 p-5">
                        <div className="sm:col-span-5 flex flex-col items-center justify-center text-center p-3 border-b sm:border-b-0 sm:border-r border-white/10">
                          <div className="relative w-28 h-28 rounded-full border-4 border-[#39FF14] flex items-center justify-center shadow-[0_0_30px_rgba(57,255,20,0.4)]">
                            <span className="text-3xl font-heading font-black text-white">96%</span>
                          </div>
                          <span className="text-xs font-mono font-bold text-[#39FF14] uppercase mt-2">
                            High Confidence
                          </span>
                        </div>

                        <div className="sm:col-span-7 space-y-3">
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#39FF14]/20 border border-[#39FF14]/50 text-[#39FF14] text-xs font-heading font-black">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>VERIFIED GENUINE APPOINTMENT OFFER</span>
                          </div>

                          <div className="space-y-1.5 text-xs font-mono text-slate-300">
                            <p className="flex items-center gap-1.5">
                              <span className="text-[#39FF14]">✓</span> Zero fee / caution deposit demands detected
                            </p>
                            <p className="flex items-center gap-1.5">
                              <span className="text-[#39FF14]">✓</span> Corporate MCA registry active & validated
                            </p>
                            <p className="flex items-center gap-1.5">
                              <span className="text-[#39FF14]">✓</span> SHA-256 fingerprint clean (No collisions)
                            </p>
                            <p className="flex items-center gap-1.5">
                              <span className="text-[#39FF14]">✓</span> Cleared from National Blacklist Registry
                            </p>
                          </div>

                          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono">
                            <div className="flex items-center gap-2 text-[#39FF14]">
                              <QrCode className="w-4 h-4 shrink-0 text-[#39FF14]" />
                              <span className="font-bold">Digital QR Seal</span>
                            </div>
                            <span className="hidden sm:inline text-white/30">•</span>
                            <div className="flex items-center gap-1.5 text-slate-300 text-[11px]">
                              <Bell className="w-3.5 h-3.5 text-[#39FF14]" />
                              <span>Real-time alert dispatched to Candidate & HR</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <Link
                              to="/verify-offer"
                              onClick={handleModalClose}
                              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#39FF14] hover:bg-[#32E612] text-[#0A1128] font-heading font-black text-xs rounded-full shadow-[0_0_15px_rgba(57,255,20,0.5)] transition-all hover:scale-105 active:scale-95"
                            >
                              <span>Launch Verification Now</span>
                              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                            </Link>

                            <Link
                              to="/blacklist-directory"
                              onClick={handleModalClose}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white font-mono text-xs rounded-full transition-all"
                            >
                              <span>Blacklist Directory</span>
                              <ExternalLink className="w-3 h-3 text-slate-400" />
                            </Link>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 font-normal leading-relaxed pt-1">
                        <strong>Forensic Action:</strong> {currentStepData.forensicAction}
                      </p>
                    </div>
                  )}

                  {/* Subtitle / Closed Caption Box when enabled */}
                  {showCaptions && (
                    <div className="mt-4 p-3.5 rounded-xl bg-black/75 border border-[#39FF14]/30 backdrop-blur-md text-xs font-medium text-white shadow-lg animate-in fade-in flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-md bg-[#39FF14]/20 border border-[#39FF14]/40 flex items-center justify-center shrink-0 mt-0.5 text-[#39FF14]">
                        <Subtitles className="w-3.5 h-3.5" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-mono font-bold text-[#39FF14] uppercase tracking-wider block">
                          SPOKEN NARRATION (STEP {currentStep + 1}):
                        </span>
                        <p className="leading-relaxed text-slate-100 italic">
                          "{currentStepData.narration}"
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Simulator Footer Status */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#39FF14]" />
                      <span>Speech Engine: {voiceEnabled ? activeVoiceLabel : 'Muted'}</span>
                    </span>
                    <span className="text-[#39FF14]">{Math.round(((currentStep + 1) / TOTAL_STEPS) * 100)}% Complete</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Persistent Status Bar with Subtly Pulsing Status Indicators */}
          <div className="px-5 py-3 border-t border-white/10 bg-[#070B19]/95 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-slate-300 shrink-0">
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#39FF14] animate-status-pulse" />
                <span>SHA-256 Engine: Online</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#39FF14] animate-status-pulse" />
                <span>MCA Registry: Synced</span>
              </div>

              <div className="hidden sm:flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#39FF14] animate-status-pulse" />
                <span>DNS Guard: Active</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono">
              <span className="hidden sm:inline">Pace: 0.95 Rate</span>
              <span>
                Press <kbd className="px-1.5 py-0.5 rounded-md bg-white/10 text-white font-bold">Esc</kbd> to close
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

========================================================================
OfferTrust Platform Demo Audio Voiceover Directory
========================================================================

By default, OfferTrust utilizes the browser's Web Speech API (speechSynthesis)
with a clear English voice (preferring an Indian English voice like en-IN, 
falling back to en-US) at a calm pace (0.95 rate).

If you prefer using pre-recorded high-quality studio audio voiceovers, 
simply place MP3 files in this directory:

  public/audio/step-1.mp3
  public/audio/step-2.mp3
  public/audio/step-3.mp3
  public/audio/step-4.mp3
  public/audio/step-5.mp3
  public/audio/step-6.mp3

When these files exist, OfferTrust will automatically detect and play them 
in sync with each corresponding step's animation and captions!
If an audio file is not present, OfferTrust seamlessly uses speechSynthesis.

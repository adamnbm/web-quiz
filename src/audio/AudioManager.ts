import bgmHomeSrc from '../assets/sounds/backsound_home.mp3';

export class AudioManager {
  private bgmAudio: HTMLAudioElement | null = null;
  private storyBgmAudio: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private isBgmPlaying: boolean = false;
  private volume: number = 0.5;

  constructor() {
    // Only instantiate Web Audio API when user interacts
  }

  private initAudioCtx() {
    if (!this.audioCtx) {
      this.audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  public playBGM() {
    if (this.isBgmPlaying) return;

    if (!this.bgmAudio) {
      this.bgmAudio = new Audio(bgmHomeSrc);
      this.bgmAudio.loop = true;
      this.bgmAudio.volume = this.volume;
    }

    // Stop story BGM if playing
    if (this.storyBgmAudio) {
      this.storyBgmAudio.pause();
    }

    this.bgmAudio.play()
      .then(() => {
        this.isBgmPlaying = true;
      })
      .catch((err) => {
        console.warn('Failed to play BGM:', err);
      });
  }

  public playStoryBGM() {
    this.initAudioCtx();
    
    // Stop main menu BGM
    if (this.bgmAudio && this.isBgmPlaying) {
      this.bgmAudio.pause();
      this.isBgmPlaying = false; // We use isBgmPlaying mainly for the global toggle
    }

    // Since we don't have a story MP3 yet, use Web Audio API to create a mysterious drone
    if (!this.audioCtx) return;
    
    const osc = this.audioCtx.createOscillator();
    const gainNode = this.audioCtx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(80, this.audioCtx.currentTime); 
    osc.frequency.linearRampToValueAtTime(85, this.audioCtx.currentTime + 10);
    osc.frequency.linearRampToValueAtTime(80, this.audioCtx.currentTime + 20);
    
    gainNode.gain.setValueAtTime(0, this.audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.05 * this.volume, this.audioCtx.currentTime + 3);

    osc.connect(gainNode);
    gainNode.connect(this.audioCtx.destination);
    
    osc.start();
    // In a real app we'd keep track of this to stop it, but for a placeholder this is okay.
  }

  public stopBGM() {
    if (this.bgmAudio && this.isBgmPlaying) {
      this.bgmAudio.pause();
      this.isBgmPlaying = false;
    }
  }

  public toggleBGM(): boolean {
    if (this.isBgmPlaying) {
      this.stopBGM();
      return false;
    } else {
      this.playBGM();
      return true;
    }
  }

  public setVolume(vol: number) {
    this.volume = vol;
    if (this.bgmAudio) this.bgmAudio.volume = vol;
  }

  public playHoverSFX() {
    this.initAudioCtx();
    if (!this.audioCtx) return;
    
    const osc = this.audioCtx.createOscillator();
    const gainNode = this.audioCtx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, this.audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, this.audioCtx.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.02, this.audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.1);
    
    osc.connect(gainNode);
    gainNode.connect(this.audioCtx.destination);
    
    osc.start();
    osc.stop(this.audioCtx.currentTime + 0.1);
  }

  public playClickSFX() {
    this.initAudioCtx();
    if (!this.audioCtx) return;

    const osc = this.audioCtx.createOscillator();
    const gainNode = this.audioCtx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(400, this.audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, this.audioCtx.currentTime + 0.15);
    
    gainNode.gain.setValueAtTime(0.05, this.audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.15);
    
    osc.connect(gainNode);
    gainNode.connect(this.audioCtx.destination);
    
    osc.start();
    osc.stop(this.audioCtx.currentTime + 0.15);
  }

  public playTypingSFX() {
    this.initAudioCtx();
    if (!this.audioCtx) return;

    const osc = this.audioCtx.createOscillator();
    const gainNode = this.audioCtx.createGain();
    
    osc.type = 'square';
    osc.frequency.setValueAtTime(800 + Math.random() * 200, this.audioCtx.currentTime);
    
    gainNode.gain.setValueAtTime(0.01, this.audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.05);
    
    osc.connect(gainNode);
    gainNode.connect(this.audioCtx.destination);
    
    osc.start();
    osc.stop(this.audioCtx.currentTime + 0.05);
  }

  public playSuccessSFX() {}

  public playPaperSFX() {
    this.initAudioCtx();
    if (!this.audioCtx) return;

    // A short rustling/crinkle sound using filtered noise
    const bufferSize = this.audioCtx.sampleRate * 0.15;
    const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize); // Fade out
    }
    const source = this.audioCtx.createBufferSource();
    source.buffer = buffer;

    const filter = this.audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(3000, this.audioCtx.currentTime);
    filter.Q.setValueAtTime(0.5, this.audioCtx.currentTime);

    const gainNode = this.audioCtx.createGain();
    gainNode.gain.setValueAtTime(0.08, this.audioCtx.currentTime);

    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.audioCtx.destination);
    source.start();
  }

  public get isPlaying(): boolean {
    return this.isBgmPlaying;
  }
}

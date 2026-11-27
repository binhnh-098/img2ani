export class AudioGraph {
  private ctx: AudioContext | null = null;
  private source: MediaElementAudioSourceNode | null = null;
  private gain: GainNode | null = null;
  private dest: MediaStreamAudioDestinationNode | null = null;
  private audioEl: HTMLAudioElement | null = null;

  attach(audioEl: HTMLAudioElement) {
    if (this.audioEl === audioEl) return;
    this.audioEl = audioEl;
    if (!this.ctx) this.ctx = new AudioContext();
    if (!this.source) {
      this.source = this.ctx.createMediaElementSource(audioEl);
      this.gain = this.ctx.createGain();
      this.dest = this.ctx.createMediaStreamDestination();
      this.source.connect(this.gain);
      this.gain.connect(this.ctx.destination);
      this.gain.connect(this.dest);
    }
  }

  getStreamTracks(): MediaStreamTrack[] {
    return this.dest ? this.dest.stream.getAudioTracks() : [];
  }

  scheduleFadeOut(totalDuration: number) {
    if (!this.ctx || !this.gain) return;
    const now = this.ctx.currentTime;
    this.gain.gain.cancelScheduledValues(now);
    this.gain.gain.setValueAtTime(1, now);
    const fadeStart = Math.max(0, totalDuration - 1.5);
    this.gain.gain.setValueAtTime(1, now + fadeStart);
    this.gain.gain.linearRampToValueAtTime(0, now + totalDuration);
  }

  resumeIfNeeded() {
    void this.ctx?.resume();
  }
}

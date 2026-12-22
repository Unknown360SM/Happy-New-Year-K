export class SoundManager {
  constructor({ fireworkSrc, volume = 0.45, tickSrc = null, tickVolume = 0.35 }) {
    this.audio = new Audio(fireworkSrc);
    this.audio.loop = true;
    this.audio.volume = volume;

    this.tickAudio = tickSrc ? new Audio(tickSrc) : null;
    this.tickVolume = tickVolume;
    if (this.tickAudio) {
      this.tickAudio.volume = tickVolume;
    }

    this.enabled = true;
    this.isCelebrationPlaying = false;
    this.lastTickSecond = null;
    this.fireworkUnlocked = false;
    this.tickUnlocked = false;
  }

  unlock(skipTick = false) {
    const prime = (media, isActiveNow, onDone) => {
      if (!media) return;
      const prevMuted = media.muted;
      media.muted = true;
      media.play()
        .then(() => {
          if (!isActiveNow()) {
            media.pause();
            media.currentTime = 0;
          }
          media.muted = prevMuted;
          onDone();
        })
        .catch(() => {
          media.muted = prevMuted;
        });
    };

    if (!this.fireworkUnlocked && !this.isCelebrationPlaying) {
      prime(this.audio, () => this.isCelebrationPlaying, () => {
        this.fireworkUnlocked = true;
      });
    }
    if (!skipTick && !this.tickUnlocked && this.lastTickSecond === null) {
      prime(this.tickAudio, () => this.lastTickSecond !== null, () => {
        this.tickUnlocked = true;
      });
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.play();
    } else {
      this.pause();
    }
    return this.enabled;
  }

  play() {
    if (!this.enabled) return;
    this.stopTick();
    this.isCelebrationPlaying = true;
    this.audio.muted = false;
    this.audio.play()
      .then(() => { this.fireworkUnlocked = true; })
      .catch(() => {});
  }

  pause() {
    this.isCelebrationPlaying = false;
    this.audio.pause();
  }

  playTick(seconds) {
    if (!this.enabled || !this.tickAudio) return;
    if (this.lastTickSecond === seconds) return;
    this.lastTickSecond = seconds;

    // Slight volume boost in the final 10 seconds
    const boost = seconds <= 10 ? 1.35 : 1;
    this.tickAudio.volume = Math.min(this.tickVolume * boost, 1);
    this.tickAudio.currentTime = 0;
    this.tickAudio.play()
      .then(() => { this.tickUnlocked = true; })
      .catch(() => {});
  }

  stopTick() {
    if (!this.tickAudio) return;
    this.tickAudio.pause();
    this.tickAudio.currentTime = 0;
    this.lastTickSecond = null;
  }
}
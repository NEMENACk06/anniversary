import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["audio", "button", "icon"]

  connect() {
    this.isPlaying = false
    // Try to autoplay when user interacts with page
    document.addEventListener('click', this.tryAutoplay.bind(this), { once: true })
    document.addEventListener('touchstart', this.tryAutoplay.bind(this), { once: true })
  }

  tryAutoplay() {
    if (!this.isPlaying && this.hasAudioTarget) {
      this.audioTarget.volume = 0.1
      this.audioTarget.play()
        .then(() => {
          this.isPlaying = true
          this.updateIcon()
        })
        .catch(e => console.log("Autoplay blocked:", e))
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.audioTarget.pause()
      this.isPlaying = false
    } else {
      this.audioTarget.play()
      this.isPlaying = true
    }
    this.updateIcon()
  }

  updateIcon() {
    if (this.hasIconTarget) {
      this.iconTarget.textContent = this.isPlaying ? "🔊" : "🔇"
    }
  }
}
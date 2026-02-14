import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["initial", "revealed", "hearts"]

  reveal() {
    this.initialTarget.classList.add("hidden")
    this.revealedTarget.classList.remove("hidden")
    this.createHeartBurst()
  }

  createHeartBurst() {
    const hearts = ["❤️", "💕", "💖", "💗", "💓", "💞", "💘", "💝"]
    const container = this.heartsTarget
    
    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        const heart = document.createElement("div")
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)]
        heart.className = "absolute text-4xl animate-heart-burst"
        heart.style.left = "50%"
        heart.style.top = "50%"
        heart.style.setProperty("--tx", `${(Math.random() - 0.5) * window.innerWidth}px`)
        heart.style.setProperty("--ty", `${(Math.random() - 0.5) * window.innerHeight}px`)
        container.appendChild(heart)
        
        setTimeout(() => heart.remove(), 1500)
      }, i * 30)
    }
  }
}

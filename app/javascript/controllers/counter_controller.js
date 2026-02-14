import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["years", "days", "hours", "minutes", "seconds"]

  connect() {
    // Start date: February 14, 2021 at 00:55
    this.startDate = new Date(2021, 1, 15, 0, 55, 0) // Month is 0-indexed
    this.update()
    this.interval = setInterval(() => this.update(), 1000)
  }

  disconnect() {
    if (this.interval) {
      clearInterval(this.interval)
    }
  }

  update() {
    const now = new Date()
    const diff = now - this.startDate

    // Calculate time components
    const seconds = Math.floor(diff / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)
    
    // Calculate years (approximate, accounting for leap years)
    const years = Math.floor(days / 365)
    const remainingDays = Math.floor(days % 365)
    const remainingHours = hours % 24
    const remainingMinutes = minutes % 60
    const remainingSeconds = seconds % 60

    // Update the DOM
    if (this.hasYearsTarget) this.yearsTarget.textContent = years
    if (this.hasDaysTarget) this.daysTarget.textContent = remainingDays
    if (this.hasHoursTarget) this.hoursTarget.textContent = remainingHours
    if (this.hasMinutesTarget) this.minutesTarget.textContent = remainingMinutes
    if (this.hasSecondsTarget) this.secondsTarget.textContent = remainingSeconds
  }
}

# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).

# Clear existing memories
Memory.destroy_all

puts "Creating romantic memories..."

memories = [
  {
    title: "The Day We Met",
    description: "The moment our eyes met across the room, I knew my life would never be the same. Your smile lit up my world, and in that instant, my heart found its home. Little did I know, this was the beginning of the most beautiful journey of my life.",
    date: Date.new(2021, 2, 14),
    position: 1
  },
  {
    title: "Our First Date",
    description: "Butterflies, nervous laughter, and the feeling that time stood still when you looked at me. That evening was magical — the start of a love story I never knew I was waiting for. Every moment felt like a scene from a movie.",
    date: Date.new(2021, 3, 1),
    position: 2
  },
  {
    title: "First Trip Together",
    description: "Adventure became our middle name that day. Exploring new places with you by my side, I realized that it's not about the destination — it's about who you're with. Every journey with you feels like discovering a whole new world.",
    date: Date.new(2021, 6, 15),
    position: 3
  },
  {
    title: "First Anniversary",
    description: "One year of love, one year of growth, one year of us. I couldn't believe how much we had shared in just 365 days. Here's to the first of many anniversaries, my love.",
    date: Date.new(2022, 2, 14),
    position: 4
  },
  {
    title: "Moving In Together",
    description: "Making a house a home with you. Every corner now holds our memories, every room echoes with our laughter. This isn't just where we live — it's where our love grows stronger every single day.",
    date: Date.new(2023, 8, 20),
    position: 5
  },
  {
    title: "Our Special Traditions",
    description: "Sunday morning coffee, movie nights under blankets, dancing in the kitchen while cooking dinner. These little moments have become the most precious treasures of our relationship.",
    date: Date.new(2024, 5, 10),
    position: 6
  },
  {
    title: "Growing Together",
    description: "Through every challenge and every triumph, we've grown stronger together. You've been my rock, my cheerleader, and my safe place. Thank you for being the best partner I could ever ask for.",
    date: Date.new(2025, 1, 1),
    position: 7
  },
  {
    title: "5 Years Together",
    description: "Five beautiful years, and I fall deeper in love with you every single day. You are my past, my present, and my forever. Here's to a lifetime of more memories together, my love. 💕",
    date: Date.new(2026, 2, 14),
    position: 8
  }
]

memories.each do |memory_data|
  Memory.create!(memory_data)
  puts "  Created: #{memory_data[:title]}"
end

puts "\n✅ Created #{Memory.count} romantic memories!"
puts "💕 Your Valentine's website is ready!"

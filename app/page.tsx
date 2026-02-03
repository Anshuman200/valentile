'use client'

import { useState } from 'react'

export default function Home() {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [yesClicked, setYesClicked] = useState(false)
  const [noButtonSize, setNoButtonSize] = useState(100)
  const [yesButtonSize, setYesButtonSize] = useState(100)
  const [attempts, setAttempts] = useState(0)

  const handleNoHover = () => {
    // Move the No button to a random position within the card
    const randomX = Math.random() * 300 - 150
    const randomY = Math.random() * 200 - 100
    setNoButtonPosition({ x: randomX, y: randomY })
    
    // Make No button smaller and Yes button bigger with each attempt
    setNoButtonSize(prev => Math.max(prev - 10, 40))
    setYesButtonSize(prev => Math.min(prev + 15, 200))
    setAttempts(prev => prev + 1)
  }

  const handleYesClick = () => {
    setYesClicked(true)
  }

  const messages = [
    "Are you sure? 🥺",
    "Please think again! 💔",
    "Come on, give it a chance! 💕",
    "You're breaking my heart! 😢",
    "Just click Yes already! 💘"
  ]

  const getMessage = () => {
    if (attempts < messages.length) {
      return messages[attempts]
    }
    return "I'm not giving up! 💝"
  }

  if (yesClicked) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        {/* Floating hearts background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute text-4xl heart-float opacity-60"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            >
              ❤️
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-2xl w-full text-center relative z-10 border-4 border-pink-300">
          <div className="text-8xl mb-6 pulse-heart">💕</div>
          <h1 className="text-5xl font-bold text-valentine-red mb-6">
            Yay! I knew you'd say Yes! 🎉
          </h1>
          <p className="text-2xl text-gray-700 mb-6">
            You just made me the happiest person in the world! 💖
          </p>
          <p className="text-xl text-gray-600 mb-8">
            I can't wait to make this Valentine's Day special with you! 🌹
          </p>
          <div className="flex gap-3 justify-center text-4xl">
            <span className="pulse-heart">💝</span>
            <span className="pulse-heart" style={{ animationDelay: '0.3s' }}>💖</span>
            <span className="pulse-heart" style={{ animationDelay: '0.6s' }}>💗</span>
            <span className="pulse-heart" style={{ animationDelay: '0.9s' }}>💓</span>
            <span className="pulse-heart" style={{ animationDelay: '1.2s' }}>💕</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute text-3xl heart-float opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          >
            💖
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-xl w-full text-center relative z-10 border-4 border-pink-300">
        <div className="text-6xl mb-6 pulse-heart">💝</div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-valentine-red mb-4">
          Will You Be My Valentine?
        </h1>
        
        <p className="text-xl text-gray-600 mb-8">
          I've been waiting for this moment... 💕
        </p>

        {attempts > 0 && (
          <p className="text-lg text-valentine-pink mb-4 font-semibold animate-bounce">
            {getMessage()}
          </p>
        )}

        <div className="relative h-32 flex items-center justify-center gap-6">
          <button
            onClick={handleYesClick}
            className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-bold py-4 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200 z-20"
            style={{
              fontSize: `${yesButtonSize}%`,
            }}
          >
            Yes! 💖
          </button>
          
          <button
            onMouseEnter={handleNoHover}
            onTouchStart={handleNoHover}
            className="bg-gray-300 hover:bg-gray-400 text-gray-700 font-bold py-4 px-8 rounded-full shadow-lg transition-all duration-200 absolute"
            style={{
              transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
              transition: 'transform 0.3s ease-out',
              fontSize: `${noButtonSize}%`,
            }}
          >
            No 😢
          </button>
        </div>

        <p className="text-sm text-gray-400 mt-8">
          (Hint: The answer is Yes! 😉)
        </p>
      </div>
    </div>
  )
}

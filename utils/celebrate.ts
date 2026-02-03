import confetti from 'canvas-confetti'

const fire = (options: confetti.Options) =>
    confetti({
        ticks: 200,
        gravity: 0.8,
        decay: 0.9,
        scalar: 1,
        ...options,
    })

export const celebrate = () => {
    // 🔥 Top-Left
    fire({
        particleCount: 120,
        angle: 45,
        spread: 70,
        origin: { x: 0, y: 0 },
    })

    // 🔥 Top-Right
    fire({
        particleCount: 120,
        angle: 135,
        spread: 70,
        origin: { x: 1, y: 0 },
    })

    // 🔥 Bottom-Left
    fire({
        particleCount: 120,
        angle: -45,
        spread: 70,
        origin: { x: 0, y: 1 },
    })

    // 🔥 Bottom-Right
    fire({
        particleCount: 120,
        angle: -135,
        spread: 70,
        origin: { x: 1, y: 1 },
    })

    // ✨ Extra sparkle burst (Diwali magic)
    const duration = 2500
    const end = Date.now() + duration

    const interval = setInterval(() => {
        if (Date.now() > end) {
            clearInterval(interval)
            return
        }

        fire({
            particleCount: 250,
            spread: 360,
            startVelocity: 25,
            origin: {
                x: Math.random(),
                y: Math.random(),
            },
        })
    }, 300)
}

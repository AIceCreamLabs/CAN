"use client"

import { useEffect } from "react"
import { motion, useAnimation } from "framer-motion"

export default function IntroAnimation({ onFinish }: { onFinish: () => void }) {
  const redControls = useAnimation()
  const canControls = useAnimation()
  const cControls = useAnimation()
  const aControls = useAnimation()
  const nControls = useAnimation()

  useEffect(() => {
    const run = async () => {
      // Spell out C ... A ... N
      await cControls.start({ opacity: 1, transition: { duration: 0.5 } })
      await new Promise(r => setTimeout(r, 200))
      await aControls.start({ opacity: 1, transition: { duration: 0.5 } })
      await new Promise(r => setTimeout(r, 200))
      await nControls.start({ opacity: 1, transition: { duration: 0.5 } })

      // Hold so viewer can read it
      await new Promise(r => setTimeout(r, 700))

      // Header button: px-6 (24px left), py-2 (8px top), w-20 h-20 (80x80px)
      const btnLeft = 24
      const btnTop = 8
      const btnSize = 80

      // clip-path inset: top, right-from-edge, bottom-from-edge, left
      const right = window.innerWidth - btnLeft - btnSize
      const bottom = window.innerHeight - btnTop - btnSize

      // CAN text center needs to land at the button's center
      const targetX = (btnLeft + btnSize / 2) - window.innerWidth / 2
      const targetY = (btnTop + btnSize / 2) - window.innerHeight / 2

      const ease: [number, number, number, number] = [0.76, 0, 0.24, 1]
      const duration = 1.2

      // Red collapses into button shape, CAN text moves to button center
      await Promise.all([
        redControls.start(
          { clipPath: `inset(${btnTop}px ${right}px ${bottom}px ${btnLeft}px)` },
          { duration, ease }
        ),
        canControls.start(
          { x: targetX, y: targetY },
          { duration, ease }
        ),
      ])

      onFinish()
    }

    run()
  }, [])

  return (
    <div className="fixed inset-0 z-[999] pointer-events-none">
      {/* Red screen — clip-path collapses it into the button square */}
      <motion.div
        animate={redControls}
        initial={{ clipPath: "inset(0px 0px 0px 0px)" }}
        className="absolute inset-0 bg-[#D62828]"
        style={{ willChange: "clip-path" }}
      />

      {/* CAN text — floats free of the clip, moves to button center */}
      <motion.div
        animate={canControls}
        className="absolute w-20 h-20 flex flex-col justify-between p-3"
        style={{
          left: "50%",
          top: "50%",
          marginLeft: "-40px",
          marginTop: "-40px",
        }}
      >
        <div className="flex justify-start items-start">
          <motion.span
            animate={cControls}
            initial={{ opacity: 0 }}
            className="text-2xl font-semibold text-white leading-none"
          >
            C
          </motion.span>
        </div>
        <div className="flex justify-between items-start">
          <motion.span
            animate={aControls}
            initial={{ opacity: 0 }}
            className="text-2xl font-semibold text-white leading-none"
          >
            A
          </motion.span>
          <motion.span
            animate={nControls}
            initial={{ opacity: 0 }}
            className="text-2xl font-semibold text-white leading-none"
          >
            N
          </motion.span>
        </div>
      </motion.div>
    </div>
  )
}

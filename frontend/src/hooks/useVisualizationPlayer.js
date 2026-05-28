import { useCallback, useEffect, useRef, useState } from 'react'

export function useVisualizationPlayer(steps, onComplete) {
  const [stepIndex, setStepIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(50)
  const timerRef = useRef(null)

  const maxIndex = Math.max(0, steps.length - 1)
  const currentStep = steps[stepIndex] ?? null
  const finished = stepIndex >= maxIndex && steps.length > 0

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }

  const delay = () => Math.max(50, 1100 - speed * 10)

  const goNext = useCallback(() => {
    setStepIndex((i) => {
      if (i >= maxIndex) {
        setIsPlaying(false)
        onComplete?.()
        return i
      }
      return i + 1
    })
  }, [maxIndex, onComplete])

  useEffect(() => {
    clearTimer()
    if (!isPlaying || finished) return
    timerRef.current = setTimeout(goNext, delay())
    return clearTimer
  }, [isPlaying, stepIndex, speed, finished, goNext])

  const play = () => {
    if (finished) {
      restart()
      setIsPlaying(true)
      return
    }
    setIsPlaying(true)
  }

  const pause = () => {
    setIsPlaying(false)
    clearTimer()
  }

  const restart = () => {
    clearTimer()
    setIsPlaying(false)
    setStepIndex(0)
  }

  const step = () => {
    if (!finished) goNext()
  }

  return {
    stepIndex,
    currentStep,
    isPlaying,
    speed,
    setSpeed,
    play,
    pause,
    restart,
    step,
    finished,
    setStepIndex,
  }
}

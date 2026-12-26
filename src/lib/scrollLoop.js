/**
 * Runs `frame` on animation frames while a scroll scene needs updating.
 * It starts on scroll and resize; `frame(now)` returns true to be called again on the next frame
 * (an animation is still settling) or false to wait for the next scroll.
 * Returns { kick, stop }: call `kick` to wake the loop from elsewhere, `stop` to clean up.
 */
export function createScrollLoop(frame) {
  let raf = 0
  const run = (now) => {
    raf = 0
    if (frame(now)) raf = requestAnimationFrame(run)
  }
  const kick = () => {
    if (!raf) raf = requestAnimationFrame(run)
  }
  window.addEventListener('scroll', kick, { passive: true })
  window.addEventListener('resize', kick)
  kick()
  return {
    kick,
    stop: () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', kick)
    },
  }
}

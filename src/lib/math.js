// Small maths helpers shared by the scroll scenes. Every easing takes and returns a value in 0..1.

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v))
export const clamp01 = (v) => clamp(v, 0, 1)
export const lerp = (a, b, t) => a + (b - a) * t

/** Smoothstep: gentle at both ends. */
export const smoothstep = (p) => {
  const t = clamp01(p)
  return t * t * (3 - 2 * t)
}

/** Smootherstep: even gentler at both ends than smoothstep. */
export const smootherstep = (p) => {
  const t = clamp01(p)
  return t * t * t * (t * (6 * t - 15) + 10)
}

/** Cubic ease in-out (GSAP "power3.inOut"). */
export const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/** Cubic ease out (GSAP "power3.out"). */
export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

/** Soft sine in-out. */
export const easeSine = (t) => 0.5 - 0.5 * Math.cos(Math.PI * clamp01(t))

/**
 * Returns a function that moves `current` towards `target` each call, at a speed that is
 * independent of the frame rate (`rate` is how quickly it catches up, per second).
 */
export const createFollower = (rate) => {
  let last = 0
  return (current, target) => {
    const now = performance.now()
    const gap = last ? (now - last) / 1000 : 0
    const dt = gap > 0 && gap < 0.1 ? gap : 1 / 60
    last = now
    return current + (target - current) * (1 - Math.exp(-dt * rate))
  }
}

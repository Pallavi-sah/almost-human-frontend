import useIsDesktop from '../../hooks/useIsDesktop'

/** Renders the scaled, scroll-driven `Desktop` version above 1180px and the stacked `Mobile` version below it. */
export default function Adaptive({ Desktop, Mobile }) {
  const isDesktop = useIsDesktop()
  return isDesktop ? <Desktop /> : <Mobile />
}

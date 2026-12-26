import { DESKTOP_QUERY } from '../lib/designScale'
import useMediaQuery from './useMediaQuery'

/** True when the window is wide enough for the scaled desktop layout. */
export default function useIsDesktop() {
  return useMediaQuery(DESKTOP_QUERY)
}

import BriefBanner from './BriefBanner'
import { CtaBannerStatic } from './CtaBanner'
import useIsDesktop from '../../../hooks/useIsDesktop'

export default function Banner() {
  const isDesktop = useIsDesktop()
  return isDesktop ? <BriefBanner /> : <CtaBannerStatic />
}

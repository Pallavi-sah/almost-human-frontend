import BriefBanner from './BriefBanner'
import { CtaBannerStatic } from './CtaBanner'
import useMediaQuery from '../../../hooks/useMediaQuery'

export default function Banner() {
  const isDesktop = useMediaQuery('(min-width: 73.8125rem)')
  return isDesktop ? <BriefBanner /> : <CtaBannerStatic />
}

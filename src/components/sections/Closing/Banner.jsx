import BriefBanner from './BriefBanner'
import { CtaBannerStatic } from './CtaBanner'
import Adaptive from '../../ui/Adaptive'

export default function Banner() {
  return <Adaptive Desktop={BriefBanner} Mobile={CtaBannerStatic} />
}

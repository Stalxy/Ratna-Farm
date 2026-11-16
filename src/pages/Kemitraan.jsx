import KemitraanHero from '../components/Kemitraan/KemitraanHero'
import StatsKemitraan from '../components/Kemitraan/StatsKemitraan'
import Mitra from '../components/Kemitraan/Mitra'
import AlurKerjasama from '../components/Kemitraan/AlurKerjasama'
import FormPengajuan from '../components/Kemitraan/FormPengajuan'
import FaqKemitraan from '../components/Kemitraan/FaqKemitraan'
import CtaWhatsApp from '../components/Kemitraan/CtaWhatsApp'

export default function Kemitraan() {
  return (
    <>
      <KemitraanHero />
      <div className="flow-root bg-zumthor">
        <StatsKemitraan />
        <Mitra />
        <AlurKerjasama />
      </div>
      <FormPengajuan />
      <FaqKemitraan />
      <CtaWhatsApp />
    </>
  )
}
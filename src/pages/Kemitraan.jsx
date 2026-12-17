import KemitraanHero from '../components/Kemitraan/KemitraanHero'
import StatsBar from '../components/Beranda/StatsBar'
import Mitra from '../components/Kemitraan/Mitra'
import AlurKerjasama from '../components/Kemitraan/AlurKerjasama'
import FormPengajuan from '../components/Kemitraan/FormPengajuan'
import FaqKemitraan from '../components/Kemitraan/FaqKemitraan'
import CtaWhatsApp from '../components/Kemitraan/CtaWhatsApp'

const statsKemitraan = [
  { value: '35+', title: 'Mitra Restoran & Katering' },
  { value: '100%', title: 'Garansi Kualitas Segar' },
  { value: '500+ KG', title: 'Kapasitas / Siklus Kolam' },
  { value: '24/7', title: 'Pendampingan Teknis' },
]

export default function Kemitraan() {
  return (
    <>
      <KemitraanHero />
      <StatsBar items={statsKemitraan} />
      <div className="flow-root bg-zumthor">
        <Mitra />
        <AlurKerjasama />
      </div>
      <FormPengajuan />
      <FaqKemitraan />
      <CtaWhatsApp />
    </>
  )
}
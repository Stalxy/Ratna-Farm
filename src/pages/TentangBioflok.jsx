import BioflokHero from '../components/TentangBioflok/BioflokHero'
import StatsBar from '../components/Beranda/StatsBar'
import Perbandingan from '../components/TentangBioflok/Perbandingan'
import LimaKeunggulan from '../components/TentangBioflok/LimaKeunggulan'
import ProsesKerja from '../components/TentangBioflok/ProsesKerja'
import CtaBeli from '../components/TentangBioflok/CtaBeli'

const statsBioflok = [
  { value: '7', title: 'Kolam Terintegrasi' },
  { value: '0%', title: 'Endapan Lumpur' },
  { value: '100%', title: 'Organik & Alami' },
  { value: 'TIAP MINGGU', title: 'Panen Bergilir' },
]

export default function TentangBioflok() {
  return (
    <>
      <BioflokHero />
      <StatsBar items={statsBioflok} />
      <Perbandingan />
      <LimaKeunggulan />
      <ProsesKerja />
      <CtaBeli />
    </>
  )
}
import KatalogHeader from '../components/Produk/KatalogHeader'
import KatalogProduk from '../components/Produk/KatalogProduk'
import BannerSkala from '../components/Produk/BannerSkala'
// Bar "Sudah Punya Kode Pesanan?" sama persis dengan di Beranda, jadi dipakai ulang
import LacakPesanan from '../components/Beranda/LacakPesanan'

export default function Produk() {
  return (
    <div className="bg-zumthor">
      <KatalogHeader />
      <KatalogProduk />
      <BannerSkala />
      <LacakPesanan />
    </div>
  )
}
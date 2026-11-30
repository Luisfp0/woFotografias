import { PortfolioShowcase } from '../../components/PortfolioShowcase'
import image1 from '../../assets/gallerySports/image1.jpg'
import image2 from '../../assets/gallerySports/image2.jpg'
import image3 from '../../assets/gallerySports/image3.jpg'
import image4 from '../../assets/gallerySports/image4.jpg'
import image5 from '../../assets/gallerySports/image5.jpg'
import image6 from '../../assets/gallerySports/image6.jpg'

export const GallerySports = () => {
  const images = [image1, image2, image3, image4, image5, image6]
  return (
    <main className="min-h-screen w-full flex justify-center pt-15 md:pt-18 lg:pt-22 pb-2">
      <PortfolioShowcase
        gridConfig="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
        portfolioImages={images}
        title="Esportes"
        compactFirstRows
      />
    </main>
  )
}

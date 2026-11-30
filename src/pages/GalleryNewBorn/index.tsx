import { PortfolioShowcase } from '../../components/PortfolioShowcase'
import image1 from '../../assets/galleryNewBorn/image1.jpg'
import image2 from '../../assets/galleryNewBorn/image2.jpg'
import image3 from '../../assets/galleryNewBorn/image3.jpg'
import image4 from '../../assets/galleryNewBorn/image4.jpg'
import image5 from '../../assets/galleryNewBorn/image5.jpg'
import image6 from '../../assets/galleryNewBorn/image6.jpg'
import image7 from '../../assets/galleryNewBorn/image7.jpg'
import image8 from '../../assets/galleryNewBorn/image8.jpg'

export const GalleryNewBorn = () => {
  const images = [
    image3,
    image5,
    image6,
    image8,
    image7,
    image1,
    image4,
    image2,
  ]
  return (
    <main className="min-h-screen w-full flex justify-center pt-15 md:pt-18 lg:pt-22 pb-2">
      <PortfolioShowcase
        gridConfig="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
        portfolioImages={images}
        title="Newborn"
        compactFirstRows
      />
    </main>
  )
}

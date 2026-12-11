import { useState } from 'react'
import type { PortfolioShowcaseProps, SelectedImage } from './types'
import { CloseIcon } from '../../assets/svgs/CloseIcon'
import { NextIcon } from '../../assets/svgs/nextIcon'

export const PortfolioShowcase = ({
  portfolioImages,
  gridConfig,
  title,
  compactFirstRows = false,
}: PortfolioShowcaseProps) => {
  const [selectedImage, setSelectedImage] = useState<SelectedImage | null>(null)

  const handleNextPrevImage = (nextPrev: 'next' | 'prev') => {
    if (!selectedImage) return

    const offset = nextPrev === 'next' ? 1 : -1
    const nextIndex =
      (selectedImage.index + offset + portfolioImages.length) %
      portfolioImages.length

    setSelectedImage({ image: portfolioImages[nextIndex], index: nextIndex })
  }

  return (
    <>
      {selectedImage && (
        <>
          <div
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-1 cursor-pointer bg-black peer modal-backdrop"
          />
          <img
            className="fixed left-1/2 top-1/2 z-1 w-[calc(100vw-2rem)] max-h-[calc(100dvh-8rem)] -translate-x-1/2 -translate-y-1/2 object-contain rounded-2xl sm:w-lg sm:rounded-3xl md:w-2xl lg:w-4xl"
            src={selectedImage.image}
            alt="Imagem ampliada"
          />
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Fechar imagem ampliada"
            className="
            fixed right-3 top-3 z-1 h-9 w-9 sm:right-5 sm:top-5 sm:h-10 sm:w-10
            cursor-pointer text-white transition-transform duration-200
            hover:scale-110 hover:text-black
            peer-hover:scale-110 peer-hover:text-black"
          >
            <CloseIcon className="h-full w-full" />
          </button>
          <button
            onClick={() => {
              handleNextPrevImage('next')
            }}
            aria-label="Próxima imagem"
            className="fixed right-3 top-1/2 z-2 flex h-10 w-10 -translate-y-1/2 rotate-180 items-center justify-center rounded-full bg-black/20 transition-transform duration-200 hover:scale-110 hover:cursor-pointer sm:right-5 sm:h-14 sm:w-14"
          >
            <NextIcon className="h-7 w-7 text-white hover:text-black sm:h-10 sm:w-10" />
          </button>
          <button
            onClick={() => {
              handleNextPrevImage('prev')
            }}
            aria-label="Imagem anterior"
            className="fixed left-3 top-1/2 z-2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/20 transition-transform duration-200 hover:scale-110 hover:cursor-pointer sm:left-5 sm:h-14 sm:w-14"
          >
            <NextIcon className="h-7 w-7 text-white hover:text-black sm:h-10 sm:w-10" />
          </button>
        </>
      )}
      <div className="flex flex-col gap-5 items-center">
        {title && (
          <h1 className="text-lg sm:text-2xl font-bold text-center">{title}</h1>
        )}
        <div
          className={`${gridConfig ? gridConfig : 'grid grid-cols-2 lg:grid-cols-4'} w-full gap-0`}
        >
          {portfolioImages.map((image, index) => {
            return (
              <img
                onClick={() => setSelectedImage({ image, index })}
                src={image}
                key={index}
                className={`w-full break-inside-avoid object-cover hover:brightness-50 cursor-pointer ${
                  compactFirstRows
                    ? index < 6
                      ? 'aspect-[3/3]'
                      : 'aspect-[2/3]'
                    : ''
                }`}
                alt={`Portfolio Item ${index}`}
              />
            )
          })}
        </div>
      </div>
    </>
  )
}

import { Link } from 'react-router-dom'
import profilePicture from '../../assets/about/profilePicture.jpg'

export const About = () => {
  return (
    <section className="min-h-screen w-full pt-20 pb-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5">
        <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-neutral-500">
          <span className="h-px w-8 bg-neutral-900" />
          SOBRE O FOTÓGRAFO
        </p>
        <div className="flex w-full flex-col items-center gap-10 lg:flex-row">
          <div className="flex w-full flex-col items-center gap-10 lg:w-1/2 lg:items-start">
            <h1 className="max-w-xl text-center text-4xl font-bold tracking-tight sm:text-5xl lg:text-left lg:text-6xl">
              A emoção da conquista merece ser lembrada
            </h1>
            <div className="flex w-full flex-col items-center gap-2 lg:items-start">
              <div className="flex flex-col gap-2">
                <div>
                  <p className="text-base text-neutral-600 sm:text-lg">
                    Sou Wanderson, fotógrafo esportivo em Goiânia.
                  </p>
                  <p className="max-w-lg text-start text-base text-neutral-600 sm:text-lg">
                    Mais do que o resultado, registro a dedicação, a emoção e a
                    história por trás de cada prova
                  </p>
                </div>
                <p className="text-sm font-medium text-neutral-500">
                  Wanderson Oliveira <span className="mx-2">·</span> 28 anos
                  <span className="mx-2">·</span> Goiânia, GO
                </p>
              </div>
            </div>
            <div className="flex w-full flex-wrap justify-center gap-3 lg:justify-start">
              <Link
                to="/gallery"
                className="bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-700"
              >
                Ver galerias
              </Link>
              <a
                href="https://www.instagram.com/wo.fotografia/"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-neutral-300 px-6 py-3 text-sm font-semibold transition-colors hover:border-black"
              >
                Instagram
              </a>
            </div>
          </div>
          <figure className="relative w-full max-w-lg lg:w-1/2">
            <img
              src={profilePicture}
              alt="Wanderson em um evento esportivo"
              className="aspect-4/5 w-full rounded-lg object-cover object-center"
            />
            <figcaption className="absolute bottom-4 left-4 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em]">
              Fotografia esportiva <span className="text-neutral-400">/</span>{' '}
              Goiânia
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

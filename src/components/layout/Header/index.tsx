import wo_logo from '../../../../public/wo_logo.png'
import { Link } from 'react-router-dom'
import { MobileMenu } from '../MobileMenu'

export const Header = () => {
  return (
    <div className="w-full sm:px-5 md:px-10 lg:px-16 px-5 gap-4 fixed z-1 bg-white">
      <div className="flex justify-between items-center w-full gap-10">
        <Link to="/home" aria-label="Página inicial">
          <img
            src={wo_logo}
            alt="WO Fotografia"
            className="h-14 cursor-pointer hover:scale-110 md:h-16 lg:h-18"
          />
        </Link>
        <nav
          className="flex w-full hidden sm:hidden md:block lg:block"
          aria-label="Navegação principal desktop"
        >
          <ul className="flex gap-6 text-xs font-bold md:text-sm lg:text-base">
            <li>
              <Link to="/home">Home</Link>
            </li>
            <li>
              <Link to="/gallery">Galerias</Link>
            </li>
          </ul>
        </nav>
        <MobileMenu/>
      </div>
    </div>
  )
}

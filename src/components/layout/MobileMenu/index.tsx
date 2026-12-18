import { useState } from "react";
import { Link } from "react-router-dom";
import { HamburguerIcon } from "../../../assets/svgs/HamburguerIcon";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="menu-mobile"
        aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
      >
        <HamburguerIcon height={30} width={30} />
      </button>

      <nav
        id="menu-mobile"
        aria-label="Navegação principal mobile"
        aria-hidden={!isOpen}
        className={`fixed inset-y-0 right-0 h-dvh w-50 rounded-lg bg-white p-4 shadow-lg
          transition-all duration-300 ease-out
          ${
            isOpen
              ? "translate-x-0 opacity-100 pointer-events-auto"
              : "translate-x-full opacity-0 pointer-events-none"
          }`}
      >
        <ul className="flex flex-col gap-4 text-sm font-bold text-zinc-800">
          <li>
            <Link
              to="/home"
              tabIndex={isOpen ? 0 : -1}
              onClick={() => setIsOpen(false)}
            >
              Início
            </Link>
          </li>
          <li>
            <Link
              to="/gallery"
              tabIndex={isOpen ? 0 : -1}
              onClick={() => setIsOpen(false)}
            >
              Galerias
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

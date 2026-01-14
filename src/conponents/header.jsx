import { useState } from "react";

/* ===============================
   Navigation Configuration
================================ */
const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#Contact" },
];

/* ===============================
   Header Component
================================ */
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.label} {...item} />
          ))}

          <a
            href="https://wa.me/919766863457?text=Hi%20Omkar,%20I%20want%20to%20hire%20you"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 px-5 py-2 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          >
            Hire Me
          </a>

        </nav>

        {/* Mobile Menu Button */}
        <MenuButton isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} />
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden bg-white border-t border-gray-200 px-6 py-6 flex flex-col gap-4">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.label}
              {...item}
              mobile
              onClick={() => setIsOpen(false)}
            />
          ))}
        </nav>
      )}
    </header>
  );
}

/* ===============================
   Reusable Components
================================ */

const Logo = () => (
  <h1 className="text-2xl font-bold tracking-wide text-gray-900">
    Omkar<span className="text-blue-600">.</span>
  </h1>
);

const NavLink = ({ label, href, mobile = false, onClick }) => (
  <a
    href={href}
    onClick={onClick}
    className={
      mobile
        ? "text-lg font-medium text-gray-800 hover:text-blue-600 transition"
        : "relative font-medium text-gray-700 hover:text-gray-900 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all hover:after:w-full"
    }
  >
    {label}
  </a>
);

const MenuButton = ({ isOpen, onToggle }) => (
  <button
    aria-label="Toggle Menu"
    onClick={onToggle}
    className="md:hidden text-gray-800"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-7 w-7"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      {isOpen ? (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M6 18L18 6M6 6l12 12"
        />
      ) : (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 6h16M4 12h16M4 18h16"
        />
      )}
    </svg>
  </button>
);

export default Header;
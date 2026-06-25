export default function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-12 px-8 py-4 rounded-full bg-white/70 backdrop-blur-md border border-[#D8BBB5]/30 shadow-sm">

        {/* Logo */}
        

        {/* Links */}
        <ul className="flex items-center gap-2 text-stone-700">

          <li>
            <a
              href="#home"
              className="px-5 py-2 rounded-full hover:bg-[#D8BBB5]/30 hover:text-[#725765] transition-all duration-300"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#about"
              className="px-5 py-2 rounded-full hover:bg-[#AAB5A2]/25 hover:text-[#5C6956] transition-all duration-300"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="px-5 py-2 rounded-full hover:bg-[#D8BBB5]/30 hover:text-[#725765] transition-all duration-300"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#certificates"
              className="px-5 py-2 rounded-full hover:bg-[#AAB5A2]/25 hover:text-[#5C6956] transition-all duration-300"
            >
              Certificates
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="px-5 py-2 rounded-full hover:bg-[#D8BBB5]/30 hover:text-[#725765] transition-all duration-300"
            >
              Contact
            </a>
          </li>

        </ul>
      </div>
    </nav>
  );
}
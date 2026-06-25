import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";

import {
  MdEmail,
  MdPhone,
} from "react-icons/md";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-[#F4ECE8] py-32 px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto text-center">

        {/* Decorative Blob */}
        <div className="absolute left-20 top-10 w-72 h-72 rounded-full bg-[#AAB5A2]/15 blur-3xl"></div>

        <div className="absolute right-20 bottom-10 w-72 h-72 rounded-full bg-[#D8BBB5]/15 blur-3xl"></div>

        {/* Heading */}
        <p className="uppercase tracking-[0.3em] text-[#AAB5A2] mb-3">
          GET IN TOUCH
        </p>

        <h2 className="heading-font text-5xl lg:text-7xl text-[#2D2D2D] mb-6">
          Let's Connect
        </h2>


        {/* Contact Links */}
<div className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-16 relative z-10">

  {/* Email */}
  <a
    href="mailto:niharamariam2005@gmail.com"
    className="flex flex-col items-center text-center group"
  >
    <div className="w-24 h-24 rounded-full bg-[#FBF8F4] border border-[#D8BBB5]/40 flex items-center justify-center text-5xl text-[#B8978D] shadow-sm group-hover:scale-110 group-hover:bg-[#D8BBB5]/15 transition-all duration-300">
      <MdEmail />
    </div>

    <p className="mt-4 text-stone-700 text-sm md:text-base break-all">
      niharamariam2005@gmail.com
    </p>
  </a>

  {/* GitHub */}
  <a
    href="https://github.com/niharaoommen2005"
    target="_blank"
    rel="noopener noreferrer"
    className="flex flex-col items-center text-center group"
  >
    <div className="w-24 h-24 rounded-full bg-[#FBF8F4] border border-[#D8BBB5]/40 flex items-center justify-center text-5xl text-[#B8978D] shadow-sm group-hover:scale-110 group-hover:bg-[#AAB5A2]/15 transition-all duration-300">
      <FaGithub />
    </div>

    <p className="mt-4 text-stone-700 text-sm md:text-base">
      @niharaoommen2005
    </p>
  </a>

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/in/nihara-oommen/"
    target="_blank"
    rel="noopener noreferrer"
    className="flex flex-col items-center text-center group"
  >
    <div className="w-24 h-24 rounded-full bg-[#FBF8F4] border border-[#D8BBB5]/40 flex items-center justify-center text-5xl text-[#B8978D] shadow-sm group-hover:scale-110 group-hover:bg-[#D8BBB5]/15 transition-all duration-300">
      <FaLinkedinIn />
    </div>

    <p className="mt-4 text-stone-700 text-sm md:text-base">
      Nihara Oommen
    </p>
  </a>

  {/* Phone */}
  <a
    href="tel:+919606149532"
    className="flex flex-col items-center text-center group"
  >
    <div className="w-24 h-24 rounded-full bg-[#FBF8F4] border border-[#D8BBB5]/40 flex items-center justify-center text-5xl text-[#B8978D] shadow-sm group-hover:scale-110 group-hover:bg-[#AAB5A2]/15 transition-all duration-300">
      <MdPhone />
    </div>

    <p className="mt-4 text-stone-700 text-sm md:text-base">
      +91 96061 49532
    </p>
  </a>

</div>

        {/* Footer Text */}
        <p className="mt-16 text-stone-500">
          © 2026 Nihara Oommen
        </p>

      </div>
    </section>
  );
}
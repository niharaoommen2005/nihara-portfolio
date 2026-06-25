import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#F7F2EC] flex justify-center">
      {/* Background Portfolio Text */}
     

      <div className="w-full max-w-[1400px] px-8 lg:px-12">
        <div className="min-h-screen flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
          
          {/* LEFT SIDE */}
          <div className="w-full lg:w-[42%] relative z-20">
            
            {/* Decorative Stars */}
            <div className="absolute -left-4 top-8 text-[60px] text-[#D8BBB5]/60">
              ✦
            </div>

            <div className="absolute right-12 top-28 text-[40px] text-[#AAB5A2]/60">
              ✦
            </div>

            <div className="absolute left-44 bottom-10 text-[80px] text-[#D8BBB5]/40">
              ✦
            </div>

            <div className="-translate-x-4 lg:-translate-x-10">
              <p className="text-2xl md:text-3xl lg:text-4xl tracking-wide text-stone-600 mb-4">
                Hi, I'm
              </p>

              <h1 className="heading-font text-[5rem] md:text-[8rem] lg:text-[11rem] xl:text-[13rem] leading-[0.9] text-[#2D2D2D]">
                NIHARA
              </h1>

              <p className="mt-6 text-xl md:text-2xl lg:text-3xl xl:text-4xl text-stone-800 max-w-2xl leading-tight">
                Developer, problem solver, musician
                <br />
                — and whatever catches my interest next :)
              </p>

             <a
  href="#contact"
  className="
    inline-block
    mt-12
    px-10
    py-5
    rounded-full
    border
    border-[#D8BBB5]
    text-[#725765]
    hover:bg-[#D8BBB5]/20
    hover:scale-105
    transition-all
    duration-300
  "
>
  Contact Me
</a>
            </div>
          </div>




          {/* RIGHT SIDE */}
          <div className="w-full lg:w-[58%] flex justify-center mt-12 lg:mt-0">

  <div className="relative w-full max-w-[900px]">

    {/* PORTFOLIO */}
    <div className="absolute -bottom-2 -right-40 z-0 hidden lg:block pointer-events-none">
      {Array.from({ length: 6 }).map((_, i) => (
        <h1
          key={i}
          className={`heading-font text-[8rem] xl:text-[10rem] leading-[0.65] ${
            i % 2 === 0
              ? "text-[#AAB5A2]/20"
              : "text-[#D8BBB5]/15"
          }`}
        >
          PORTFOLIO
        </h1>
      ))}
    </div>

    {/* SAGE ARCH */}
    <div className="absolute inset-0 flex justify-center z-0">
      <div className="w-[220px] h-[450px] md:w-[350px] md:h-[450px] lg:w-[450px] lg:h-[650px] bg-[#AAB5A2]/35 rounded-t-full rounded-b-[40px]" />
    </div>

    {/* PINK BLOB */}
    <div className="absolute bottom-0 right-0 w-40 h-40 lg:w-56 lg:h-56 rounded-full bg-[#D8BBB5]/35 z-0" />

    {/* SMALL ACCENT */}
    <div className="absolute top-20 left-10 w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-[#D8BBB5]/20 z-0" />

    {/* DOT GRID */}
    <div className="absolute top-24 right-10 grid grid-cols-3 gap-2 z-20">
      {[...Array(9)].map((_, i) => (
        <div
          key={i}
          className="w-2 h-2 rounded-full bg-[#AAB5A2]"
        />
      ))}
    </div>

    {/* IMAGE */}
    <Image
      src="/images/nihara.png"
      alt="Nihara"
      width={1000}
      height={1200}
      priority
      className="relative z-10 w-full h-auto -translate-y-20"
    />

  </div>
</div>
        </div>
      </div>
    </section>
  );
}
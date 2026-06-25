export default function About() {
  return (
    <section
      id="about"
      className="bg-[#EEF2EA] py-32 lg:py-40 px-8 lg:px-16"
    >
      <div className="max-w-4xl mx-auto relative">

        {/* Section Label */}
        <p className="uppercase tracking-[0.3em] text-[#AAB5A2] mb-4">
          ABOUT
        </p>

    
        {/* About Text */}
        <div className="max-w-6xl">
          <p className="text-xl lg:text-2xl leading-relaxed text-stone-700">
            Hey, I'm Nihara!!
            <br /><br />

            I'm a third-year Computer Science student at VIT Chennai with a strong interest in AI/ML, web development, and cybersecurity.

            <br /><br />

            I love building things, solving problems, and exploring new technologies. Whether it's developing projects, leading initiatives, or learning something completely new, I'm always looking for opportunities to challenge myself and grow.

            <br /><br />

            I'm currently the President of Cyscom, VIT Chennai's cybersecurity club, after previously serving as Management Lead. Beyond tech, I've been part of a professional choir, performed with a band, run a small business, and somehow collected more hobbies than I can keep track of.

            <br /><br />

            At the end of the day, I'm driven by curiosity, creativity, and the excitement of figuring out what I can build next.
          </p>
        </div>

      {/* Large Pink Blob */}
<div className="absolute -bottom-10 -right-10 w-48 h-48 lg:w-64 lg:h-64 rounded-full bg-[#D8BBB5]/35 z-0" />

{/* Sage Blob */}
<div className="absolute top-20 -left-8 w-40 h-40 lg:w-52 lg:h-52 rounded-full bg-[#AAB5A2]/30 z-0" />

      </div>
    </section>
  );
}
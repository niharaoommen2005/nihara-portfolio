"use client";

import Image from "next/image";
import { useState } from "react";

const certificates = [
  "/certificates/cert1.png",
  "/certificates/cert2.jpg",
  "/certificates/cert3.png",
  "/certificates/cert4.png",
  "/certificates/cert5.png",
  "/certificates/cert6.png",
  "/certificates/cert7.png",
  "/certificates/cert8.png",
  "/certificates/cert9.png",
  "/certificates/cert10.png",
  "/certificates/cert11.png",
];

export default function Certificates() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section
      id="certificates"
      className="relative bg-[#F7F2EC] py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-[#AAB5A2] mb-3">
            ACHIEVEMENTS
          </p>

          <h2 className="heading-font text-5xl lg:text-7xl text-[#2D2D2D]">
            Certificates
          </h2>
        </div>

        {/* Showcase Area */}
        <div className="relative py-16">

          {/* Sage Background Arch */}
          <div
            className="
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-[1200px]
              h-[500px]
              bg-[#AAB5A2]/12
              rounded-t-full
              rounded-b-[60px]
              z-0
            "
          />

          {/* Pink Blob */}
          <div
            className="
              absolute
              right-0
              top-0
              w-72
              h-72
              rounded-full
              bg-[#D8BBB5]/25
              blur-3xl
              z-0
            "
          />

          {/* Sage Blob */}
          <div
            className="
              absolute
              left-0
              bottom-0
              w-72
              h-72
              rounded-full
              bg-[#AAB5A2]/25
              blur-3xl
              z-0
            "
          />

          {/* Carousel */}
          <div className="relative z-10 overflow-hidden">
            <div className="flex gap-8 w-max animate-scroll">

              {[...certificates, ...certificates].map((cert, index) => (
                <div
                  key={index}
                  onClick={() => setSelected(cert)}
                  className="
                    relative
                    w-[500px]
                    h-[350px]
                    shrink-0
                    rounded-[32px]
                    overflow-hidden
                    bg-[#FBF8F4]
                    border
                    border-[#E7DDD5]
                    shadow-md
                    transition-all
                    duration-300
                    hover:scale-105
                    hover:shadow-xl
                    cursor-pointer
                  "
                >
                  <Image
                    src={cert}
                    alt={`Certificate ${index + 1}`}
                    fill
                    className="object-contain p-4"
                  />
                </div>
              ))}

            </div>
          </div>

        </div>

      </div>

      {/* Fullscreen Modal */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/75 z-[100] flex items-center justify-center p-8"
          onClick={() => setSelected(null)}
        >
          <div className="relative w-[90vw] max-w-6xl h-[85vh]">
            <Image
              src={selected}
              alt="Certificate"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
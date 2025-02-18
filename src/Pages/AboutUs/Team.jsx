import React from "react";
import TaemBg from "../../assets/About/TeamBg.jpg";

export default function Team() {
  return (
    <div className="bg-secondary">
      {/* Header */}
      <div className="relative bg-gray-800 pb-32">
        <div className="absolute inset-0">
          <img
            className="h-full w-full object-cover object-center"
            src={TaemBg}
            alt="Team BG"
          />
          <div
            className="absolute inset-0 bg-black opacity-70"
            aria-hidden="true"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            Conosci il nostro team
          </h1>
          <p className="mt-6 max-w-3xl text-xl text-gray-300">
            Al Verdi13, siamo orgogliosi del nostro team di professionisti
            appassionati e dedicati. Qui puoi conoscere meglio i membri del
            nostro staff, scoprire le loro esperienze e competenze, e
            comprendere il loro contributo alla magia del nostro bistrot.
          </p>
        </div>
      </div>

      {/* Overlapping cards */}
      <section
        className="relative z-10 mx-auto -mt-32 max-w-7xl px-6 pb-20 lg:px-8"
        aria-labelledby="contact-heading"
      >
        <h2 className="sr-only" id="contact-heading">
          Contact us
        </h2>
        <div className="grid grid-cols-1 gap-y-20 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-0"></div>
      </section>
    </div>
  );
}

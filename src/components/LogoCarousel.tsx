import React from "react";
import Image from "next/image";
import befilerLG from "../../public/logos/clients_Logo/logos.png";
import tirsol from "../../public/logos/clients_Logo/tirsol.png";
import acca from "../../public/logos/clients_Logo/Acca_logo.png";
import abacus from "../../public/logos/clients_Logo/abacus.png";
import sm from "../../public/logos/clients_Logo/salman-and-raheel-logo.png";

function LogoCarousel() {
  const images = [befilerLG, tirsol, acca, abacus, sm]; // Original set of logos

  return (
    <div className=" relative overflow-hidden mx-auto w-full   mb-10">
      <div className="flex items-center justify-between">

      <div className=" gap-4">
        <p className="text-xs uppercase tracking-[0.25em] text-cyan-200/70">Clients</p>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl"> Our Partners & Collaborators</h2>
     
        </div>
        <a
          href="#contact"
          className="hidden rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:border-cyan-200 hover:text-white sm:inline-flex"
          >
          Talk to us
        </a>
          </div>
      <div className=" flex animate-scroll">
        {[...images, ...images].map((image, index) => (
          // Double the array for seamless looping
          <div
            key={index}
            className="min-w-[60%] sm:min-w-[25%] md:min-w-[20%] lg:min-w-[15%] mx-8 flex justify-center items-center"
          >
            <Image
              src={image}
              alt={`Logo ${index + 1}`}
              className="w-28 h-32 sm:w-32 sm:h-32 md:w-36 md:h-36 object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default LogoCarousel;
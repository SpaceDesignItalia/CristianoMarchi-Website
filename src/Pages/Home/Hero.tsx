import HeroImg from "../../assets/Home/HomeHero.jpg";
import { Button } from "@heroui/button";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

export default function Hero() {
  return (
    <div
      className="h-screen relative"
      style={{
        backgroundImage: `url(${HeroImg})`, // Imposta l'immagine di sfondo
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay scuro */}
      <div className="absolute inset-0 bg-black opacity-70" />

      <div className="h-screen flex justify-center mx-auto max-w-5xl py-32 sm:py-48 lg:py-56 relative">
        <div className="flex flex-col justify-center items-center text-center">
          <motion.h1
            className="text-5xl font-bold tracking-tight text-white sm:text-7xl"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Un partner esperto per la tua azienda
          </motion.h1>
          <motion.p
            className="mt-8 text-lg leading-8 text-gray-200 sm:w-3/4 px-2 sm:px-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Da oltre 10 anni, collaboriamo con aziende e professionisti per
            offrire consulenze integrate, soluzioni concrete e supporto fiscale
            efficace e tempestivo.
          </motion.p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button
              size="lg"
              color="primary"
              className="hover:scale-105 duration-500"
            >
              <span className="flex items-center">
                <Icon
                  icon="material-symbols:lightbulb-2-rounded"
                  className="w-5 h-5 mr-2"
                />
                Scopri di più sui nostri servizi
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

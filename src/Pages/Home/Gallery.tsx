import React from "react";
import { motion } from "framer-motion";

interface TimelineEvent {
  year: number;
  title: string;
  description: string;
}

const timelineData: TimelineEvent[] = [
  {
    year: 2020,
    title: "Lorem ipsum dolor sit amet",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    year: 2021,
    title: "Lorem ipsum dolor sit amet",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    year: 2022,
    title: "Lorem ipsum dolor sit amet",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
];

export default function Gallery() {
  return (
    <div className="container mx-auto p-8 min-h-screen bg-primary-foreground py-24">
      <motion.h1
        className="text-5xl font-bold text-center mb-16 text-primary"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        La Nostra Storia
      </motion.h1>

      <div className="relative max-w-6xl mx-auto">
        {/* Linea della timeline */}
        <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-primary transform -translate-x-1/2" />

        <div className="relative space-y-24">
          {timelineData.map((event, index) => (
            <motion.div
              key={event.year}
              className={`relative flex items-center ${
                index % 2 === 0 ? "flex-row" : "flex-row-reverse"
              }`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              {/* Card principale */}
              <div className="w-5/12">
                <motion.div
                  className="bg-card/50 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-border/50 group hover:shadow-2xl hover:border-primary/50 transition-all duration-500"
                  whileHover={{ scale: 1.03, y: -5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <motion.div
                      className="text-5xl font-bold bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {event.year}
                    </motion.div>
                    <div className="h-1 flex-grow bg-gradient-to-r from-primary/50 to-transparent rounded-full" />
                  </div>

                  <motion.h3
                    className="text-2xl font-semibold mb-4 text-foreground/90"
                    whileHover={{ x: 5 }}
                  >
                    {event.title}
                  </motion.h3>

                  <p className="text-muted-foreground/90 leading-relaxed text-lg">
                    {event.description}
                  </p>
                </motion.div>
              </div>

              {/* Punto centrale della timeline */}
              <motion.div
                className="absolute left-1/2 w-4 h-4 bg-primary border-4 border-background rounded-full transform -translate-x-1/2 z-10"
                whileHover={{ scale: 1.5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

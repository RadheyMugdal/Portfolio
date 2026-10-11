"use client";
import { motion } from "motion/react";
import Link from "next/link";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";

const games = [
  {
    id: "angle",
    name: "Angle",
    emoji: "📐",
    description:
      "A daily geometry guessing game — guess the angle in 4 tries, then construct it yourself.",
    playUrl: "https://angle.radheymugdal.com",
  },
  {
    id: "meowdoku",
    name: "Meowdoku",
    emoji: "🐱",
    description:
      "Cat logic puzzle with 271 levels — one cat per row, column and region, none touching.",
    playUrl: "https://meowdoku.radheymugdal.com",
  },
];

const fadeUpVariant = {
  hidden: { opacity: 0, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

const Games = () => {
  return (
    <motion.div className="max-w-2xl space-y-8 mx-4 md:mx-auto">
      <div className="space-y-4">
        <motion.h3
          className="text-xl font-semibold"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          Games
        </motion.h3>
        <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {games.map((game, index) => (
            <motion.div
              key={game.id}
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="pt-3 group overflow-hidden h-full">
                <div className="w-[calc(100%-24px)] rounded-md overflow-hidden mx-auto h-[120px] relative bg-muted/50 flex items-center justify-center text-6xl">
                  <span aria-hidden>{game.emoji}</span>
                </div>
                <div className="flex flex-col flex-1 justify-between gap-4">
                  <CardHeader className="px-4 space-y-1">
                    <CardTitle className="text-xl">{game.name}</CardTitle>
                    <CardDescription>{game.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="px-4">
                    <Link href={game.playUrl} target="_blank">
                      <Button className="w-full">▶ Play</Button>
                    </Link>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <motion.div
        className="flex items-center justify-center"
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <Link href="https://games.radheymugdal.com" target="_blank">
          <Button variant={"outline"}>Browse all games</Button>
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default Games;

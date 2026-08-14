import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, MapPin, Star } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import logoAsset from "@/assets/cafe-beni-logo.png.asset.json";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  const fade = useTransform(scrollY, [0, 500], [1, 0.3]);

  return (
    <section id="home" className="relative isolate min-h-dvh overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 -z-10 scale-110">
        <img
          src={heroImg}
          alt="Warm interior of Café Béni at golden hour with a barista pouring coffee"
          width={1920}
          height={1280}
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brown-deep/75 via-brown-deep/65 to-brown-deep/45" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
      </motion.div>

      <span className="bean-float absolute top-1/3 left-[8%] -z-10 size-4 rounded-full bg-butter/40 blur-[1px]" />
      <span
        className="bean-float absolute top-1/4 right-[12%] -z-10 size-6 rounded-full bg-butter/25 blur-[2px]"
        style={{ animationDelay: "1.5s" }}
      />
      <span
        className="bean-float absolute bottom-1/4 left-[22%] -z-10 size-3 rounded-full bg-sage/40"
        style={{ animationDelay: "3s" }}
      />

      <motion.div
        style={{ opacity: fade }}
        className="mx-auto flex min-h-dvh max-w-5xl flex-col items-center justify-center px-5 pt-28 pb-24 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 rounded-full border border-butter/40 bg-brown-deep/30 px-4 py-2 text-[0.7rem] tracking-[0.28em] text-butter uppercase backdrop-blur-md"
        >
          <Star className="size-3.5 fill-butter" aria-hidden="true" /> 4.6 · Three Branches in
          Pampanga
        </motion.p>

        <motion.img
          src={logoAsset.url}
          alt="Café Béni logo"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 h-auto w-[min(75%,22rem)] object-contain sm:w-[min(70%,26rem)] lg:w-[min(60%,30rem)]"
        />

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 text-[clamp(2.25rem,6vw,5rem)] leading-[1.05] text-cream"
        >
          A Taste of the
          <span className="block italic text-butter">Blessed Life</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg"
        >
          Experience handcrafted coffee, premium meals, and a cozy atmosphere
          <br className="hidden sm:block" /> where every visit feels like home.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row"
        >
          <a
            href="#menu"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-butter px-8 text-sm font-semibold text-brown-deep shadow-lift transition-transform duration-300 hover:-translate-y-0.5"
          >
            View Menu
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
          <a
            href="#visit"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-cream/40 px-8 text-sm font-semibold text-cream transition-colors duration-300 hover:bg-cream/15"
          >
            <MapPin className="size-4" aria-hidden="true" /> Visit Us
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
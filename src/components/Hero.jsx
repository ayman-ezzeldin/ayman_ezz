import { motion } from "framer-motion";
import { styles } from "../styles";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative mx-auto min-h-[calc(100svh-80px)] w-full flex flex-col justify-between pb-10"
    >
      {/* Hero Content */}
      <div
        className={`relative z-10 mx-auto w-full flex-1 max-w-7xl flex flex-row items-start gap-5 ${styles.paddingX} pt-8 sm:pt-12 md:pt-16`}
      >
        {/* Vertical Accent Line */}
        <motion.div
          initial={{ opacity: 0, scaleY: 0 }}
          animate={{ opacity: 1, scaleY: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ transformOrigin: "top" }}
          className="mt-2 flex flex-col items-center flex-shrink-0"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              delay: 0.25,
              duration: 0.4,
              ease: "easeOut",
            }}
            className="h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-white shadow-[0_0_18px_rgba(128,77,238,0.65)]"
          />

          <div className="h-40 w-1 bg-gradient-to-b from-white via-primary to-transparent sm:h-72" />
        </motion.div>

        {/* Main Content */}
        <div className="min-w-0 flex-1">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              ease: "easeOut",
            }}
            className="mb-4 w-fit rounded-full border border-white/10 bg-black/25 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="text-xs font-medium tracking-wide text-secondary sm:text-sm">
              Software Engineer &middot; Building for Production
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.15,
              duration: 0.6,
              ease: "easeOut",
            }}
            className="font-semibold leading-[1.08] text-white text-[36px] sm:text-[52px] lg:text-[66px]"
          >
            Hi, I&apos;m{" "}
            <span className={styles.gridentText}>Ayman M Ezzeldin</span>
          </motion.h1>

          {/* Role */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.28,
              duration: 0.5,
              ease: "easeOut",
            }}
            className="mt-3 text-2xl font-semibold leading-tight text-white sm:text-3xl md:text-4xl"
          >
            Full-Stack Developer
          </motion.h2>

          {/* Value Proposition */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.4,
              duration: 0.5,
              ease: "easeOut",
            }}
            className="mt-4 max-w-3xl text-base font-medium leading-relaxed text-white sm:text-lg md:text-xl"
          >
            Building scalable, maintainable, and{" "}
            <span className="green-text-gradient">production-ready</span> web
            applications.
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.52,
              duration: 0.5,
              ease: "easeOut",
            }}
            className="mt-3 max-w-2xl text-sm leading-6 text-secondary sm:text-base sm:leading-7"
          >
            I build modern web applications with a strong focus on backend
            architecture, APIs, databases, and reliable frontend experiences.
          </motion.p>

          {/* Technical Focus */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.64,
              duration: 0.5,
              ease: "easeOut",
            }}
            className="mt-5 flex max-w-3xl flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-secondary sm:text-sm"
          >
            <span>Backend Architecture</span>
            <span>&middot;</span>
            <span>APIs</span>
            <span>&middot;</span>
            <span>Databases</span>
            <span>&middot;</span>
            <span>Frontend Engineering</span>
          </motion.div>

          {/* Technologies */}
          <div className="mt-5 flex max-w-3xl flex-wrap gap-2">
            {[
              "TypeScript",
              "Next.js",
              "NestJS",
              "PostgreSQL",
              "Tailwind CSS",
              "Docker",
            ].map((technology, index) => (
              <motion.span
                key={technology}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.72 + index * 0.06,
                  duration: 0.35,
                  ease: "easeOut",
                }}
                className="rounded-lg border border-white/10 bg-black/25 px-3 py-1.5 text-xs font-medium text-secondary backdrop-blur-sm transition-colors duration-200 hover:border-primary/40 hover:text-white sm:text-sm"
              >
                {technology}
              </motion.span>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 1.05,
              duration: 0.5,
              ease: "easeOut",
            }}
            className="mt-7 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#work"
              className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-black sm:text-base"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-white/15 bg-black/25 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-primary/50 hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-black sm:text-base"
            >
              Contact Me
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator in normal flow so it never overlaps Hero content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 1.25,
          duration: 0.5,
        }}
        className="relative z-10 mt-8 hidden md:flex w-full items-center justify-center"
      >
        <a
          href="#about"
          aria-label="Scroll Down to About Section"
          className="group"
        >
          <div className="flex h-[52px] w-[30px] items-start justify-center rounded-3xl border-2 border-secondary/70 p-1.5 transition-colors duration-200 group-hover:border-secondary">
            <motion.div
              animate={{
                y: [0, 18, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
              className="h-2 w-2 rounded-full bg-secondary"
            />
          </div>
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;

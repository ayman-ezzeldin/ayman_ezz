import { styles } from "../styles";
import { services } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import { lazy, Suspense } from "react";
import Loading from "./Loading";
import { motion } from "framer-motion";

const ServiceCard = lazy(() => import("./ServiceCard"));

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="mt-4 text-secondary text-[17px] max-w-5xl leading-[30px]"
      >
        I&apos;m a Computer and Systems Engineering graduate (Class of 2025) and
        Software Engineer building production web and desktop applications. Over
        the past few years, I&apos;ve delivered 15+ projects — including real
        client platforms — using React, Next.js, TypeScript, and Tailwind CSS,
        alongside backend systems with NestJS, PostgreSQL, Redis, C# (.NET), and
        self-hosted Docker/Coolify deployments. I also led the frontend team at
        GDG On Campus Zagazig, mentoring developers and conducting code reviews.
      </motion.p>
      <div className="mt-20 flex flex-wrap gap-10 justify-center">
        <Suspense fallback={<Loading />}>
          {services.map((service, index) => (
            <ServiceCard key={service.title} index={index} {...service} />
          ))}
        </Suspense>
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");

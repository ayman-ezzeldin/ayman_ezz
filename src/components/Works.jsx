import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { frontend_projects, backend_projects, ui_projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { styles } from "../styles";
import ProjectCard from "./ProjectCard";

const Works = () => {
  const [activeTab, setActiveTab] = useState("Featured");

  const tabs = useMemo(() => {
    const featured = [
      ...frontend_projects,
      ...backend_projects,
      ...ui_projects,
    ]
      .filter((project) => project.featured)
      .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));

    const all = [...frontend_projects, ...backend_projects, ...ui_projects];

    return [
      { id: "Featured", label: "Featured", projects: featured },
      { id: "Frontend", label: "Frontend", projects: frontend_projects },
      { id: "Backend", label: "Backend", projects: backend_projects },
      { id: "UI", label: "UI", projects: ui_projects },
      { id: "All", label: "All", projects: all },
    ].filter((tab) => tab.projects.length > 0);
  }, []);

  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];

  return (
    <>
      <motion.div
        variants={textVariant()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        <p className={styles.sectionSubText}>My work</p>
        <h2 className={styles.sectionHeadText}>Projects.</h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          variants={fadeIn("", "", 0.1, 0.8)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-4 text-secondary text-[16px] sm:text-[17px] max-w-3xl leading-[28px] sm:leading-[30px]"
        >
          Selected work across <span className="text-[#32c976] font-semibold">15+ delivered projects</span>{" "}
          — including client platforms, full-stack systems, and AI-powered web
          apps. Filter by category to explore more.
        </motion.p>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mt-8 flex flex-wrap gap-2.5"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === currentTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] sm:text-[14px] font-medium transition-all border ${
                isActive
                  ? "bg-[#0ea5e9] text-white border-[#38bdf8] shadow-md shadow-[#0ea5e9]/25"
                  : "bg-tertiary/70 text-secondary border-white/10 hover:text-white hover:border-white/25"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-white/5 text-secondary"
                }`}
              >
                {tab.projects.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Responsive Grid */}
      <div
        key={currentTab.id}
        className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {currentTab.projects.map((project, index) => (
          <ProjectCard
            key={`${currentTab.id}-${project.name}-${index}`}
            {...project}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "work");

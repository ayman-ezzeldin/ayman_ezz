import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  frontend_projects,
  backend_projects,
  ui_projects,
} from "../constants";
import { demo, github } from "../assets";
import Footer from "../components/Footer";

const STATUS_LABELS = {
  live: {
    label: "Live",
    dot: "bg-emerald-400",
    classes: "text-emerald-200 border-emerald-400/35 bg-[#0a1914]/90",
  },
  offline: {
    label: "Delivered · Client Offline",
    dot: "bg-amber-400",
    classes: "text-amber-200 border-amber-400/35 bg-[#1c1507]/90",
  },
  "in-development": {
    label: "In Development",
    dot: "bg-sky-400",
    classes: "text-sky-200 border-sky-400/35 bg-[#091624]/90",
  },
  "self-hosted": {
    label: "Self-Hosted Production",
    dot: "bg-violet-400",
    classes: "text-violet-200 border-violet-400/35 bg-[#170f28]/90",
  },
};

const ProjectDetails = () => {
  const { slug } = useParams();

  const allDetailed = [
    ...frontend_projects,
    ...backend_projects,
    ...ui_projects,
  ].filter((p) => Boolean(p.slug));

  const currentIndex = allDetailed.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? allDetailed[currentIndex] : null;
  const nextProject =
    currentIndex >= 0 && allDetailed.length > 1
      ? allDetailed[(currentIndex + 1) % allDetailed.length]
      : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-[70vh] max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="text-3xl font-bold text-white">Project not found</h1>
        <p className="mt-3 text-secondary">
          The project case study you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          to="/#work"
          className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0ea5e9] text-white font-medium hover:bg-[#0ea5e9]/90 transition-colors"
        >
          &larr; Back to Projects
        </Link>
      </div>
    );
  }

  const statusInfo = project.status ? STATUS_LABELS[project.status] : null;
  const isOffline = project.status === "offline";
  const showLiveDemo = Boolean(project.source_demo_link) && !isOffline;

  return (
    <>
      <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-20">
        {/* Back link */}
        <Link
          to="/#work"
          className="inline-flex items-center gap-2 text-sm text-secondary hover:text-white transition-colors"
        >
          <span aria-hidden="true">&larr;</span>
          <span>Back to Projects</span>
        </Link>

        {/* Header */}
        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            {project.category && (
              <span className="px-3 py-1 text-xs font-semibold text-white bg-[#151030] border border-white/15 rounded-full">
                {project.category}
              </span>
            )}
            {statusInfo && (
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold border rounded-full ${statusInfo.classes}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dot}`} />
                {statusInfo.label}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
            {project.name}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-secondary leading-relaxed max-w-3xl">
            {project.overview || project.description}
          </p>

          {/* Meta row */}
          <div className="mt-6 flex flex-wrap gap-6 text-sm border-y border-white/10 py-4">
            {project.role && (
              <div>
                <p className="text-xs uppercase tracking-wider text-secondary/80">
                  Role
                </p>
                <p className="text-white font-medium mt-0.5">{project.role}</p>
              </div>
            )}
            {project.year && (
              <div>
                <p className="text-xs uppercase tracking-wider text-secondary/80">
                  Year
                </p>
                <p className="text-white font-medium mt-0.5">{project.year}</p>
              </div>
            )}
            <div>
              <p className="text-xs uppercase tracking-wider text-secondary/80">
                Stack
              </p>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag.name}
                    className={`text-xs font-medium px-2 py-0.5 rounded bg-white/[0.05] border border-white/10 ${tag.color}`}
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="mt-6 flex flex-wrap gap-3">
            {showLiveDemo && (
              <a
                href={project.source_demo_link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0ea5e9] hover:bg-[#0ea5e9]/90 text-white text-sm font-semibold transition-colors"
              >
                <img src={demo} alt="" aria-hidden="true" className="w-4 h-4" />
                <span>Visit Live Demo</span>
              </a>
            )}
            {project.source_code_link && (
              <a
                href={project.source_code_link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white text-sm font-semibold transition-colors"
              >
                <img
                  src={github}
                  alt=""
                  aria-hidden="true"
                  className="w-4 h-4"
                />
                <span>View Source Code</span>
              </a>
            )}
          </div>

          {project.offlineNote && (
            <div className="mt-5 p-4 rounded-xl bg-amber-500/10 border border-amber-400/25 text-amber-100 text-sm leading-relaxed">
              {project.offlineNote}
            </div>
          )}
        </header>

        {/* Preview Video, Image or Visual Banner */}
        <div className="mt-10 rounded-2xl overflow-hidden border border-white/10 bg-[#070b14]">
          {project.demoVideo ? (
            <video
              src={project.demoVideo}
              controls
              playsInline
              preload="metadata"
              className="w-full max-h-[560px] bg-[#070b14]"
            >
              Your browser does not support the video tag.
            </video>
          ) : project.image ? (
            <img
              src={project.image}
              alt={`${project.name} preview`}
              className="w-full max-h-[520px] object-cover object-top"
            />
          ) : (
            <div
              className={`w-full py-20 px-6 bg-gradient-to-br ${
                project.accentGradient ||
                "from-[#1e1b4b] via-[#0f172a] to-[#151030]"
              } text-center relative`}
            >
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />
              <p className="relative text-xs uppercase tracking-[0.25em] text-secondary font-semibold">
                {project.category}
              </p>
              <p className="relative mt-2 text-2xl sm:text-4xl font-bold text-white">
                {project.name}
              </p>
              <p className="relative mt-3 text-sm text-secondary/90">
                Screenshot &amp; public demo coming soon
              </p>
            </div>
          )}
        </div>

        {/* Details sections */}
        <div className="mt-12 grid grid-cols-1 gap-8">
          {project.gallery?.length > 0 && (
            <section className="p-6 sm:p-8 rounded-2xl bg-[#151030] border border-white/10">
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Screens &amp; UI Highlights
              </h2>
              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.gallery.map((item, idx) => (
                  <figure
                    key={idx}
                    className="rounded-xl overflow-hidden border border-white/10 bg-black/30 flex flex-col"
                  >
                    <div className="w-full aspect-[16/10] bg-[#0b0f19] overflow-hidden">
                      <img
                        loading="lazy"
                        src={item.src}
                        alt={item.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <figcaption className="p-4">
                      <p className="text-white font-semibold text-sm sm:text-base">
                        {item.title}
                      </p>
                      {item.caption && (
                        <p className="mt-1 text-secondary text-xs sm:text-sm leading-relaxed">
                          {item.caption}
                        </p>
                      )}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {project.highlights?.length > 0 && (
            <section className="p-6 sm:p-8 rounded-2xl bg-[#151030] border border-white/10">
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Key Highlights &amp; What I Built
              </h2>
              <ul className="mt-4 space-y-3 text-secondary text-sm sm:text-base leading-relaxed list-disc pl-5">
                {project.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {project.challenges?.length > 0 && (
            <section className="p-6 sm:p-8 rounded-2xl bg-[#151030] border border-white/10">
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Technical Challenges
              </h2>
              <ul className="mt-4 space-y-3 text-secondary text-sm sm:text-base leading-relaxed list-disc pl-5">
                {project.challenges.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {(project.architectureLayers?.length > 0 || project.architecture) && (
            <section className="p-6 sm:p-8 rounded-2xl bg-[#151030] border border-white/10">
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Architecture Overview
              </h2>

              {project.architectureLayers?.length > 0 ? (
                <div className="mt-6 flex flex-col items-stretch gap-3">
                  {project.architectureLayers.map((layer, layerIdx) => (
                    <div key={layerIdx} className="flex flex-col gap-3">
                      {layerIdx > 0 && (
                        <div className="flex justify-center py-1" aria-hidden="true">
                          <div className="flex flex-col items-center">
                            <span className="w-px h-5 bg-gradient-to-b from-sky-400/70 to-violet-400/70" />
                            <span className="text-sky-300 text-sm leading-none -mt-1">
                              ↓
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="rounded-2xl border border-white/10 bg-[#0b0f19]/80 p-4 sm:p-5">
                        {layer.label && (
                          <p className="text-[11px] uppercase tracking-[0.18em] text-secondary font-semibold mb-4">
                            {layer.label}
                          </p>
                        )}
                        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-3">
                          {layer.nodes.map((node, nodeIdx) => (
                            <div
                              key={nodeIdx}
                              className="flex flex-col lg:flex-row items-center gap-3 flex-1 min-w-0"
                            >
                              <div
                                className={`w-full h-full rounded-xl border ${
                                  node.accent || "border-sky-400/40 from-sky-500/15"
                                } bg-gradient-to-br to-[#151030] p-4 flex flex-col justify-center`}
                              >
                                {node.badge && (
                                  <span className="text-[10px] uppercase tracking-[0.15em] text-sky-200/90 font-semibold">
                                    {node.badge}
                                  </span>
                                )}
                                <p className="mt-1 text-white font-bold text-sm sm:text-base">
                                  {node.title}
                                </p>
                                {node.details && (
                                  <p className="mt-1.5 text-secondary text-xs leading-relaxed">
                                    {node.details}
                                  </p>
                                )}
                              </div>
                              {nodeIdx < layer.nodes.length - 1 && layer.connector !== "·" && (
                                <span
                                  aria-hidden="true"
                                  className="text-sky-300/80 font-bold text-lg flex-shrink-0 rotate-90 lg:rotate-0"
                                >
                                  {layer.connector || "→"}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-white/10 bg-[#0b0f19]/80 p-4 sm:p-5">
                  <div className="flex flex-col lg:flex-row flex-wrap items-stretch justify-center gap-3">
                    {project.architecture
                      .split(/\s*(↔|→|·)\s*/)
                      .filter(Boolean)
                      .reduce((acc, token, idx) => {
                        if (token === "↔" || token === "→" || token === "·") {
                          acc.push({ type: "arrow", label: token });
                        } else {
                          const match = token.match(/^([^(]+?)(?:\s*\((.+)\))?\.?$/);
                          acc.push({
                            type: "node",
                            title: match ? match[1].trim() : token.trim(),
                            details: match && match[2] ? match[2].trim() : "",
                            key: idx,
                          });
                        }
                        return acc;
                      }, [])
                      .map((item, idx) =>
                        item.type === "arrow" ? (
                          <span
                            key={`arrow-${idx}`}
                            aria-hidden="true"
                            className="self-center text-sky-300/80 font-bold text-lg rotate-90 lg:rotate-0"
                          >
                            {item.label}
                          </span>
                        ) : (
                          <div
                            key={`node-${idx}`}
                            className="flex-1 min-w-[180px] rounded-xl border border-sky-400/30 bg-gradient-to-br from-sky-500/10 to-[#151030] p-4 flex flex-col justify-center"
                          >
                            <p className="text-white font-bold text-sm">
                              {item.title}
                            </p>
                            {item.details && (
                              <p className="mt-1.5 text-secondary text-xs leading-relaxed">
                                {item.details}
                              </p>
                            )}
                          </div>
                        )
                      )}
                  </div>
                </div>
              )}
            </section>
          )}
        </div>

        {/* Next Project */}
        {nextProject && (
          <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-secondary">
                Next Project
              </p>
              <p className="text-xl font-bold text-white mt-1">
                {nextProject.name}
              </p>
            </div>
            <Link
              to={`/projects/${nextProject.slug}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 text-white text-sm font-semibold transition-colors"
            >
              <span>View Case Study</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};

export default ProjectDetails;

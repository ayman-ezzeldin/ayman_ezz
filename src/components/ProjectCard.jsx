import { Link } from "react-router-dom";
import { demo, github } from "../assets";

const STATUS_STYLES = {
  live: {
    label: "Live",
    dot: "bg-emerald-400",
    classes: "text-emerald-200 border-emerald-400/35 bg-[#0a1914]/90",
  },
  offline: {
    label: "Client Offline",
    dot: "bg-amber-400",
    classes: "text-amber-200 border-amber-400/35 bg-[#1c1507]/90",
  },
  "in-development": {
    label: "In Progress",
    dot: "bg-sky-400",
    classes: "text-sky-200 border-sky-400/35 bg-[#091624]/90",
  },
  "self-hosted": {
    label: "Self-Hosted",
    dot: "bg-violet-400",
    classes: "text-violet-200 border-violet-400/35 bg-[#170f28]/90",
  },
};

const ProjectCard = ({
  slug,
  name,
  description,
  tags = [],
  image,
  category,
  status,
  accentGradient,
  source_code_link,
  source_demo_link,
}) => {
  const statusInfo = status ? STATUS_STYLES[status] : null;
  const detailsPath = slug ? `/projects/${slug}` : null;
  const isOffline = status === "offline";
  const showLiveDemo = Boolean(source_demo_link) && !isOffline;

  return (
    <article className="group bg-[#151030] border border-white/10 hover:border-[#38bdf8]/45 rounded-2xl overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40">
      {/* Thumbnail */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-black-200 flex-shrink-0">
        {image ? (
          <img
            loading="lazy"
            src={image}
            alt={`${name} project preview`}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${
              accentGradient || "from-[#1e1b4b] via-[#0f172a] to-[#151030]"
            } flex flex-col items-center justify-center p-5 text-center relative`}
          >
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            />
            <span className="relative text-[11px] uppercase tracking-[0.2em] text-secondary font-semibold mb-1.5">
              {category || "Project"}
            </span>
            <span className="relative text-white font-bold text-[19px] leading-snug line-clamp-2">
              {name}
            </span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151030]/85 via-transparent to-transparent" />

        {/* High-contrast Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          {category && (
            <span className="px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white bg-[#0d0a1f]/90 backdrop-blur-md border border-white/25 rounded-full shadow-md truncate">
              {category}
            </span>
          )}

          {statusInfo && (
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold border rounded-full backdrop-blur-md shadow-md flex-shrink-0 ${statusInfo.classes}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dot}`} />
              {statusInfo.label}
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 min-w-0">
        <h3 className="text-white font-bold text-[19px] sm:text-[21px] leading-snug line-clamp-1">
          {detailsPath ? (
            <Link
              to={detailsPath}
              className="hover:text-[#38bdf8] transition-colors"
            >
              {name}
            </Link>
          ) : (
            name
          )}
        </h3>

        <p className="mt-2 text-secondary text-[13.5px] sm:text-[14px] leading-relaxed line-clamp-3">
          {description}
        </p>

        {/* Tech tags */}
        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={`${name}-${tag.name}`}
                className={`text-[11.5px] font-medium px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 ${tag.color}`}
              >
                {tag.name}
              </span>
            ))}
          </div>
        )}

        {/* Action footer */}
        {(detailsPath || showLiveDemo || source_code_link) && (
          <div className="mt-auto pt-4">
            <div className="pt-3.5 border-t border-white/10 flex flex-wrap items-center gap-2">
              {detailsPath && (
                <Link
                  to={detailsPath}
                  aria-label={`Read case study for ${name}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-2 rounded-lg text-[13px] font-medium text-white bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 transition-colors focus:outline-none focus:ring-2 focus:ring-[#38bdf8]/60"
                >
                  <span>{isOffline ? "Case Study" : "Details"}</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              )}

              {showLiveDemo && (
                <a
                  href={source_demo_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live demo for ${name}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[38px] px-3 py-2 rounded-lg text-[13px] font-medium text-white bg-[#0ea5e9]/90 hover:bg-[#0ea5e9] transition-colors focus:outline-none focus:ring-2 focus:ring-[#38bdf8]/60"
                >
                  <img
                    src={demo}
                    alt=""
                    aria-hidden="true"
                    className="w-3.5 h-3.5 object-contain"
                  />
                  <span>Live Demo</span>
                </a>
              )}

              {source_code_link && (
                <a
                  href={source_code_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View source code for ${name} on GitHub`}
                  className={`${
                    detailsPath || showLiveDemo ? "flex-none px-3" : "flex-1 px-3"
                  } inline-flex items-center justify-center gap-2 min-h-[38px] py-2 rounded-lg text-[13px] font-medium text-white-100 bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-white/40`}
                >
                  <img
                    src={github}
                    alt=""
                    aria-hidden="true"
                    className="w-4 h-4 object-contain"
                  />
                  <span>Code</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;

import { demo, github } from "../assets";

const ProjectCard = ({
  name,
  description,
  tags = [],
  image,
  category,
  source_code_link,
  source_demo_link,
}) => {
  return (
    <article className="group bg-[#151030] border border-white/10 hover:border-[#38bdf8]/40 rounded-2xl overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40">
      {/* Thumbnail */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-black-200 flex-shrink-0">
        <img
          loading="lazy"
          src={image}
          alt={`${name} project preview`}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151030]/80 via-transparent to-transparent" />

        {category && (
          <span className="absolute top-3 left-3 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white bg-black/65 backdrop-blur-md border border-white/15 rounded-full">
            {category}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 min-w-0">
        <h3 className="text-white font-bold text-[19px] sm:text-[21px] leading-snug line-clamp-1">
          {name}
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
        {(source_demo_link || source_code_link) && (
          <div className="mt-auto pt-4">
            <div className="pt-3.5 border-t border-white/10 flex items-center gap-2.5">
              {source_demo_link && (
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
                    source_demo_link ? "flex-none px-3.5" : "flex-1 px-3"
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

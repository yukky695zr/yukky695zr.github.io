import { experiences } from "@/data/portfolio";
import { SectionHeading } from "./About";

export default function Experience() {
  const sorted = [...experiences].sort((a, b) => b.id - a.id);

  return (
    <section id="experience" className="py-24 bg-gray-950">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading label="Experience" />

        <div className="mt-12 relative">
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gray-800" />

          <div className="space-y-10">
            {sorted.map((exp, idx) => (
              <div key={exp.id} className="relative pl-12 md:pl-20">
                <div className="absolute left-0 md:left-4 top-1.5 w-8 h-8 bg-gray-900 border-2 border-cyan-500 rounded-full flex items-center justify-center">
                  <span className="text-cyan-400 text-xs font-bold">{String(idx + 1).padStart(2, "0")}</span>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-white font-bold text-lg">{exp.position}</h3>
                      <p className="text-cyan-400 font-medium">{exp.company}</p>
                    </div>
                    <span className="text-gray-500 text-sm whitespace-nowrap bg-gray-800 px-3 py-1 rounded-full self-start">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                        <span className="text-cyan-400 mt-1 flex-shrink-0">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.techStack.map((tech) => (
                      <span key={tech} className="text-xs text-gray-400 bg-gray-800 px-2 py-1 rounded font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

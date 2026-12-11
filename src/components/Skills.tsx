import { skills } from "@/data/portfolio";
import { SectionHeading } from "./About";

const categories = [
  { label: "Languages", key: "languages" as const, icon: "💻" },
  { label: "Frameworks", key: "frameworks" as const, icon: "⚙️" },
  { label: "Database", key: "database" as const, icon: "🗄️" },
  { label: "Cloud / Infra", key: "infra" as const, icon: "☁️" },
  { label: "Tools", key: "tools" as const, icon: "🛠️" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-gray-950">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading label="Skills" />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {categories.map((cat) => (
            <div key={cat.key} className="bg-gray-900 rounded-xl p-6 border border-gray-800">
              <div className="flex items-center gap-2 mb-5">
                <span className="text-xl">{cat.icon}</span>
                <h3 className="text-white font-semibold">{cat.label}</h3>
              </div>
              <ul className="space-y-4">
                {skills[cat.key].map((skill) => (
                  <li key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-300 text-sm">{skill.name}</span>
                      <span className="text-gray-500 text-xs">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

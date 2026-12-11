import { profile, certifications } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading label="About Me" />

        <div className="mt-12 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-48 h-48 mx-auto md:mx-0 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-6xl font-bold text-white shadow-2xl">
              {profile.name.charAt(0)}
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">{profile.bio}</p>

            <div className="flex flex-wrap gap-3">
              <InfoBadge icon="📍" text={profile.location} />
              <InfoBadge icon="📧" text={profile.email} />
            </div>

            <div>
              <h3 className="text-white font-semibold mb-3">Certifications</h3>
              <ul className="space-y-2">
                {certifications.map((cert) => (
                  <li key={cert.name} className="flex items-center gap-2 text-gray-300 text-sm">
                    <span className="text-cyan-400">✓</span>
                    <span>{cert.name}</span>
                    <span className="text-gray-500 ml-auto">{cert.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoBadge({ icon, text }: { icon: string; text: string }) {
  return (
    <span className="flex items-center gap-2 bg-gray-800 text-gray-300 text-sm px-3 py-1.5 rounded-full">
      <span>{icon}</span>
      <span>{text}</span>
    </span>
  );
}

export function SectionHeading({ label }: { label: string }) {
  return (
    <div className="text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-white">{label}</h2>
      <div className="mt-3 h-1 w-16 bg-cyan-400 rounded mx-auto" />
    </div>
  );
}

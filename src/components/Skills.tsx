import { Award, Trophy } from "lucide-react";
import { certifications, leadership, skillGroups, softSkills } from "@/data/profile";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Tools I work with">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div key={group.title} data-reveal className="card card-hover p-6">
            <h3 className="font-display text-lg font-semibold">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((s) => (
                <li key={s} className="chip !text-sm !text-fg">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p data-reveal className="mt-6 text-center text-sm text-muted">
        {softSkills.join("  ·  ")}
      </p>

      <div className="mt-14 grid gap-4 lg:grid-cols-2">
        <ListCard title="Certifications & training" icon={<Award className="text-brand" />} items={certifications} />
        <ListCard title="Leadership & activities" icon={<Trophy className="text-brand" />} items={leadership} />
      </div>
    </Section>
  );
}

function ListCard({ title, icon, items }: { title: string; icon: React.ReactNode; items: string[] }) {
  return (
    <div data-reveal className="card p-6 sm:p-7">
      <h3 className="flex items-center gap-3 font-display text-lg font-semibold">
        {icon} {title}
      </h3>
      <ul className="mt-5 divide-y divide-line">
        {items.map((item) => (
          <li key={item} className="py-3 text-sm leading-relaxed text-muted">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

import { BarChart3, BedDouble, BookOpen, Languages, Pickaxe, Star } from "lucide-react";
import type { Project } from "@/data/profile";

/** Decorative cover art (not screenshots), so no client UI is exposed. */
const visuals = {
  bookings: { icon: BedDouble, hue: 255 },
  reviews: { icon: Star, hue: 28 },
  languages: { icon: Languages, hue: 165 },
  finance: { icon: BarChart3, hue: 205 },
  courses: { icon: BookOpen, hue: 322 },
  mining: { icon: Pickaxe, hue: 45 },
};

export function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  const { icon: Icon, hue } = visuals[kind];
  return (
    <div
      aria-hidden
      className="relative h-44 overflow-hidden"
      style={{
        background: `linear-gradient(135deg, hsl(${hue} 70% 42%), hsl(${hue + 45} 72% 26%))`,
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(255,255,255,0.28),transparent_45%)]" />
      <Icon className="absolute left-6 top-6 text-white" size={34} strokeWidth={1.6} />
      <div className="absolute -bottom-5 right-5 w-[62%] rotate-[-4deg] rounded-xl border border-white/25 bg-white/12 p-3 shadow-xl backdrop-blur transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-0">
        <div className="mb-3 flex gap-1.5">
          <span className="h-1.5 w-12 rounded-full bg-white/80" />
          <span className="h-1.5 w-7 rounded-full bg-white/35" />
        </div>
        <div className="flex h-16 items-end gap-1.5">
          {[45, 70, 38, 88, 60, 76, 52, 95].map((h, i) => (
            <span key={i} className="flex-1 rounded-t bg-white/55" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

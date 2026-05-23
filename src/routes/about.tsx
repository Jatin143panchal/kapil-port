import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { GraduationCap, Wrench, Sparkles, Heart } from "lucide-react";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About — Kapil Sharma · Graphic Designer" },
      { name: "description", content: "Graphic designer with 5 years of experience in social media design, posters and video. Trained at Arena Animation, based in Patna." },
    ],
  }),
});

const education = [
  { school: "Arena Animation", detail: "Graphic Design — 2 Year Certification Course", year: "2020", score: "78%" },
  { school: "Magadh University", detail: "Bachelor in Art", year: "2018", score: "55%" },
  { school: "Govt. Sr Sec School, Rajendra Nagar, Patna", detail: "Science (PCM)", year: "2014", score: "50.40%" },
  { school: "Pitambar High School, Vishnupura", detail: "10th — Bihar Board", year: "2012", score: "54%" },
];

const technical = [
  "Adobe Illustrator", "Adobe Photoshop", "Adobe Premiere Pro",
  "Canva", "Figma", "MS Word", "MS PowerPoint", "MS Excel",
];

const soft = ["Communication", "Problem Solving", "Learning Ability", "Adaptability"];

const interests = ["Reading Spiritual Books", "Spiritual Activities", "Travelling"];

function About() {
  return (
    <Layout>
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-12">
        <p className="text-sm uppercase tracking-widest opacity-70">About</p>
        <h1 className="mt-3 font-display text-5xl sm:text-7xl font-bold leading-[1.05]">
          Hi, I'm Kapil Sharma.
        </h1>
        <div className="mt-8 space-y-5 text-lg opacity-90 leading-relaxed max-w-3xl">
          <p>
            Graphic designer with <strong>5 years of experience</strong>, excited to help brands
            expand their social media engagement with captivating posters and video content.
          </p>
          <p>
            Technical expertise paired with outside-the-box thinking — a valuable addition
            to creative teams looking to make their visuals stand out.
          </p>
        </div>

        <div className="mt-10 grid sm:grid-cols-3 gap-6">
          {[
            { k: "5y", v: "Design experience" },
            { k: "8+", v: "Tools mastered" },
            { k: "20+", v: "Brand projects" },
          ].map((s) => (
            <div key={s.v} className="rounded-3xl border border-border p-6">
              <div className="font-display text-5xl font-bold">{s.k}</div>
              <div className="mt-2 opacity-80">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="flex items-center gap-3 font-display text-3xl font-bold">
          <GraduationCap /> Education
        </h2>
        <div className="mt-6 grid sm:grid-cols-2 gap-4">
          {education.map((e) => (
            <div key={e.school} className="rounded-2xl border border-border p-5">
              <p className="text-xs uppercase tracking-widest opacity-60">{e.year} · {e.score}</p>
              <h3 className="mt-2 font-display text-xl font-semibold">{e.school}</h3>
              <p className="mt-1 text-sm opacity-80">{e.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-5xl px-6 py-12 grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="flex items-center gap-3 font-display text-3xl font-bold">
            <Wrench /> Technical Skills
          </h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {technical.map((t) => (
              <span key={t} className="rounded-full border border-border px-4 py-2 text-sm bg-background/40">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h2 className="flex items-center gap-3 font-display text-3xl font-bold">
            <Sparkles /> Soft Skills
          </h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {soft.map((t) => (
              <span key={t} className="rounded-full bg-white text-[oklch(0.42_0.27_268)] px-4 py-2 text-sm font-semibold">
                {t}
              </span>
            ))}
          </div>

          <h2 className="mt-10 flex items-center gap-3 font-display text-3xl font-bold">
            <Heart /> Interests
          </h2>
          <ul className="mt-4 space-y-2 text-base opacity-90">
            {interests.map((i) => <li key={i}>• {i}</li>)}
          </ul>
        </div>
      </section>
    </Layout>
  );
}

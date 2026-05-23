import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Layout } from "@/components/Layout";
import thumb from "@/assets/work-thumbnail.jpg";
import pack from "@/assets/work-packaging.jpg";
import brand from "@/assets/work-branding.jpg";
import social from "@/assets/work-social.jpg";
import billboard from "@/assets/work-billboard.jpg";
import sriLanka from "@/assets/poster-sri-lanka.jpg";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";

export const Route = createFileRoute("/work")({
  component: Work,
  head: () => ({
    meta: [
      { title: "Work — Kapil Sharma · Graphic Designer" },
      { name: "description", content: "Selected projects: posters, packaging, social media designs for ISKCON, Haldiram, Akshya Patra, Patna Central School & more." },
    ],
  }),
});

type Project = { img: string; title: string; cat: string; tag: Category; year: string };
type Category = "All" | "Posters" | "Social Media" | "Packaging" | "Branding";

const projects: Project[] = [
  { img: sriLanka, title: "Sri Lanka Yatra Poster", cat: "Hare Krishna Mandir · Travel Poster", tag: "Posters", year: "2025" },
  { img: brand, title: "Haldiram", cat: "Instagram Post", tag: "Social Media", year: "2024" },
  { img: social, title: "Finserv Finance", cat: "Instagram Post · Finance", tag: "Social Media", year: "2024" },
  { img: thumb, title: "Patna Central School", cat: "Instagram Post · Education", tag: "Social Media", year: "2024" },
  { img: pack, title: "Akshya Patra Foundation", cat: "Poster Design · Delhi", tag: "Posters", year: "2023" },
  { img: billboard, title: "ISKCON Temple", cat: "Instagram Post Designs", tag: "Social Media", year: "2024" },
  { img: pack, title: "Festive Sweets Pack", cat: "Packaging Design", tag: "Packaging", year: "2024" },
  { img: brand, title: "Brand Identity System", cat: "Logo & Visual Identity", tag: "Branding", year: "2024" },
];

const FILTERS: Category[] = ["All", "Posters", "Social Media", "Packaging", "Branding"];

const driveLinks = [
  { label: "Portfolio Drive 01", href: "https://drive.google.com/drive/folders/1P9UtuvFrCqU7IgK1D9QFYSqmml1KqzZ-" },
  { label: "Portfolio Drive 02", href: "https://drive.google.com/drive/folders/1yjeGczYq2fon_8biny_hSVNlm1YceI1I?usp=drive_link" },
];

function Work() {
  const [filter, setFilter] = useState<Category>("All");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.tag === filter)),
    [filter]
  );

  return (
    <Layout>
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-8">
        <p className="text-sm uppercase tracking-widest opacity-70">Selected Work</p>
        <h1 className="mt-3 font-display text-5xl sm:text-7xl font-bold">Projects & Clients</h1>

        <div className="mt-6 flex flex-wrap gap-3">
          {driveLinks.map((d) => (
            <a key={d.href} href={d.href} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[oklch(0.42_0.27_268)] hover:scale-105 transition-transform">
              {d.label} <ExternalLink size={12} />
            </a>
          ))}
        </div>

        {/* Filter pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm border border-border transition-all ${
                filter === f ? "bg-white text-[oklch(0.42_0.27_268)] font-semibold" : "hover:bg-white/10"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 grid md:grid-cols-2 gap-6">
        {filtered.map((p, i) => (
          <button
            key={p.title + i}
            onClick={() => setActive(p)}
            className={`group text-left ${i % 3 === 0 ? "md:col-span-2" : ""}`}
          >
            <div className="relative overflow-hidden rounded-3xl border border-border">
              <img src={p.img} alt={p.title} loading="lazy" width={1024} height={1024}
                className="w-full h-auto transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
                <p className="text-sm opacity-70">{p.cat} · {p.year}</p>
              </div>
              <ArrowUpRight className="opacity-70 group-hover:opacity-100 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </button>
        ))}
      </section>

      {/* Modal */}
      {active && (
        <div
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm grid place-items-center p-4 animate-in fade-in"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative max-w-5xl w-full max-h-[90vh] rounded-3xl overflow-hidden border border-border bg-background">
            <button onClick={() => setActive(null)} aria-label="Close"
              className="absolute top-4 right-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white text-[oklch(0.42_0.27_268)] hover:scale-110 transition-transform">
              <X size={18} />
            </button>
            <img src={active.img} alt={active.title} className="w-full max-h-[70vh] object-contain bg-black" />
            <div className="p-6 flex items-center justify-between gap-4 flex-wrap">
              <div>
                <h3 className="font-display text-2xl font-bold">{active.title}</h3>
                <p className="text-sm opacity-70">{active.cat} · {active.year}</p>
              </div>
              <span className="rounded-full bg-white text-[oklch(0.42_0.27_268)] px-3 py-1 text-xs font-semibold">{active.tag}</span>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}

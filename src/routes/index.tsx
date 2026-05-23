import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Sparkles, Youtube, Instagram, Mail, Globe, CheckCircle2 } from "lucide-react";
import { Layout } from "@/components/Layout";
import hero from "@/assets/hero-portrait.jpg";
import thumb from "@/assets/work-thumbnail.jpg";
import pack from "@/assets/work-packaging.jpg";
import brand from "@/assets/work-branding.jpg";
import social from "@/assets/work-social.jpg";
import billboard from "@/assets/work-billboard.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Kapil Sharma — Graphic Designer · Patna" },
      { name: "description", content: "Portfolio 2026 — Graphic designer with 5 years of experience. Posters, social media, and video for brands like Haldiram, Finserv & ISKCON." },
      { property: "og:title", content: "Kapil Sharma — Portfolio 2026" },
      { property: "og:description", content: "Designing visuals that help brands Sell, Scale & Stand Out." },
    ],
  }),
});

const contents = [
  { label: "Profile", img: hero },
  { label: "Disney, Hotstar, Starwars & Marvel", img: billboard },
  { label: "Packaging", img: pack },
  { label: "Branding", img: brand },
  { label: "Thumbnails", img: thumb },
  { label: "Light & Shadow", img: billboard },
  { label: "Other Works", img: social },
  { label: "Clients", img: hero },
];

const softwares = ["Ps", "Ai", "Pr", "Ae", "Id", "Fg", "Br"];

const brands = ["HALDIRAM", "FINSERV", "PATNA CENTRAL SCHOOL", "AKSHYA PATRA", "ISKCON", "ARENA ANIMATION"];

const taglines = [
  "Branding & Visual Design Expert",
  "Professional Thumbnail & Packaging Designer",
  "Modern Design Solutions for Brands",
  "Visual Designer for Digital Creators",
];

function Index() {
  return (
    <Layout>
      {/* HERO — Portfolio 2026 */}
      <section className="relative mx-auto max-w-7xl px-6 pt-12 pb-20">
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-gradient-to-b from-secondary to-background">
          {/* Massive Portfolio text behind */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center pointer-events-none select-none">
            <h1 className="font-display font-bold text-[18vw] sm:text-[14vw] lg:text-[12rem] leading-none tracking-tighter opacity-15 whitespace-nowrap">
              PORTFOLIO
            </h1>
          </div>

          <div className="relative grid place-items-center px-6 pt-12 pb-10">
            <img src={hero} alt="Kapil Sharma portrait" width={1024} height={1280} className="w-64 sm:w-80 lg:w-96 rounded-2xl shadow-2xl" />
            <div className="mt-8 text-center">
              <p className="font-display text-5xl sm:text-6xl font-bold tracking-tight">
                Portfolio <span className="bg-white text-[oklch(0.42_0.27_268)] px-3 rounded-lg">2026</span>
              </p>
              <p className="mt-5 text-sm sm:text-base opacity-90 max-w-md mx-auto">
                Designing visuals that help <strong>brands Sell, Scale, & Stand Out.</strong>
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs">
                  <Sparkles size={14} /> Available for new projects
                </div>
                <Link to="/work" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[oklch(0.42_0.27_268)] hover:scale-105 transition-transform">
                  Explore Work <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          <div className="relative flex items-end justify-between border-t border-border px-6 py-4 text-xs uppercase tracking-widest opacity-70">
            <span>Kapil Sharma Portfolio</span>
            <span>Art Director</span>
          </div>
        </div>
      </section>

      {/* Marquee taglines */}
      <section className="border-y border-border py-5 overflow-hidden">
        <div className="flex gap-12 whitespace-nowrap animate-[scroll_30s_linear_infinite]">
          {[...taglines, ...taglines, ...taglines].map((t, i) => (
            <span key={i} className="font-display text-xl sm:text-2xl opacity-90 flex items-center gap-12">
              {t} <span className="opacity-50">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* CONTENTS — vertical pill cards */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="font-display text-4xl sm:text-5xl font-light text-center tracking-tight">Contents</h2>
        <div className="mt-12 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {contents.map((c) => (
            <article key={c.label} className="group relative aspect-[1/4] rounded-full overflow-hidden border border-border bg-secondary hover:scale-[1.03] transition-transform">
              <img src={c.img} alt={c.label} loading="lazy" width={200} height={800} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity" />
              <div className="absolute inset-0 bg-gradient-to-b from-secondary/40 via-transparent to-secondary" />
              <div className="absolute inset-0 flex items-start justify-center pt-6">
                <span className="font-display text-sm font-medium [writing-mode:vertical-rl] rotate-180 tracking-widest">
                  {c.label}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ABOUT / SOFTWARES / CONTACT — glass card composite */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="relative overflow-hidden rounded-3xl border border-border">
          <img src={hero} alt="" aria-hidden="true" loading="lazy" width={1024} height={1280} className="absolute inset-0 w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/30" />

          <div className="relative grid lg:grid-cols-2 gap-8 p-8 sm:p-12">
            <div /> {/* spacer for photo */}
            <div className="space-y-6">
              <div className="rounded-2xl border border-border bg-background/40 backdrop-blur-md p-6">
                <h3 className="flex items-center gap-2 font-display text-3xl font-bold">
                  About Me <CheckCircle2 size={20} className="text-white" />
                </h3>
                <p className="mt-3 text-sm opacity-90 leading-relaxed">
                  I'm Kapil Sharma, a graphic designer with 5 years of experience helping brands grow their presence through captivating posters, social media creatives and video content.
                </p>
                <p className="mt-3 text-sm opacity-90 leading-relaxed">
                  Trained at Arena Animation with a 2-year Graphic Design certification (78%), I've worked on projects for Haldiram, Finserv Finance, Patna Central School, Akshya Patra Foundation and ISKCON Temple.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-border bg-background/40 backdrop-blur-md p-6">
                  <h4 className="flex items-center gap-2 font-display text-2xl font-bold">
                    Softwares <CheckCircle2 size={16} />
                  </h4>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {softwares.map((s) => (
                      <span key={s} className="grid place-items-center h-10 w-10 rounded-lg bg-white text-[oklch(0.42_0.27_268)] font-display font-bold text-sm">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-border bg-background/40 backdrop-blur-md p-6">
                  <h4 className="flex items-center gap-2 font-display text-2xl font-bold">
                    Contact <CheckCircle2 size={16} />
                  </h4>
                  <ul className="mt-4 space-y-2 text-xs">
                    <li className="flex items-center gap-2"><Mail size={14} /> kapilsharmastudent@gmail.com</li>
                    <li className="flex items-center gap-2"><Instagram size={14} /> @kapilsharma.designs</li>
                    <li className="flex items-center gap-2"><Youtube size={14} /> +91 7903232369</li>
                    <li className="flex items-center gap-2"><Globe size={14} /> Patna, Bihar · India</li>
                  </ul>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="inline-flex items-center gap-3 rounded-full border border-border bg-background/40 backdrop-blur-md px-4 py-2">
                  <Youtube size={16} /> <span className="text-sm font-semibold">33.2K</span><span className="text-xs opacity-70">Subscribers</span>
                </div>
                <div className="inline-flex items-center gap-3 rounded-full border border-border bg-background/40 backdrop-blur-md px-4 py-2">
                  <Instagram size={16} /> <span className="text-sm font-semibold">33.4K</span><span className="text-xs opacity-70">Followers</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED — Packaging */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest opacity-70">Featured · 01</p>
            <h2 className="mt-2 font-display text-5xl sm:text-7xl font-bold">PACKAGING</h2>
          </div>
          <Link to="/work" className="text-sm opacity-80 hover:opacity-100 inline-flex items-center gap-1">All work <ArrowUpRight size={16} /></Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <img src={pack} alt="Packaging mockup" loading="lazy" width={1024} height={1024} className="rounded-2xl border border-border w-full h-auto md:col-span-2" />
          <div className="grid grid-rows-2 gap-4">
            <img src={thumb} alt="Thumbnail design" loading="lazy" width={1024} height={1024} className="rounded-2xl border border-border w-full h-full object-cover" />
            <img src={brand} alt="Brand identity" loading="lazy" width={1024} height={1024} className="rounded-2xl border border-border w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* BILLBOARD — Marvel x Disney x Starwars */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="relative overflow-hidden rounded-3xl border border-border">
          <img src={billboard} alt="Marvel, Star Wars, Disney billboard campaign" loading="lazy" width={1280} height={720} className="w-full h-auto" />
          <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-background to-transparent">
            <p className="text-center text-sm opacity-80">Nirvana Being</p>
            <p className="mt-1 text-center font-display text-3xl tracking-[0.4em] font-bold">
              STAR WARS &nbsp;×&nbsp; MARVEL &nbsp;×&nbsp; DISNEY
            </p>
          </div>
        </div>
      </section>

      {/* CLIENTS — Auto-scrolling logo carousel */}
      <section className="py-16 border-y border-border bg-secondary/40">
        <h2 className="font-display text-center text-3xl sm:text-4xl font-light tracking-widest opacity-90">TRUSTED BY</h2>
        <p className="text-center text-sm opacity-60 mt-2">Brands I've designed for</p>
        <div className="mt-10 overflow-hidden relative">
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
          <div className="flex gap-4 whitespace-nowrap animate-[scroll_25s_linear_infinite]">
            {[...brands, ...brands, ...brands].map((b, i) => (
              <span key={i} className="shrink-0 rounded-2xl border border-border bg-background/60 backdrop-blur px-8 py-5 font-display text-lg sm:text-xl font-bold opacity-80 hover:opacity-100 hover:bg-white hover:text-[oklch(0.42_0.27_268)] transition-all">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* THANK YOU */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-secondary py-24 text-center">
          <h2 className="font-display text-6xl sm:text-8xl lg:text-9xl font-bold tracking-tight opacity-90">
            THANK YOU
          </h2>
          <p className="mt-4 font-display text-xl tracking-[0.4em] opacity-70">FOR WATCHING</p>
          <Link to="/contact" className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[oklch(0.42_0.27_268)] hover:scale-105 transition-transform">
            Start a project <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }
      `}</style>
    </Layout>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Mail, Instagram, Facebook, Linkedin, ArrowUpRight, Phone, MapPin, MessageCircle } from "lucide-react";
import { waLink } from "@/components/WhatsAppFloat";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact — Kapil Sharma · Graphic Designer" },
      { name: "description", content: "Get in touch with Kapil Sharma — chat on WhatsApp or send a project brief. Based in Patna, Bihar." },
    ],
  }),
});

const cards = [
  { Icon: MessageCircle, label: "WhatsApp", value: "+91 7903232369", href: waLink() },
  { Icon: Mail, label: "Email", value: "kapilsharmastudent@gmail.com", href: "mailto:kapilsharmastudent@gmail.com" },
  { Icon: Phone, label: "Phone", value: "+91 7903232369", href: "tel:+917903232369" },
  { Icon: MapPin, label: "Location", value: "J/F-12, Gol Market, Rajendra Nagar, Patna - 800016", href: "#" },
  { Icon: Linkedin, label: "LinkedIn", value: "kapil-shaarma-088543166", href: "https://in.linkedin.com/in/kapil-shaarma-088543166" },
];

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", project: "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const msg = `Hi Kapil! 👋\n\nName: ${form.name}\nEmail: ${form.email}\n\nProject:\n${form.project}`;
    window.open(waLink(msg), "_blank");
  }

  return (
    <Layout>
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-12">
        <p className="text-sm uppercase tracking-widest opacity-70">Contact</p>
        <h1 className="mt-3 font-display text-5xl sm:text-8xl font-bold leading-[0.95]">
          Let's make<br />something <em className="not-italic underline decoration-wavy decoration-4 underline-offset-8">bold</em>.
        </h1>

        <a href={waLink()} target="_blank" rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white hover:scale-105 transition-transform">
          <MessageCircle size={18} /> Chat on WhatsApp — Instant reply
        </a>

        <div className="mt-10 grid md:grid-cols-2 gap-5">
          {cards.map(({ Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group rounded-3xl border border-border p-7 transition-all hover:bg-white hover:text-[oklch(0.42_0.27_268)]"
            >
              <Icon />
              <div className="mt-5 text-sm opacity-70">{label}</div>
              <div className="mt-1 font-display text-lg sm:text-xl font-semibold flex items-start justify-between gap-3">
                <span className="break-words">{value}</span>
                <ArrowUpRight className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </a>
          ))}
        </div>

        <form onSubmit={submit} className="mt-10 rounded-3xl border border-border p-8 space-y-4">
          <h2 className="font-display text-2xl font-bold">Start a project</h2>
          <p className="text-sm opacity-70">Fill the form below — submitting opens WhatsApp with your message pre-filled.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm opacity-80">Name</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                maxLength={100}
                className="mt-2 w-full rounded-xl border border-border bg-transparent px-4 py-3 outline-none focus:border-white" />
            </div>
            <div>
              <label className="text-sm opacity-80">Email</label>
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                maxLength={255}
                className="mt-2 w-full rounded-xl border border-border bg-transparent px-4 py-3 outline-none focus:border-white" />
            </div>
          </div>
          <div>
            <label className="text-sm opacity-80">Project Brief</label>
            <textarea required rows={4} value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })}
              maxLength={1000}
              className="mt-2 w-full rounded-xl border border-border bg-transparent px-4 py-3 outline-none focus:border-white" />
          </div>
          <button className="w-full rounded-full bg-[#25D366] py-3 font-semibold text-white hover:scale-[1.01] transition-transform inline-flex items-center justify-center gap-2">
            <MessageCircle size={18} /> Send via WhatsApp
          </button>
        </form>

        <div className="mt-12 flex items-center gap-3">
          {[
            { href: "https://instagram.com", Icon: Instagram, label: "Instagram" },
            { href: "https://facebook.com", Icon: Facebook, label: "Facebook" },
            { href: "https://in.linkedin.com/in/kapil-shaarma-088543166", Icon: Linkedin, label: "LinkedIn" },
          ].map(({ href, Icon, label }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
              className="grid h-12 w-12 place-items-center rounded-full border border-border hover:bg-white hover:text-[oklch(0.42_0.27_268)] transition-all">
              <Icon size={18} />
            </a>
          ))}
        </div>
      </section>
    </Layout>
  );
}

import { useState } from "react";
import { Bot, Send, X } from "lucide-react";
import { waLink } from "./WhatsAppFloat";

type Msg = { role: "bot" | "user"; text: string };

const SUGGESTIONS = [
  "Show me your work",
  "What services do you offer?",
  "Pricing & timeline",
  "Contact on WhatsApp",
];

function reply(input: string): string {
  const q = input.toLowerCase();
  if (q.includes("work") || q.includes("portfolio") || q.includes("project"))
    return "I have 20+ projects across posters, social media & packaging — Haldiram, ISKCON, Akshya Patra & more. Visit /work to see them all.";
  if (q.includes("service") || q.includes("offer") || q.includes("design"))
    return "I offer: Social Media Posts, Posters, Packaging, Thumbnails, Branding & Video Editing (Premiere Pro).";
  if (q.includes("price") || q.includes("cost") || q.includes("rate") || q.includes("timeline"))
    return "Pricing depends on scope. Most posters: ₹500–2000, social packs from ₹3000. Tap below to discuss on WhatsApp.";
  if (q.includes("whats") || q.includes("contact") || q.includes("call") || q.includes("phone"))
    return "Reach me directly on WhatsApp: +91 7903232369 — tap the green button.";
  if (q.includes("hi") || q.includes("hello") || q.includes("hey"))
    return "Hello! 👋 I'm Kapil's assistant. Ask about my work, services or pricing — or jump straight to WhatsApp.";
  return "Good question! For a detailed answer, please message me on WhatsApp — I usually reply within an hour.";
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "bot", text: "Hi! I'm Kapil's design assistant 🎨 How can I help you today?" },
  ]);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMsgs((m) => [...m, { role: "user", text: trimmed }, { role: "bot", text: reply(trimmed) }]);
    setInput("");
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open chat"
          className="fixed bottom-6 left-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-white text-[oklch(0.42_0.27_268)] shadow-2xl hover:scale-110 transition-transform"
        >
          <Bot size={26} />
        </button>
      )}

      {open && (
        <div className="fixed bottom-6 left-6 z-50 w-[min(92vw,360px)] rounded-3xl border border-border bg-[oklch(0.36_0.25_268)] shadow-2xl overflow-hidden flex flex-col max-h-[70vh]">
          <div className="flex items-center justify-between p-4 border-b border-border bg-white/10">
            <div className="flex items-center gap-2">
              <div className="grid place-items-center h-9 w-9 rounded-full bg-white text-[oklch(0.42_0.27_268)]"><Bot size={18} /></div>
              <div>
                <p className="font-display font-bold text-sm">Kapil's Assistant</p>
                <p className="text-[10px] opacity-70">Usually replies instantly</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close" className="opacity-70 hover:opacity-100"><X size={18} /></button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-3 py-2 ${m.role === "user" ? "bg-white text-[oklch(0.42_0.27_268)]" : "bg-white/15"}`}>
                  {m.text}
                </div>
              </div>
            ))}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {SUGGESTIONS.map((s) => (
                <button key={s} onClick={() => send(s)} className="text-[11px] rounded-full border border-border px-2.5 py-1 hover:bg-white/10">
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 border-t border-border space-y-2">
            <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message…"
                className="flex-1 rounded-full bg-white/10 px-4 py-2 text-sm outline-none placeholder:opacity-60"
              />
              <button type="submit" className="grid place-items-center h-9 w-9 rounded-full bg-white text-[oklch(0.42_0.27_268)]"><Send size={16} /></button>
            </form>
            <a href={waLink()} target="_blank" rel="noreferrer" className="block text-center text-xs rounded-full bg-[#25D366] py-2 font-semibold">
              Continue on WhatsApp →
            </a>
          </div>
        </div>
      )}
    </>
  );
}

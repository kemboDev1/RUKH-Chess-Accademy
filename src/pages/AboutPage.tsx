import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronDown, Compass, HeartHandshake, Send, Sparkles } from "lucide-react";
import { useT } from "@/lib/useT";
import { useAdminDataStore } from "@/store/adminData";

const VALUE_ICONS = [Compass, HeartHandshake, Sparkles];

export function AboutPage() {
  const { t } = useT();
  const addMessage = useAdminDataStore((s) => s.addMessage);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    sender: "",
    email: "",
    phone: "",
    subject: "",
    body: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.sender.trim() || !form.body.trim()) return;
    addMessage(form);
    setSent(true);
    setForm({ sender: "", email: "", phone: "", subject: "", body: "" });
  };

  return (
    <div className="pt-28 pb-24 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Intro Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl space-y-4"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
            {t.about.tag}
          </span>
          <h1 className="font-serif text-4xl font-bold text-text sm:text-6xl">
            {t.about.title}
          </h1>
          <p className="text-base leading-relaxed text-text-muted sm:text-lg">
            {t.about.subtitle}
          </p>
        </motion.div>

        {/* Story Split */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-3xl border border-border lg:col-span-6 chess-glow"
          >
            <img
              src="/images/academy-hall.jpg"
              alt="RUKH Chess Academy Interior"
              className="aspect-[16/11] w-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5 lg:col-span-6"
          >
            <h2 className="font-serif text-3xl font-bold text-text sm:text-4xl">
              {t.about.storyTitle}
            </h2>
            <p className="text-sm leading-relaxed text-text-muted sm:text-base">
              {t.about.storyP1}
            </p>
            <p className="text-sm leading-relaxed text-text-muted sm:text-base">
              {t.about.storyP2}
            </p>

            <div className="grid gap-4 pt-4 sm:grid-cols-3">
              {t.about.values.map((val, i) => {
                const Icon = VALUE_ICONS[i] ?? Sparkles;
                return (
                  <div
                    key={val.title}
                    className="rounded-2xl border border-border/80 bg-surface p-4"
                  >
                    <Icon className="mb-2.5 h-5 w-5 text-gold" />
                    <h3 className="font-serif text-base font-semibold text-text">
                      {val.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-text-muted">
                      {val.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Milestones Timeline */}
        <section>
          <h2 className="mb-10 font-serif text-3xl font-bold text-text sm:text-4xl text-center">
            {t.about.milestonesTitle}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.milestones.map((m, idx) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="rounded-2xl border border-border/80 bg-surface p-6"
              >
                <div className="font-mono text-3xl font-bold gold-gradient-text">
                  {m.year}
                </div>
                <h3 className="mt-3 font-serif text-xl font-semibold text-text">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm text-text-muted">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FAQ + Contact Form */}
        <div className="grid gap-12 lg:grid-cols-12">
          {/* FAQ */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl font-bold text-text">
              {t.about.faqTitle}
            </h2>
            <div className="space-y-3">
              {t.about.faqs.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-2xl border border-border/80 bg-surface"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-text cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-gold transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-border/60 px-5 py-4 text-sm text-text-muted leading-relaxed">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-border/80 bg-surface p-7 sm:p-8">
              <h2 className="font-serif text-3xl font-bold text-text mb-6">
                {t.about.contactTitle}
              </h2>
              {sent ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 py-12 px-6 text-center">
                  <CheckCircle2 className="h-12 w-12 text-emerald-500 mb-3" />
                  <p className="text-sm font-medium text-text">{t.about.contactSent}</p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-5 rounded-full border border-border px-5 py-2 text-xs font-semibold text-text hover:border-gold cursor-pointer"
                  >
                    {t.common.close}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      required
                      value={form.sender}
                      onChange={(e) => setForm({ ...form, sender: e.target.value })}
                      placeholder={t.about.yourName}
                      className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none focus:border-gold transition-colors"
                    />
                    <input
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder={t.about.yourPhone}
                      className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder={t.about.yourEmail}
                      className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none focus:border-gold transition-colors"
                    />
                    <input
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder={t.about.subject}
                      className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  <textarea
                    required
                    rows={4}
                    value={form.body}
                    onChange={(e) => setForm({ ...form, body: e.target.value })}
                    placeholder={t.about.message}
                    className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none focus:border-gold transition-colors resize-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#c49620] px-6 py-3.5 text-sm font-semibold text-[#0b101b] shadow-md hover:brightness-110 transition-all cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    {t.about.sendMsg}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

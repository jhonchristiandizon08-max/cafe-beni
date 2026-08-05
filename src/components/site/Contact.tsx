import { useState, type FormEvent } from "react";
import { Phone, Send, MapPin } from "lucide-react";
import { toast } from "sonner";
import { Reveal, SectionHeading } from "./Reveal";
import { MAPS_URL } from "./Visit";

const fields = [
  { id: "name", label: "Name", type: "text", placeholder: "Juan Dela Cruz", autoComplete: "name" },
  { id: "email", label: "Email", type: "email", placeholder: "you@email.com", autoComplete: "email" },
  { id: "phone", label: "Phone", type: "tel", placeholder: "+63 900 000 0000", autoComplete: "tel" },
] as const;

export function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Thank you! We'll get back to you shortly.");
    }, 700);
  };

  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-24 lg:px-8 lg:py-32">
      <SectionHeading
        eyebrow="Contact"
        title="Reserve a table or say hello"
        description="Planning a study session, a meeting or a small celebration? Send us a note and we'll save you a seat."
      />

      <Reveal delay={0.1}>
        <form
          onSubmit={onSubmit}
          className="mt-12 rounded-[2rem] border border-border bg-card p-7 shadow-lift sm:p-10"
        >
          <div className="grid gap-5 sm:grid-cols-3">
            {fields.map((f) => (
              <div key={f.id} className="flex flex-col gap-2">
                <label htmlFor={f.id} className="text-sm font-medium text-brown-deep">
                  {f.label}
                </label>
                <input
                  id={f.id}
                  name={f.id}
                  type={f.type}
                  required={f.id !== "phone"}
                  autoComplete={f.autoComplete}
                  placeholder={f.placeholder}
                  className="min-h-12 rounded-2xl border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-sage focus:ring-2 focus:ring-sage/30 focus:outline-none"
                />
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <label htmlFor="message" className="text-sm font-medium text-brown-deep">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Tell us how many guests and what time you'd like to visit."
              className="rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-sage focus:ring-2 focus:ring-sage/30 focus:outline-none"
            />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              disabled={sending}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brown px-7 text-sm font-semibold text-butter transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-70"
            >
              <Send className="size-4" aria-hidden="true" />
              {sending ? "Sending…" : "Send Message"}
            </button>
            <a
              href="tel:+639000000000"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brown/25 px-7 text-sm font-semibold text-brown transition-colors duration-300 hover:bg-butter-soft"
            >
              <Phone className="size-4" aria-hidden="true" /> Call Café
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brown/25 px-7 text-sm font-semibold text-brown transition-colors duration-300 hover:bg-butter-soft"
            >
              <MapPin className="size-4" aria-hidden="true" /> Get Directions
            </a>
          </div>
        </form>
      </Reveal>
    </section>
  );
}
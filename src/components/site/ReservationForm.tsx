import { useState, type FormEvent } from "react";
import { CalendarCheck, Send } from "lucide-react";
import { toast } from "sonner";
import { reservationSchema, submitReservation } from "@/lib/reservations.functions";
import type { Branch } from "@/data/branches";

const input =
  "min-h-12 rounded-2xl border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-sage focus:ring-2 focus:ring-sage/30 focus:outline-none";

export function ReservationForm({ branch }: { branch: Branch }) {
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<null | { date: string; time: string; guests: number }>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = Object.fromEntries(new FormData(form));
    const parsed = reservationSchema.safeParse({ ...fd, branchId: branch.id });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setSending(true);
    try {
      await submitReservation({ data: parsed.data });
      setDone({ date: parsed.data.visitDate, time: parsed.data.visitTime, guests: parsed.data.guests });
      form.reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  if (done) {
    return (
      <div className="rounded-[2rem] border border-border bg-card p-10 text-center shadow-lift">
        <CalendarCheck className="mx-auto size-10 text-sage" aria-hidden="true" />
        <h3 className="mt-4 font-display text-2xl text-brown-deep">Request received</h3>
        <p className="mt-3 text-sm text-muted-foreground">
          {branch.shortName} · {done.date} at {done.time} · {done.guests} guest
          {done.guests > 1 ? "s" : ""}. The branch will get back to you to confirm.
        </p>
        <button
          type="button"
          onClick={() => setDone(null)}
          className="mt-6 inline-flex min-h-11 items-center rounded-full border border-border px-6 text-sm font-semibold text-brown-deep hover:bg-butter-soft"
        >
          Make another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[2rem] border border-border bg-card p-7 shadow-lift sm:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Name"><input name="guestName" required maxLength={100} autoComplete="name" className={input} /></Field>
        <Field label="Email"><input name="email" type="email" required maxLength={255} autoComplete="email" className={input} /></Field>
        <Field label="Phone"><input name="phone" type="tel" maxLength={30} autoComplete="tel" className={input} /></Field>
        <Field label="Date"><input name="visitDate" type="date" required className={input} /></Field>
        <Field label="Time"><input name="visitTime" type="time" required className={input} /></Field>
        <Field label="Guests"><input name="guests" type="number" min={1} max={30} defaultValue={2} required className={input} /></Field>
      </div>
      <div className="mt-5">
        <Field label="Special requests">
          <textarea name="specialRequests" rows={4} maxLength={1000} className={`${input} py-3`} />
        </Field>
      </div>
      <button
        type="submit"
        disabled={sending}
        className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-sage px-7 text-sm font-semibold text-cream transition-transform duration-300 hover:-translate-y-0.5 hover:bg-sage-deep disabled:opacity-70"
      >
        <Send className="size-4" aria-hidden="true" />
        {sending ? "Sending…" : `Request a table at ${branch.shortName}`}
      </button>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-brown-deep">
      {label}
      {children}
    </label>
  );
}

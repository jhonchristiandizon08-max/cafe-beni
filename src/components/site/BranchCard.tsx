import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Check, Clock, Copy, Facebook, MapPin, Navigation, Phone, Star } from "lucide-react";
import { toast } from "sonner";
import {
  directionsUrl,
  fullAddress,
  isOpenNow,
  mapsSearchUrl,
  type Branch,
} from "@/data/branches";

export function StatusBadge({ branch }: { branch: Branch }) {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const tick = () => setOpen(isOpenNow(branch));
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, [branch]);

  if (open === null) return null;
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
        open ? "bg-sage text-cream" : "bg-brown-deep/85 text-cream"
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${open ? "animate-pulse bg-cream" : "bg-cream/60"}`}
        aria-hidden="true"
      />
      {open ? "Open Now" : "Closed"}
    </span>
  );
}

export function BranchCard({
  branch,
  delay = 0,
  onViewOnMap,
}: {
  branch: Branch;
  delay?: number;
  onViewOnMap?: (id: string) => void;
}) {
  const [copied, setCopied] = useState(false);

  const copyAddress = async () => {
    const text = `${branch.name} — ${fullAddress(branch)}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success("Address copied to clipboard");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy — please copy manually.");
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-lift"
    >
      <div className="relative aspect-[3/2] overflow-hidden">
        <img
          src={branch.image}
          alt={branch.imageAlt}
          loading="lazy"
          width={1200}
          height={800}
          className="size-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brown-deep/70 via-brown-deep/5 to-transparent" />
        <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
          <StatusBadge branch={branch} />
          {branch.isMain && (
            <span className="rounded-full bg-butter px-3 py-1.5 text-xs font-semibold text-brown-deep">
              Main Branch
            </span>
          )}
        </div>
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
          <h3 className="font-display text-2xl leading-tight text-cream">{branch.shortName}</h3>
          <span className="inline-flex items-center gap-1 rounded-full bg-cream/90 px-2.5 py-1 text-xs font-semibold text-brown-deep">
            <Star className="size-3 fill-current text-sage-deep" aria-hidden="true" />
            {branch.rating.toFixed(1)}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-7">
        <div className="flex gap-3">
          <MapPin className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
          <address className="text-sm leading-relaxed text-muted-foreground not-italic">
            {branch.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </div>

        <div className="flex items-center gap-3 text-sm text-foreground/85">
          <Clock className="size-4 shrink-0 text-sage" aria-hidden="true" />
          {branch.hours.label}
        </div>

        <ul className="flex flex-wrap gap-2">
          {branch.services.map((s) => (
            <li
              key={s}
              className="rounded-full border border-border bg-butter-soft px-3 py-1.5 text-xs font-medium text-brown-deep"
            >
              {s}
            </li>
          ))}
        </ul>

        <ul className="space-y-1.5 text-xs leading-relaxed text-muted-foreground">
          {branch.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span className="mt-1.5 size-1 shrink-0 rounded-full bg-sage" aria-hidden="true" />
              {h}
            </li>
          ))}
        </ul>

        <p className="text-xs text-sage-deep">Distance — enable location to see how far you are</p>

        <div className="mt-auto grid gap-2.5 sm:grid-cols-2">
          <a
            href={directionsUrl(branch)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brown px-4 text-sm font-semibold text-butter transition-transform duration-300 hover:-translate-y-0.5 hover:bg-brown-deep"
          >
            <Navigation className="size-4" aria-hidden="true" />
            Get Directions
          </a>
          <a
            href={mapsSearchUrl(branch)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-brown-deep transition-colors duration-300 hover:bg-butter-soft"
          >
            <MapPin className="size-4" aria-hidden="true" />
            Google Maps
          </a>
          <button
            type="button"
            onClick={copyAddress}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-brown-deep transition-colors duration-300 hover:bg-butter-soft"
          >
            {copied ? (
              <Check className="size-4 text-sage" aria-hidden="true" />
            ) : (
              <Copy className="size-4" aria-hidden="true" />
            )}
            {copied ? "Copied" : "Copy Address"}
          </button>
          {branch.facebook && (
            <a
              href={branch.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label={`${branch.name} on Facebook`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-brown-deep transition-all duration-300 hover:-translate-y-0.5 hover:bg-butter-soft"
            >
              <Facebook className="size-4" aria-hidden="true" />
              Facebook
            </a>
          )}
          {branch.phone ? (
            <a
              href={`tel:${branch.phone.replace(/\s/g, "")}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-brown-deep transition-colors duration-300 hover:bg-butter-soft"
            >
              <Phone className="size-4" aria-hidden="true" />
              Call Branch
            </a>
          ) : (
            <button
              type="button"
              onClick={() => toast("Phone number coming soon for this branch.")}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-dashed border-border bg-transparent px-4 text-sm font-semibold text-muted-foreground transition-colors duration-300 hover:bg-butter-soft"
            >
              <Phone className="size-4" aria-hidden="true" />
              Call Branch
            </button>
          )}
        </div>

        <Link
          to="/branches/$branchId"
          params={{ branchId: branch.id }}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-sage px-4 text-sm font-semibold text-cream transition-transform duration-300 hover:-translate-y-0.5 hover:bg-sage-deep"
        >
          Visit Branch Page
        </Link>

        {onViewOnMap && (
          <button
            type="button"
            onClick={() => onViewOnMap(branch.id)}
            className="text-sm font-semibold text-sage-deep underline-offset-4 transition-colors hover:text-brown hover:underline"
          >
            View on map ↓
          </button>
        )}
      </div>
    </motion.article>
  );
}

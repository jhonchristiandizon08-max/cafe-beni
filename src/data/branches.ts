import branchSkytech from "@/assets/branch-skytech.jpg";
import branchAngeles from "@/assets/branch-angeles.jpg";
import branchMagalang from "@/assets/branch-magalang.jpg";

export type BranchHours =
  | { kind: "24h"; label: string }
  | { kind: "daily"; label: string; opensMinutes: number; closesMinutes: number };

export type Branch = {
  id: string;
  name: string;
  shortName: string;
  city: string;
  image: string;
  imageAlt: string;
  addressLines: string[];
  hours: BranchHours;
  services: string[];
  highlights: string[];
  rating: number;
  isMain?: boolean;
  phone?: string;
  mapQuery: string;
  coords: { lat: number; lng: number };
};

export const branches: Branch[] = [
  {
    id: "skytech",
    name: "Café Béni – Skytech IT Park",
    shortName: "Skytech IT Park",
    city: "Mabalacat City",
    image: branchSkytech,
    imageAlt: "Café Béni Skytech IT Park branch exterior at golden hour",
    addressLines: [
      "5HRM+C6J, MacArthur Highway",
      "Skytech IT Park",
      "Mabalacat City, Pampanga",
    ],
    hours: { kind: "24h", label: "Open 24 Hours" },
    services: [
      "Dine-in",
      "Takeout",
      "Outdoor Seating",
      "Laptop Friendly",
      "Free Parking",
      "Wheelchair Accessible",
    ],
    highlights: [
      "Main Branch",
      "Great Coffee",
      "Great Desserts",
      "Perfect for studying",
      "Popular among students and professionals",
    ],
    rating: 4.4,
    isMain: true,
    mapQuery: "Skytech IT Park MacArthur Highway Mabalacat Pampanga",
    coords: { lat: 15.2213, lng: 120.5747 },
  },
  {
    id: "angeles",
    name: "Café Béni – Angeles City",
    shortName: "Angeles City",
    city: "Angeles City",
    image: branchAngeles,
    imageAlt: "Café Béni Angeles City branch modern interior at night",
    addressLines: [
      "Corner Pag-Asa Street",
      "Jake Gonzales Boulevard",
      "Angeles City, Pampanga 2009",
    ],
    hours: { kind: "24h", label: "Open 24 Hours" },
    services: ["Dine-in"],
    highlights: [
      "Newly opened branch",
      "Modern interior",
      "Convenient city location",
      "Perfect for meetings and late-night coffee",
    ],
    rating: 5.0,
    mapQuery: "Pag-Asa Street Jake Gonzales Boulevard Angeles City Pampanga",
    coords: { lat: 15.1583, lng: 120.5896 },
  },
  {
    id: "magalang",
    name: "Café Béni – Magalang",
    shortName: "Magalang",
    city: "Magalang",
    image: branchMagalang,
    imageAlt: "Café Béni Magalang branch spacious sunlit interior with plants",
    addressLines: ["Phase 1", "Magalang", "Pampanga"],
    hours: { kind: "daily", label: "Open Daily · Closes 12:00 AM", opensMinutes: 7 * 60, closesMinutes: 24 * 60 },
    services: ["Dine-in", "Takeout"],
    highlights: [
      "Spacious seating",
      "Cozy atmosphere",
      "Family-friendly",
      "Great coffee and meals",
    ],
    rating: 4.6,
    mapQuery: "Magalang Pampanga Phase 1",
    coords: { lat: 15.2158, lng: 120.6636 },
  },
];

export const fullAddress = (b: Branch) => b.addressLines.join(", ");

export const mapsSearchUrl = (b: Branch) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.mapQuery)}`;

export const directionsUrl = (b: Branch) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(b.mapQuery)}`;

export const mapEmbedUrl = (b: Branch) =>
  `https://www.google.com/maps?q=${encodeURIComponent(b.mapQuery)}&output=embed`;

/** Local (Asia/Manila) open state for a branch. */
export function isOpenNow(b: Branch, now = new Date()): boolean {
  if (b.hours.kind === "24h") return true;
  const manila = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Manila" }));
  const minutes = manila.getHours() * 60 + manila.getMinutes();
  return minutes >= b.hours.opensMinutes && minutes < b.hours.closesMinutes;
}

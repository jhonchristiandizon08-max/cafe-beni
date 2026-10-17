import gCoffee from "@/assets/g-coffee.jpg";
import gDessert from "@/assets/g-dessert.jpg";
import gWorkspace from "@/assets/g-workspace.jpg";
import gNight from "@/assets/g-night.jpg";
import gInterior from "@/assets/g-interior.jpg";
import gPeople from "@/assets/g-people.jpg";
import gFood from "@/assets/g-food.jpg";
import hero from "@/assets/hero.jpg";
import branchSkytech from "@/assets/branch-skytech.jpg";
import branchAngeles from "@/assets/branch-angeles.jpg";
import branchMagalang from "@/assets/branch-magalang.jpg";

export type GalleryShot = { src: string; alt: string; tag: string; branchId: string };

/** Photos per branch. Replace or add images here — each must name its branch. */
export const galleryShots: GalleryShot[] = [
  { branchId: "magalang", src: branchMagalang, alt: "Magalang branch sunlit interior", tag: "Interior" },
  { branchId: "magalang", src: gPeople, alt: "Two friends laughing over coffee", tag: "Customers" },
  { branchId: "magalang", src: gFood, alt: "Grilled sandwich with side salad", tag: "Food" },
  { branchId: "magalang", src: gInterior, alt: "Café interior with arched windows", tag: "Interior" },
  { branchId: "skytech", src: branchSkytech, alt: "Skytech IT Park branch at golden hour", tag: "Outdoor seating" },
  { branchId: "skytech", src: gWorkspace, alt: "Quiet workspace corner with laptop", tag: "Workspace" },
  { branchId: "skytech", src: gCoffee, alt: "Latte art in a cream ceramic cup", tag: "Coffee" },
  { branchId: "skytech", src: hero, alt: "Barista pouring coffee at golden hour", tag: "Coffee" },
  { branchId: "angeles", src: branchAngeles, alt: "Angeles City branch modern interior at night", tag: "Interior" },
  { branchId: "angeles", src: gNight, alt: "Outdoor seating at night under string lights", tag: "Night ambiance" },
  { branchId: "angeles", src: gDessert, alt: "Slice of Basque burnt cheesecake", tag: "Desserts" },
];

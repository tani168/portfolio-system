import campusBookSwapCover from "@/assets/campusbookswap-cover.png";
import ekslibrisCover from "@/assets/ekslibris-cover.png";
import lookAtMeCover from "@/assets/look-at-me-cover.png";

// Graphic design work, shown only on the Work page.
export const graphicCases = [
  {
    title: "Lager Tank",
    summary: "A brand book for Lager Tank.",
    href: "/work/lager-tank",
  },
  {
    title: "Posters",
    summary: "A selection of poster designs.",
    href: "/work/posters",
  },
];

// The UX/UI case studies, in order. They are also featured on the home page.
export const featuredCases = [
  {
    number: "№ 01",
    type: "Mobile app",
    title: "Ekslibris",
    summary:
      "A book club app for Ukrainian-speaking readers, from interviews to a design system and accessibility audit.",
    href: "/work/ekslibris",
    cover: ekslibrisCover,
  },
  {
    number: "№ 02",
    type: "Web service",
    title: "CampusBookSwap",
    summary:
      "A textbook exchange for international students in Prague: research, user flow and responsive UI.",
    href: "/work/campusbookswap",
    cover: campusBookSwapCover,
  },
  {
    number: "№ 03",
    type: "Website redesign",
    title: "Look at Me",
    summary:
      "A hair salon website redesign with clearer services, prices and online booking.",
    href: "/work/look-at-me",
    cover: lookAtMeCover,
  },
];

import portrait0 from "../assets/team/alex-zhan.avif";
import portraitTimmy from "../assets/team/timmy.avif";
import portrait1 from "../assets/team/tianlin-liu.avif";
import portrait2 from "../assets/team/yunfei-xia.avif";
import portrait3 from "../assets/team/catherine-j.avif";
import portrait4 from "../assets/team/franklin-zhou.avif";
import portrait5 from "../assets/team/charlie-huang.avif";
import portrait6 from "../assets/team/eric-shu.avif";
import portrait7 from "../assets/team/samuel-li.avif";
import portrait8 from "../assets/team/derek-hu.avif";
import portrait9 from "../assets/team/eric-zou.avif";
import portrait10 from "../assets/team/andy-liu.avif";
import portrait11 from "../assets/team/yichen-wu.avif";
import portrait12 from "../assets/team/justin-kim.avif";
import portrait13 from "../assets/team/vincent-huang.avif";
import portrait14 from "../assets/team/kennan-suen.avif";
import portrait15 from "../assets/team/jonathan-yu.avif";
import portrait16 from "../assets/team/jane-liu.avif";

const gradeLevels: Record<string, string> = {
  "Alex Zhan": "Junior, Officer & Website Maintainer",
  "Timothy Liu": "Junior, Officer & Website Maintainer",
  "Tianlin Liu": "Junior, Officer",
  "Yunfei (Steven) Xia": "Junior, Officer",
  "Catherine J": "Junior, Officer",
  "Franklin Zhou": "Junior, Officer",
  "Zhoulei (Charlie) Huang": "Sophomore, Officer",
  "Eric Shu": "Sophomore, Officer",
  "Samuel Li": "Sophomore, Officer",
  "Xiaohan (Jane) Liu": "Sophomore, Officer",
  "Derek Hu": "Sophomore, Officer",
  "Eric Zou": "Sophomore, Officer",
  "Andy Liu": "Sophomore, Officer",
  "Yichen Wu": "Freshman, Officer",
  "Justin Kim": "Freshman, Officer",
  "Vincent Huang": "8th Grade, Officer",
  "Kennan Suen": "7th Grade, Officer",
  "Jonathan Yu": "7th Grade, Officer",
};

export const volunteerSlides = [
  {
    image: portrait0,
    title: "Alex Zhan",
    description: [
      "MathCounts Nationals CDR Semifinalist",
      "Perfect Score on AMC8/10",
      "Qualified for MOP 2026",
      "2026 AMM Silver Medalist",
      "USACO Gold",
      "USAPHO Silver",
    ],
  },
  {
    image: portraitTimmy,
    title: "Timothy Liu",
    description: [
      "Creator and main developer of Pal4Pal's website",
      "USACO Silver",
    ],
  },
  {
    image: portrait1,
    title: "Tianlin Liu",
    description: [
      "AIME qualifier since seventh grade",
      "BMT, SMT, InteGIRLS awards",
      "MPfG Gold Medalist",
      "AMM Bronze Medalist",
    ],
  },
  {
    image: portrait2,
    title: "Yunfei (Steven) Xia",
    description: ["USAPhO qualifier", "SMT honors", "AMC8 book contributor"],
  },
  {
    image: portrait3,
    title: "Catherine J",
    description: ["Geometry enthusiast"],
  },
  {
    image: portrait4,
    title: "Franklin Zhou",
    description: [
      "Four AIME appearances",
      "AMC10 DHR",
      "2026 JMO Honors",
      "2026 AMM Bronze Medalist",
      "Alpha Star Math Instructor",
      "Fisher Middle School Mathcounts Team Coach",
    ],
  },
  {
    image: portrait5,
    title: "Zhoulei (Charlie) Huang",
    description: [
      "Six AIME qualifications",
      "AMC8/10 DHR",
      "9th place BMT 2025 Discrete",
      "ARML SFBA elite team",
      "TKA coach and tournament co-director",
      "TKA Knightshine Choir Pianist",
    ],
  },
  {
    image: portrait6,
    title: "Eric Shu",
    description: [
      "MOP Participant",
      "USAMO Award",
      "AMC 8/10/12 DHR",
      "ARML Top 20 Individual",
      "USACO Gold",
    ],
  },
  {
    image: portrait7,
    title: "Samuel Li",
    description: ["Multiple AIME qualifications", "Teaching since sixth grade"],
  },
  {
    image: portrait16,
    title: "Xiaohan (Jane) Liu",
    description: [
      "REC Drones Regionals & All-Service National Qualifier",
      "Calculus enthusiast",
    ],
  },
  {
    image: portrait8,
    title: "Derek Hu",
    description: [
      "4-time AIME qualifier",
      "AMC10 DHR",
      "2023 AlphaStar scholarship",
    ],
  },
  {
    image: portrait9,
    title: "Eric Zou",
    description: [
      "2025 and 2026 MOP attendee",
      "USAMO 2024–25 qualifier",
      "USAPhO bronze",
      "Perfect AMC12",
    ],
  },
  {
    image: portrait10,
    title: "Andy Liu",
    description: [
      "USA IMO TST Invitee",
      "MOP Participant",
      "USACO Gold",
      "USAPhO bronze",
      "National Science Bowl champion team",
      "Mathcounts National Contestant",
      "Perfect Score on AMC8/10",
    ],
  },
  {
    image: portrait11,
    title: "Yichen Wu",
    description: [
      "California MATHCOUNTS national representative",
      "AMC8/10 DHR",
      "ARML elite team",
    ],
  },
  {
    image: portrait12,
    title: "Justin Kim",
    description: [
      "MATHCOUNTS national champion",
      "Perfect AMC8/10/12",
      "USAJMO honorable mention",
    ],
  },
  {
    image: portrait13,
    title: "Vincent Huang",
    description: [
      "Perfect AMC8",
      "10th, Northern California MATHCOUNTS",
      "AMC10 DHR",
      "AIME qualifier since 6th grade",
      "2026 BmMT 13th Place",
    ],
  },
  {
    image: portrait14,
    title: "Kennan Suen",
    description: [
      "Four AIME qualifications",
      "AMC10 DHR",
      "Eighth, BMT geometry",
    ],
  },
  {
    image: portrait15,
    title: "Jonathan Yu",
    description: [
      "USAJMO honors",
      "2026 MATHCOUNTS quarterfinalist",
      "2025 BMT general winner",
    ],
  },
].map((slide) => ({ ...slide, subtitle: gradeLevels[slide.title] }));

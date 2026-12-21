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

const gradeLevels: Record<string, string> = {
  "Alex Zhan": "Junior, Founder",
  "Timothy Liu": "Junior, Website Maintainer",
  "Tianlin Liu": "Junior, Problem writer",
  "Yunfei (Steven) Xia": "Junior, Problem writer",
  "Catherine J": "Junior, Problem writer",
  "Franklin Zhou": "Junior, Problem writer",
  "Charlie Huang": "Sophomore, Problem writer",
  "Eric Shu": "Sophomore, Problem writer",
  "Samuel Li": "Sophomore, Problem writer",
  "Derek Hu": "Sophomore, Problem writer",
  "Eric Zou": "Sophomore, Problem writer",
  "Andy Liu": "Sophomore, Problem writer",
  "Yichen Wu": "Freshman, Problem writer",
  "Justin Kim": "Freshman, Problem writer",
  "Vincent Huang": "8th Grade, Problem writer",
  "Kennan Suen": "7th Grade, Problem writer",
  "Jonathan Yu": "7th Grade, Problem writer",
};

export const volunteerSlides = [
  {
    image: portrait0,
    title: "Alex Zhan",
    description: [
      "MathCounts Nationals Countdown Round",
      "Full score on AMC10 2023 and 2024",
      "JMO Honor Roll",
      "USACO Gold",
      "USAPHO Silver",
    ],
  },
  {
    image: portrait1,
    title: "Tianlin Liu",
    description: [
      "AIME qualifier since seventh grade",
      "BMT, SMT, InteGIRLS awards",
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
    description: ["Four AIME appearances", "AMC10 DHR"],
  },
  {
    image: portrait5,
    title: "Charlie Huang",
    description: ["Four AIME qualifications", "AMC8/10 DHR", "TKA coach"],
  },
  {
    image: portrait6,
    title: "Eric Shu",
    description: [
      "Four AIME qualifications",
      "ARML national runner-up team",
      "BMmT winning team",
    ],
  },
  {
    image: portrait7,
    title: "Samuel Li",
    description: ["Multiple AIME qualifications", "Teaching since sixth grade"],
  },
  {
    image: portrait8,
    title: "Derek Hu",
    description: [
      "Two AIME qualifications",
      "AMC10 DHR",
      "2023 AlphaStar scholarship",
    ],
  },
  {
    image: portrait9,
    title: "Eric Zou",
    description: [
      "2025 MOP attendee",
      "USAMO 2024–25 qualifier",
      "USAPhO bronze",
      "Perfect AMC12",
    ],
  },
  {
    image: portrait10,
    title: "Andy Liu",
    description: [
      "JMO honors",
      "USAPhO bronze",
      "National Science Bowl champion team",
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
      "AMC10 DHR",
      "10th, Northern California MATHCOUNTS",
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
  {
    image: portraitTimmy,
    title: "Timothy Liu",
    description: ["Maintains the website", "Is bad at math"],
  },
].map((slide) => ({ ...slide, subtitle: gradeLevels[slide.title] }));

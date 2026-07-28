import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Timeline } from "@/components/sections/timeline";
import { Achievements } from "@/components/sections/achievements";
import { Architecture } from "@/components/sections/architecture";
import { Resume } from "@/components/sections/resume";

const CareerMap = dynamic(() =>
  import("@/components/sections/career-map").then((m) => m.CareerMap),
);
const Contact = dynamic(() =>
  import("@/components/sections/contact").then((m) => m.Contact),
);

export default function Home() {
  return (
    <>
      <Hero />
      <Timeline />
      <Projects />
      <Skills />
      <CareerMap />
      {/* <Architecture /> */}
      {/* <Achievements /> */}
      <Resume />
      <Contact />
    </>
  );
}

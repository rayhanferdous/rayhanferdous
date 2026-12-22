import { projectShowcaseData } from "@/data/ProjectShowcaseData";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Rectangle from "../Rectangle";
import ProjectShowcaseCard from "./ProjectShowcaseCard";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

function ProjectShowcase() {
  const showcaseRef = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        {
          isMobile: "(max-width: 767px)",
          isDesktop: "(min-width: 768px)",
        },
        ({ conditions }) => {
          const isMobile = conditions.isMobile;
          gsap.fromTo(
            ".project-showcase-title",
            { opacity: 0, y: 50 },
            {
              opacity: 1,
              y: 0,
              duration: isMobile ? 0.55 : 1.5,
              ease: "power1.out",
              scrollTrigger: {
                trigger: ".project-showcase-title",
                start: isMobile ? "top 88%" : "top 70%",
                end: isMobile ? "top 55%" : "top 40%",
                scrub: isMobile ? false : true,
                once: isMobile,
                invalidateOnRefresh: true,
                markers: false,
              },
            }
          );
          projectShowcaseData.forEach((_, index) => {
            const offset = isMobile ? 24 : 500;
            gsap.fromTo(
              `.projectItem-${index}`,
              {
                opacity: 0,
                x: index % 2 === 0 ? -offset : offset,
              },
              {
                opacity: 1,
                x: 0,
                duration: isMobile ? 0.55 : 2,
                ease: "power1.out",
                scrollTrigger: {
                  trigger: `.projectItem-${index}`,
                  start: isMobile ? "top 88%" : "top 70%",
                  end: isMobile ? "top 55%" : "top 40%",
                  scrub: isMobile ? false : true,
                  once: isMobile,
                  invalidateOnRefresh: true,
                  markers: false,
                },
              }
            );
          });
        }
      );

      return () => media.revert();
    },
    { scope: showcaseRef }
  );

  return (
    <div ref={showcaseRef} id="projects" className="relative overflow-hidden">
      <div className="mb-12 project-showcase-title">
        <h2 className="text-projectsTitle font-bold text-4xl xl:text-[56px] mb-4">
          My Projects
        </h2>
        <p className="text-secondery text-lg">
          Here is some of my projects. I am trying to create something better
          than other websites and developers. That's why I used modern
          technologies in these websites.
        </p>
      </div>
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2" id="projects">
        {projectShowcaseData.map((item, index) => (
          <div className={`projectItem-${index}`} key={index}>
            <ProjectShowcaseCard
              id={item.id}
              title={item.title}
              description={item.description}
              image={item.image}
              stack={item.stack}
              livepreview={item.livepreview}
              get_code={item.get_code}
            />
          </div>
        ))}
      </div>
      <Rectangle className={"top-[25%] right-0 rounded-l-full"} />
    </div>
  );
}

export default ProjectShowcase;

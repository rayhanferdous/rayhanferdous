import { experianceData } from "@/data/ExperianceData";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ExperianceCard from "./ExperianceCard";
import { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Experiance() {
  const experienceRef = useRef(null);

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
            ".experiance-title",
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: isMobile ? 0.55 : 1.5,
              ease: "power1.out",
              scrollTrigger: {
                trigger: ".experiance-title",
                start: isMobile ? "top 88%" : "top 80%",
                end: isMobile ? "top 55%" : "bottom 60%",
                scrub: isMobile ? false : true,
                once: isMobile,
                invalidateOnRefresh: true,
                markers: false,
              },
            }
          );
          experianceData.forEach((_, index) => {
            gsap.fromTo(
              `.experianceItem-${index}`,
              { opacity: 0, y: isMobile ? 20 : 30 },
              {
                opacity: 1,
                y: 0,
                duration: isMobile ? 0.55 : 1.5,
                ease: "power1.out",
                scrollTrigger: {
                  trigger: `.experianceItem-${index}`,
                  start: isMobile ? "top 88%" : "top 90%",
                  end: isMobile ? "top 55%" : "bottom 100%",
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
    { scope: experienceRef }
  );
  return (
    <div ref={experienceRef} id="experience" className="w-full flex items-center justify-center">
      <div className="w-[1005px] flex flex-col gap-[68px]">
        <div className="text-center experiance-title">
          <p className="text-secondery text-2xl mb-3.5">Experiance</p>
          <h2 className="text-projectsTitle font-bold text-4xl md:text-56">
            My Professional <br />
            Experiance
          </h2>
        </div>
        <div className="flex max-md:flex-wrap gap-[55px]">
          {experianceData.map((item, index) => (
            <ExperianceCard
              key={index}
              id={index}
              position={item.position}
              company={item.company}
              duration={item.duration}
              details={item.details}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Experiance;

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Rectangle from "../Rectangle";
import FollowMe from "./FollowMe";
import FooterInfoItem from "./FooterInfoItem";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

function Footer() {
  const footerRef = useRef(null);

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
            ".footer-top",
            { opacity: 0, y: isMobile ? 30 : 50 },
            {
              opacity: 1,
              y: 0,
              duration: isMobile ? 0.55 : 1.5,
              ease: "power1.out",
              scrollTrigger: {
                trigger: ".footer-top",
                start: isMobile ? "top 88%" : "top 80%",
                end: isMobile ? "top 55%" : "bottom 60%",
                scrub: isMobile ? false : true,
                once: isMobile,
                invalidateOnRefresh: true,
                markers: false,
              },
            }
          );

          gsap.to(".footer-info-item", {
            y: 0,
            opacity: 1,
            duration: isMobile ? 0.55 : 1,
            ease: "power1.out",
            stagger: isMobile ? 0 : 0.2,
          });
        }
      );
      return () => media.revert();
    },
    { scope: footerRef }
  );

  return (
    <footer ref={footerRef} className="relative">
      <div className="footer-top flex items-center flex-col mb-10 md:mb-[129px]">
        <h2 className="font-bold text-4xl md:text-4xl text-projectsTitle mb-4">
          Let’s Talk About Projects
        </h2>
        <p className="text-lg text-secondery">
          I am trying to do something better than other websites and developers.{" "}
          <br />I believe in myself, and I can make a valuable contribution to
          your team.
        </p>
      </div>

      <div
        id="contact"
        className="flex flex-wrap lg:items-center justify-between mb-20 gap-5 md:gap-10 lg:flex-row"
      >
        <FooterInfoItem label="Phone" value="+8801686333676" />
        <FooterInfoItem label="Email" value="rayhanferdous8@gmail.com" />
        <div className="footer-info-item translate-y-20 flex flex-wrap gap-6 items-center">
          <p className="text-secondery text-lg">Follow Me:</p>
          <FollowMe />
        </div>
      </div>

      <Rectangle className="-top-[70%] left-0 rounded-r-full" />
    </footer>
  );
}

export default Footer;

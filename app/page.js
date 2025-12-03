'use client';

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from 'gsap';
import Lenis from "lenis";
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Home() {
  const cardContainerRef = useRef(null);
  const stickyHeaderRef = useRef(null);
  const isGapAnimationCompletedRef = useRef(false);
  const isFlipAnimationCompletedRef = useRef(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0);

    const cardContainer = cardContainerRef.current;
    const stickyHeader = stickyHeaderRef.current;

    function initAnimation() {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

      const mm = gsap.matchMedia();

      mm.add("(max-width:999px)", () => {
        document.querySelectorAll(".card,.card-container,.sticky-header h1").forEach((el) => el.style = "");
        return {}
      });

      mm.add("(min-width:1000px)", () => {
        ScrollTrigger.create({
          trigger: ".sticky",
          start: "top top",
          end: `+=${window.innerHeight * 4}px`,
          scrub: 1,
          pin: true,
          pinSpacing: true,
          onUpdate: (self) => {
            const progress = self.progress;

            if (progress >= 0.1 && progress <= 0.25) {
              const headerProgress = gsap.utils.mapRange(
                0.1, 0.25, 0, 1, progress
              );
              const yvalue = gsap.utils.mapRange(0, 1, 40, 0, headerProgress);
              const opacityValue = gsap.utils.mapRange(0, 1, 0, 1, headerProgress);
              gsap.set(stickyHeader, {
                y: yvalue,
                opacity: opacityValue,
              });
            } else if (progress < 0.1) {
              gsap.set(stickyHeader, {
                y: 40, opacity: 0,
              });
            } else if (progress > 0.25) {
              gsap.set(stickyHeader, {
                y: 0, opacity: 1
              })
            }

            if (progress <= 0.25) {
              const widthPercentage = gsap.utils.mapRange(0, 0.25, 75, 60, progress);
              gsap.set(cardContainer, { width: `${widthPercentage}%` })
            } else {
              gsap.set(cardContainer, {
                width: "60%"
              })
            }

            if (progress >= 0.35 && !isGapAnimationCompletedRef.current) {
              gsap.to(cardContainer, {
                gap: "20px",
                duration: 0.5,
                ease: "power3.out"
              })

              gsap.to(["#card-1", "#card-2", "#card-3"], {
                borderRadius: "20px",
                duration: 0.5,
                ease: "power3.out"
              })
              isGapAnimationCompletedRef.current = true
            } else if (progress <= 0.35 && isGapAnimationCompletedRef.current) {
              gsap.to(cardContainer, {
                gap: "0px",
                duration: 0.5,
                ease: "power3.out"
              })

              gsap.to("#card-1", {
                borderRadius: "20px 0 0 20px",
                duration: 0.5,
                ease: "power3.out"
              })

              gsap.to("#card-2", {
                borderRadius: "0px",
                duration: 0.5,
                ease: "power3.out"
              })

              gsap.to("#card-3", {
                borderRadius: "0 20px 20px 0",
                duration: 0.5,
                ease: "power3.out"
              })
              isGapAnimationCompletedRef.current = false
            }

            if (progress >= 0.7 && !isFlipAnimationCompletedRef.current) {
              gsap.to(".card", {
                rotationY: 180,
                duration: 0.75,
                ease: "power3.inOut",
                stagger: 0.1,
              })

              gsap.to(["#card-1", "#card-3"], {
                y: 30,
                rotationZ: (i) => [-15, 15][i],
                duration: 0.75,
                ease: "power3.inOut",
              })

              isFlipAnimationCompletedRef.current = true
            } else if (progress < 0.7 && isFlipAnimationCompletedRef.current) {
              gsap.to(".card", {
                rotationY: 0,
                duration: 0.75,
                ease: "power3.inOut",
                stagger: -0.1,
              })

              gsap.to(["#card-1", "#card-3"], {
                y: 0,
                rotationZ: 0,
                duration: 0.75,
                ease: "power3.inOut",
              })
              isFlipAnimationCompletedRef.current = false
            }
          }
        })
      })
    }

    initAnimation();

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        initAnimation()
      }, 250)
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    }
  }, []);

  return (
    <>
      <section className="intro">
        <h1>
          Animation for splitting an image
        </h1>
      </section>
      <section className="sticky">
        <div className="sticky-header">
          <h1 ref={stickyHeaderRef}>Three pillars with one purpose</h1>
        </div>
        <div className="card-container" ref={cardContainerRef}>
          <div className="card" id="card-1">
            <div className="card-front">
              <Image src="/splitanimage-1.png" alt="" width={500} height={700} />
            </div>
            <div className="card-back">
              <span>(01)</span>
              <p>Lorem minim mollit anim exercitation duis sunt eu reprehenderit voluptate quis reprehenderit proident quis.</p>
            </div>
          </div>

          <div className="card" id="card-2">
            <div className="card-front">
              <Image src="/splitanimage-2.png" alt="" width={500} height={700} />
            </div>
            <div className="card-back">
              <span>(02)</span>
              <p>Sit incididunt adipisicing occaecat culpa aliqua deserunt mollit mollit dolore consequat mollit excepteur.</p>
            </div>
          </div>

          <div className="card" id="card-3">
            <div className="card-front">
              <Image src="/splitanimage-3.png" alt="" width={500} height={700} />
            </div>
            <div className="card-back">
              <span>(03)</span>
              <p>Fugiat commodo sunt voluptate cupidatat ipsum do incididunt.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="outro"></section>
    </>
  );
}

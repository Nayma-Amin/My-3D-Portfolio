import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Headers from "../components/3D_models/Headers";

gsap.registerPlugin(ScrollTrigger);

const Display = () => {
  const sectionRef = useRef(null);
  const work1Ref = useRef(null);
  const work2Ref = useRef(null);
  const work3Ref = useRef(null);
  const work4Ref = useRef(null);
  const work5Ref = useRef(null);

  useGSAP(() => {
    const workRefs = [work1Ref.current, work2Ref.current, work3Ref.current, work4Ref.current, work5Ref.current];

    workRefs.forEach((card, index) => {
      gsap.fromTo(
        card,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1.5,
      }
    );
  }, []);

  return (
    <section id="work" ref={sectionRef} className="work-display">
      <div className="w-full h-full md:px-20 px-5">
        <Headers title="My Recent Projects" sub="Project Overview" />

        <div className="displaylayout mt-4">
          {/* Left Side : My content */}
          <div className="first-project" ref={work1Ref}>

            <div className="image-wrapper">
                <img className="object-contain" src="/images/brothers-taxi-app-store.png" alt="Brothers Taxi rider app screens" />
            </div>
            <div className="text-content">
              <h2>Brothers Taxi</h2>

              <p className="text-white-50 md:text-xl">
                A complete ride-hailing ecosystem connecting passengers and drivers through ride booking, real-time tracking, trip management, payments, and transparent pricing. The rider and driver apps streamline the journey from ride requests and navigation to trip completion.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://apps.apple.com/gb/app/brothers-taxi/id6757257220"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill"
                >
                  <div className="inner">Rider App Store</div>
                </a>
                <a
                  href="https://apps.apple.com/gb/app/brothers-taxi-drivers/id6757257138"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill"
                >
                  <div className="inner">Driver App Store</div>
                </a>
              </div>
            </div>
          </div>
            <article className="project-card" ref={work2Ref}>
              <div className="image-wrapper bg-[#b7d9c8]">
                <img src="/images/softnutrivia.png" alt="Softnutrivia" />
              </div>
              <div className="card-body">
                <h2>Softnutrivia</h2>
                <p className="text-white-50 md:text-lg">An AI-powered nutrition and meal-tracking application for personalized guidance, calorie and protein tracking, and healthier eating habits.</p>
                <a
                  href="https://apps.apple.com/us/app/softnutrivia/id6779121437"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill"
                >
                  <div className="inner">App Store</div>
                </a>
              </div>
            </article>

            <article className="project-card" ref={work3Ref}>
              <div className="image-wrapper bg-[#1fb8a3]">
                <img src="/images/artisan.png" alt="Artisan SA" />
              </div>
              <div className="card-body">
                <h2>Artisan SA</h2>
                <p className="text-white-50 md:text-lg">A digital marketplace connecting customers with verified artisans and service professionals across South Africa.</p>
                <a
                  href="https://play.google.com/store/apps/details?id=com.kashmira.app&pcampaignid=web_share"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill"
                >
                  <div className="inner">Play Store</div>
                </a>
              </div>
            </article>

            <article className="project-card" ref={work4Ref}>
              <div className="image-wrapper bg-[#ead8c7]">
                <img src="/images/brt-wellness.png" alt="BRT Wellness app screens" />
              </div>
              <div className="card-body">
                <h2>BRT Wellness</h2>
                <p className="text-white-50 md:text-lg">An AI powered wellness app inspired by Traditional Chinese Medicine, with tongue photo constitution analysis, personalized diet guidance, acupoint routines, daily check-ins, progress trends, and a wellness chat assistant.</p>
                <a
                  href="https://play.google.com/store/apps/details?id=com.brtwellness.app&pcampaignid=web_share"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill"
                >
                  <div className="inner">Play Store</div>
                </a>
              </div>
            </article>

            <article className="project-card" ref={work5Ref}>
              <div className="image-wrapper bg-[#d9eaf5]">
                <img src="/images/fortrexx-home-dna.png" alt="Fortrexx Home DNA app screens" />
              </div>
              <div className="card-body">
                <h2>Fortrexx Home DNA</h2>
                <p className="text-white-50 md:text-lg">An AI powered property management app for homeowners, inspectors, and builders. It tracks inspections, maintenance, warranties, and documents, with a Home DNA Score and insights to help maintain each property.</p>
                <a
                  href="https://play.google.com/store/apps/details?id=com.fortrexxhomedna.app&pcampaignid=web_share"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill"
                >
                  <div className="inner">Play Store</div>
                </a>
              </div>
            </article>
        </div>
      </div>
    </section>
  );
};

export default Display;

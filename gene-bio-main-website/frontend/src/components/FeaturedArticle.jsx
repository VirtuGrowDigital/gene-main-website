// import { CalendarDays, ArrowRight } from "lucide-react";
// import { Link } from "react-router-dom";

// import featuredImage from "../assets/images/malaria2.jpeg";

// export default function FeaturedArticle() {
//   return (
//     <section className="bg-white py-14 sm:py-16 md:py-20 lg:py-24">
//       <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-6 lg:px-8">

//         <div className="overflow-hidden rounded-[22px] bg-white shadow-[0_30px_70px_rgba(0,0,0,.12)] sm:rounded-[26px] lg:rounded-[28px]">

//           <div className="grid lg:grid-cols-[58%_42%]">

//             {/* LEFT IMAGE */}
//             <div className="relative h-[280px] sm:h-[380px] md:h-[480px] lg:h-[620px]">

//               <img
//                 src={featuredImage}
//                 alt="Malaria symptoms, prevention and testing"
//                 className="h-full w-full object-cover"
//               />

//               <div className="absolute left-5 top-5 rounded-full bg-[#29BDF4] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white sm:left-6 sm:top-6 sm:text-[11px] sm:tracking-[0.18em]">
//                 Malaria Awareness
//               </div>

//             </div>

//             {/* RIGHT CONTENT */}
//             <div className="flex flex-col justify-center px-6 py-10 sm:px-9 sm:py-12 md:px-12 md:py-14 lg:px-16 lg:py-14">

//               {/* META */}
//               <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] text-[#777] sm:gap-4 sm:text-[13px]">

//                 <CalendarDays size={15} />

//                 <span>September 02, 2026</span>

//                 <span>•</span>

//                 <span>10 min read</span>

//               </div>

//               {/* TITLE */}
//               <h2 className="mt-6 text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-[#202020] sm:mt-7 sm:text-[42px] md:text-[48px] lg:mt-8 lg:text-[54px] lg:leading-[1.05]">

//                 Malaria
//                 <br />
//                 Symptoms,
//                 <br />
//                 Causes &
//                 <br />
//                 Prevention

//               </h2>

//               {/* DESCRIPTION */}
//               <p className="mt-6 text-[16px] leading-7 text-[#666] sm:mt-7 sm:text-[17px] sm:leading-9 lg:mt-8">

//                 Malaria is a preventable and curable disease, but delayed
//                 diagnosis and treatment can lead to serious complications.
//                 Learn about common symptoms, warning signs, prevention and
//                 the importance of timely malaria testing.

//               </p>

//               {/* CTA */}
//               <Link
//                 to="/resources/blogs/malaria-symptoms-causes-prevention-testing"
//                 className="mt-8 flex w-fit items-center gap-2 font-semibold text-[#29BDF4] transition-all hover:gap-3 sm:mt-10"
//               >
//                 Read Full Article

//                 <ArrowRight size={18} />
//               </Link>

//             </div>

//           </div>

//         </div>

//       </div>
//     </section>
//   );
// }


import { CalendarDays, ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

import featuredImage from "../assets/images/arun-kumar-srivastava.jpeg";

const originalArticleUrl =
  "https://www.forbesindia.com/article/brand-connect/visionaries-shaping-the-future-through-expertise-innovation-and-impact/2998608/1";

export default function FeaturedArticle() {
  return (
    <section className="bg-white py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E9A117]">
              Featured Story
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#17242B] sm:text-4xl">
              Leadership & Innovation
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-[#667085]">
            Discover the vision and leadership shaping the future of
            India's life-sciences industry.
          </p>
        </div>

        {/* Featured Article Card */}
        <article className="group grid overflow-hidden rounded-[24px] border border-[#E8EDF0] bg-white shadow-sm transition duration-300 hover:shadow-xl md:grid-cols-2">

          {/* Featured Image */}
          <div className="relative min-h-[280px] overflow-hidden bg-[#F3F6F8] sm:min-h-[380px] md:min-h-[460px]">
            <img
              src={featuredImage}
              alt="Arun Kumar Srivastava, Founder, Managing Director and CEO of GeneBio"
              className="absolute inset-0 h-full w-full object-fit object-center transition duration-700 group-hover:scale-105"
            />

            <div className="absolute left-5 top-5">
              <span className="rounded-full bg-white px-4 py-2 text-[11px] font-bold uppercase opacity-65 tracking-[0.12em] text-[#17242B] shadow-sm">
                Forbes India · Brand Connect
              </span>
            </div>
          </div>

          {/* Article Content */}
          <div className="flex flex-col justify-center p-6 sm:p-9 md:p-11 lg:p-14">

            <div className="flex items-center gap-2 text-sm font-medium text-[#8A929B]">
              <CalendarDays size={16} />
              <span>Featured Leadership Story</span>
            </div>

            <h3 className="mt-5 text-[27px] font-bold leading-[1.2] tracking-tight text-[#17242B] sm:text-3xl lg:text-[38px]">
              Arun Kumar Srivastava: Building India's Life-Sciences Future
              Through Innovation, Manufacturing & Global Expansion
            </h3>

            <div className="mt-5 h-1 w-16 rounded-full bg-[#E9A117]" />

            <p className="mt-6 text-[15px] leading-7 text-[#667085] sm:text-base">
              A feature on Arun Kumar Srivastava, Founder, Managing Director
              & CEO of GeneBio, and his vision for the future of India's
              life-sciences industry through expertise, innovation,
              manufacturing and global expansion.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">

              <a
                href={originalArticleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#E9A117] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#D89100]"
              >
                Read Full Article
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <a
                href={originalArticleUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open original Forbes India article"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#17242B] transition hover:text-[#E9A117]"
              >
                Forbes India
                <ExternalLink size={15} />
              </a>

            </div>

          </div>
        </article>
      </div>
    </section>
  );
}

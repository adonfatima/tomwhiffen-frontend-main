import { useEffect, useRef, useState } from "react";
import TestimonialCard from "./TestimonialCard"; // Import TestimonialCard
import AVATAR_SARAH from "@/assets/avatar-sarah.png";
import AVATAR_GEORGE from "@/assets/avatar-george.png";
import AVATAR_EMILY from "@/assets/Early.png";
import AVATAR_HANNAH from "@/assets/avatar-hannah.png";
// const AVATAR_SARAH = "/src/assets/avatar-sarah.png";
// const AVATAR_SARAH = "/src/assets/avatar-sarah.png";

export default function StoriesFromOurCommunity() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const cards = container.querySelectorAll(".testimonial-card");
    const totalCards = cards.length;
    let index = 0;

    const scroll = () => {
      if (!container) return;
      index = (index + 1) % totalCards;
      setActiveIndex(index);
      container.scrollTo({
        left: index * (cards[0] as HTMLElement).clientWidth + 24 * index,
        behavior: "smooth",
      });
    };

    const interval = setInterval(scroll, 3000); // Auto scroll every 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-[#FDFBF9]">
      <div className="max-w-[1440px]   mx-auto px-2   text-center overflow-hidden">
        <h2 className="text-4xl md:text-5xl font-lora font-light text-gray-900 mb-4">
          Stories from our community
        </h2>
        <p className="text-lg text-[#25252B] font-inter  max-w-3xl mx-auto mb-16">
          See how Narratus has helped people preserve their most precious
          memories.
        </p>

        {/* Scroll Container */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto scroll-smooth  justify-start py-6  hide-scrollbar" // Horizontal scrolling with padding
        >
          <div className="flex gap-6">
            <TestimonialCard
              quote={
                <>
                  Reading back my own story <br />
                  brought tears to my eyes. I <br />
                  realised how many moments I'd <br />
                  forgotten until Narratus asked me <br />
                  the right questions.
                </>
              }
              name="Sarah"
              role="Retired Nurse"
              avatarSrc={AVATAR_SARAH}
            />
            <TestimonialCard
              quote={
                <>
                  I never thought I'd get around to <br />
                  writing my life story, but Narratus <br />
                  made it easy. Answering the <br />
                  questions felt like chatting to a friend.
                </>
              }
              name="George H"
              role="Retired Teacher"
              avatarSrc={AVATAR_GEORGE}
            />
            <TestimonialCard
              quote={
                <>
                  Between work and children, I <br />
                  don't have time to sit and write. <br />
                  Narratus gave me a way that <br />
                  fitted into my day, and now I've <br />
                  got a whole story saved.
                </>
              }
              name="Emily"
              role="Housewife"
              avatarSrc={AVATAR_EMILY}
            />
            <TestimonialCard
              quote={
                <>
                  We used Narratus as a gift for my <br />
                  dad. He loved answering the <br />
                  questions, and the printed book is <br />
                  our favourite family keepsake.
                </>
              }
              name="Hannah"
              role="Graphic Designer"
              avatarSrc={AVATAR_HANNAH}
            />
            <TestimonialCard
              quote={
                <>
                  We used Narratus as a gift for my <br />
                  mom. she loved answering the <br />
                  questions, and the printed book is <br />
                  our favourite family keepsake.
                </>
              }
              name="Alisa"
              role="Housewife"
              avatarSrc={AVATAR_SARAH}
            />
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeIndex === i ? "bg-[#205E72]" : "bg-gray-300"
              }`}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
}

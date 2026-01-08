"use client"
import { useState } from "react";

const testimonials = [
  {
    id: 1,
    text: `We visit our friends at your building all the time and we mean to leave feedback for your people and we always forget so here it goes: your guards are awesome and friendly and so professional that we all wanted to say thanks and recognize them`,
    author: "Dahlia J.",
  },
  {
    id: 2,
    text: `Excellent service and very professional staff. We feel safe and well taken care of at all times.`,
    author: "Michael R.",
  },
  {
    id: 3,
    text: `Highly trained guards with a polite and welcoming attitude. Truly impressive service.`,
    author: "Sarah K.",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );

  const next = () =>
    setCurrent((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );

  return (
    <section className="bg-linear-to-b from-[#04142d] to-[#020d1f] py-32 relative">
      <div className="max-w-5xl mx-auto px-6 text-center text-white relative">

        
        <div className="absolute left-0 top-1/2 -translate-y-1/2 text-8xl opacity-20 select-none">
          “
        </div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 text-8xl opacity-20 select-none">
          ”
        </div>

       
        <p className="text-xl md:text-2xl leading-relaxed max-w-4xl mx-auto">
          {testimonials[current].text}
        </p>

       
        <p className="mt-8 font-semibold text-lg">
          {testimonials[current].author}
        </p>

        
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-4xl opacity-70 hover:opacity-100 transition"
        >
          ‹
        </button>

        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-4xl opacity-70 hover:opacity-100 transition"
        >
          ›
        </button>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, index) => (
            <span
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full cursor-pointer transition ${
                current === index ? "bg-orange-400" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

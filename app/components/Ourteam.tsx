import Image from "next/image";
import React from "react";

const Ourteam = () => {
  const team = [
    {
      id: 1,
      name: "Condominium Services",
      img: "/home/condominiumTeam.avif",
    },
    {
      id: 2,
      name: "Security Services",
      img: "/home/training.avif",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto py-10 px-6">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="font-bold text-4xl text-[#121E6A] mb-3">
          Join Our Team
        </h1>
        <div className="bg-[#121E6A] w-20 h-1 mx-auto mb-6"></div>

        <p className="text-lg text-gray-700 leading-relaxed">
          Join Toronto’s fast-growing and reputable security company and build a
          career that truly makes a difference. We offer exciting opportunities
          in a stable, diverse, and expanding industry.
        </p>
      </div>

      <div className="text-center mt-10">
        <h2 className="font-extrabold text-xl text-[#121E6A]">
          Explore Your Potential
        </h2>
        <p className="mt-2 font-semibold text-gray-600">
          Apply now for a position with opportunities for growth and promotion
          from within.
        </p>
      </div>

   
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
        {team.map((item) => (
          <div
            key={item.id}
            className="group relative overflow-hidden rounded-2xl shadow-lg"
          >

            <div className="relative h-80">
              <Image
                src={item.img}
                alt={item.name}
                fill
                className="object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-6">
              <h3 className="text-white text-2xl font-bold mb-3">
                {item.name}
              </h3>

              <button className="w-fit bg-[#121E6A] text-white px-5 py-2 rounded-md hover:bg-[#0e1855] transition">
                Apply Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Ourteam;

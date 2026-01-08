import Image from "next/image";
import Ourteam from "./components/Ourteam";
import Testimonials from "./components/Testimonials";

export default function Home() {
  const services = [
    {
      id: "1",
      name: "Security Services",
      desc: "Condor security guard services are adapted to meet the risks and challenges in the residential, commercial, retail, institutional, and industrial markets specific to the Greater Toronto Area.",
      img: "/home/security.jpg",
    },
    {
      id: "2",
      name: "Security System",
      desc: "Condor certified professionals can carry out a comprehensive assessment of security system infrastructure and make recommendations for upgrades, improvements, and new installations.",
      img: "/home/system.jpg",
    },
    {
      id: "3",
      name: "Condominium Services",
      desc: "Condor Condominium Concierge services provide residential condo communities a blend of security with class. They are the first people seen when entering a condominium and getting back home.",
      img: "/home/services.jpg",
    },
    {
      id: "4",
      name: "Security Training",
      desc: "Condor Security comprehensive training programs focusing on conflict resolution, and emergency response. Condor reputation in Toronto security industry is known for Training skilled security professionals.",
      img: "/home/training.jpg",
    },
    {
      id: "5",
      name: "Threat Risk Assessment",
      desc: "Condor Security Canada provides comprehensive threat and risk assessments to identify potential security risks and vulnerabilities. Using advanced techniques and technologies.",
      img: "/home/threat.jpg",
    },
    {
      id: "6",
      name: "Criminal Record Check",
      desc: "Condor Services for Police Authenticated Documents Such As Criminal Records And Background Check Based on The Canadian Police Information Centre (CPIC) database.",
      img: "/home/criminal.jpg",
    },
  ];

  const securityServices = [
    { id: 1, name: "OFFICE & COMMERCIAL", img: "/home/office.avif" },
    { id: 2, name: "CONDOMINIUM SECURITY", img: "/home/condominium.avif" },
    { id: 3, name: "HOME SECURITY", img: "/home/home.avif" },
    { id: 4, name: "PARKING ENFORCEMENT", img: "/home/parking.avif" },
    { id: 5, name: "SHOPPING MALL & RETAIL", img: "/home/mall.avif" },
    { id: 6, name: "K12 CAMPUS & SCHOOL", img: "/home/security.jpg" },
    { id: 7, name: "MOBILE SECURITY", img: "/home/mobile.webp" },
    { id: 8, name: "SECURITY TRAINING", img: "/home/securityTraining.webp" },
  ]
  return (
    <div className="text-black overflow-hidden">

      <section className="relative h-screen">
        <video
          src="/home/video.mp4"
          autoPlay
          loop
          muted
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70 flex items-center">
          <div className="max-w-7xl mx-auto px-6 text-white">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Professional <br /> Security Solutions
            </h1>
            <p className="text-lg md:text-xl max-w-xl mb-8">
              Trusted security services across the Greater Toronto Area
            </p>

            <div className="flex gap-4">
              <button className="bg-[#121E6A] px-6 py-3 rounded-md hover:bg-[#0e1855] transition">
                Get a Quote
              </button>
              <button className="border border-white px-6 py-3 rounded-md hover:bg-white hover:text-black transition">
                Our Services
              </button>
            </div>
          </div>
        </div>
      </section>


      <section className="bg-gray-50 py-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <h2 className="font-bold text-4xl text-[#121E6A] leading-snug">
            Security Service <br /> That Makes a Difference
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Welcome! We provide personalized security services, top-notch training
            programs, and career opportunities across the Greater Toronto Area.
            Our highly trained personnel deliver customized full-service security
            and concierge solutions.
          </p>
        </div>
      </section>


      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="space-y-24">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 !== 0 ? "md:flex-row-reverse md:grid-flow-dense" : ""
                }`}
            >

              <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={service.img || "/home/placeholder.png"}
                  alt={service.name}
                  fill
                  className="object-cover hover:scale-105 transition duration-500"
                />
              </div>


              <div>
                <h3 className="text-3xl font-bold text-[#121E6A] mb-5">
                  {service.name}
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  {service.desc}
                </p>
                <button className="bg-[#121E6A] text-white px-6 py-3 rounded-md hover:bg-[#0e1855] transition">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-[#121E6A] mb-4">
              Our Security Services
            </h2>
            <p className="text-lg text-gray-700">
              Condor Security provides integrated security solutions designed to
              bring safety and peace of mind to communities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {securityServices.map((service) => (
              <div
                key={service.id}
                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden"
              >
                <div className="relative h-48">
                  <Image
                    src={service.img}
                    alt={service.name}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
                <div className="p-5 text-center">
                  <h3 className="text-lg font-semibold text-[#121E6A]">
                    {service.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="">
        <Ourteam />
      </section>

      <section>
        <Testimonials />
      </section>
    </div>
  );

}

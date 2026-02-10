import React from 'react';
import img1 from "../assets/Illustration (1).png";
import img2 from "../assets/Illustration (2).png";
import img3 from "../assets/Illustration (4).png";

const cards = [
  {
    img: img1,
    title: " Instantly",
    description:
      "Streamline the product development flow with a content platform that’s aligned across specs and insights.",
  },
  {
    img: img2,
    title: "Scale Instantly",
    description:
      "Streamline the product development flow with a content platform that’s aligned across specs and insights.",
  },
  {
    img: img3,
    title: "Tailored Flows",
    description:
      "Streamline the product development flow with a content platform that’s aligned across specs and insights.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen text-white mt-32 text-center">
      {/* Heading */}
      <h5 className="text-white/50">Tailored Workflows</h5>
      <h1 className="text-3xl md:text-4xl font-semibold mt-3.5 mb-3.5 text-white/80">
        Map your product journey
      </h1>
      <p className="text-white/40 mb-12">
        Simple and elegant interface to start collaborating with your team in minutes. It seamlessly
        <br />
        integrates with your code and your favorite programming languages.
      </p>

      {/* Cards */}
      <div className="md:flex justify-center items-start w-[90%] mx-auto gap-8">
        {cards.map((card, index) => (
          <div key={index} className="flex flex-col items-center text-center max-w-sm hover:border border-white/30 rounded-3xl duration-100 p-12">
            <img src={card.img} alt={card.title} className="w-48 h-48 object-contain" />
            <h3 className="mt-4 font-semibold text-white">{card.title}</h3>
            <p className="text-white/40 mt-2">{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;

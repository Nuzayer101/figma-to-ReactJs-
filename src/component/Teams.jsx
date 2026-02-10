import React from "react";
import bannerImage from "../assets/Illustration (5).png";
import img1 from "../assets/Icon (1).png";
import img2 from "../assets/Icon (2).png";
import img3 from "../assets/Icon (3).png";
import img4 from "../assets/Icon (4).png";
import img5 from "../assets/Icon (5).png";
import img6 from "../assets/2.png";

const Teams = () => {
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
     {
       img: img4,
       title: " Instantly",
       description:
         "Streamline the product development flow with a content platform that’s aligned across specs and insights.",
     },
     {
       img: img5,
       title: "Scale Instantly",
       description:
         "Streamline the product development flow with a content platform that’s aligned across specs and insights.",
     },
     {
       img: img6,
       title: "Tailored Flows",
       description:
         "Streamline the product development flow with a content platform that’s aligned across specs and insights.",
     },
   ];
  return (
    <div className="min-h-screen text-white mt-32 text-center">
      {/* Heading */}
      <h5 className="text-white/50">Advanced Controls</h5>
      <h1 className="text-3xl md:text-4xl font-semibold mt-3.5 mb-3.5 text-white/80">
        Built for modern product teams
      </h1>
      <p className="text-white/40 mb-12">
        Open AI reads and understands your files, and with nothing more than a
        single line of <br /> feedback, so you can go further than the speed of
        thought.
      </p>

      {/* img */}

      <div className="w-full flex justify-center items-center">
        <img src={bannerImage} alt="" />
      </div>

  
       <div className="md:grid grid-cols-3 justify-center items-start w-[90%] mx-auto gap-8">
        {cards.map((card, index) => (
          <div key={index} className="flex flex-col items-center text-center max-w-sm hover:border border-white/30 rounded-3xl duration-100 p-12">
            <img src={card.img} alt="" />
          <h3 className="mt-4 font-semibold text-white">{card.title}</h3>
            <p className="text-white/40 mt-2">{card.description}</p>
          </div>
        ))}
      </div> 
    </div>
  );
};

export default Teams;

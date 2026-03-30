import React from "react";
import Marquee from "react-fast-marquee";

const LatestNews = () => {
  return (
    <div className="flex justify-center gap-5 bg-base-200 p-3 items-center">
      <p className="bg-secondary text-white px-3 py-2 rounded-sm ">Latest</p>
      <Marquee className="flex gap-10" pauseOnHover speed={100}>
        <p className="font-bold">
          Match Highlights: Germany vs Spain — as it happened ! Match
          Highlights: Germany vs Spain as...
        </p>
        <p className="font-bold">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam
          deleniti odit recusandae dolore? Tempora, facilis?
        </p>
        <p className="font-bold">
          Match Highlights: Germany vs Spain — as it happened ! Match
          Highlights: Germany vs Spain as...
        </p>
      </Marquee>
    </div>
  );
};

export default LatestNews;

import React from "react";
import { PiFacebookLogoBold } from "react-icons/pi";
import { FaTwitter } from "react-icons/fa";
import { BsInstagram } from "react-icons/bs";

const FindUs = () => {
  return (
    <div>
      <h2 className="font-bold mb-5">Find Us on</h2>
      <div className="join join-vertical w-full">
        <button className="btn bg-base-100 justify-start join-item">
          <PiFacebookLogoBold size={25} />
          Facebook
        </button>
        <button className="btn bg-base-100 justify-start join-item">
          <FaTwitter size={25} />
          Twitter
        </button>
        <button className="btn bg-base-100 justify-start join-item">
          <BsInstagram size={25} />
          Instragram
        </button>
      </div>
    </div>
  );
};

export default FindUs;

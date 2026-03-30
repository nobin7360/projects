import React from "react";
import { MdOutlineArrowBack } from "react-icons/md";
import { useNavigate } from "react-router";

const NewsDetailsCard = ({ news }) => {
  const navigate = useNavigate();
  // console.log(news);
  return (
    <div className="border border-gray-200 p-5 rounded-md space-y-6">
      <img
        className="w-full h-[380px] rounded-xl"
        src={news.image_url}
        alt=""
      />
      <h2 className="text-2xl">{news.title}</h2>
      <p className="text-justify text-gray-400">{news.details}</p>
      <button onClick={() => navigate(-1)} className="btn btn-secondary">
        <MdOutlineArrowBack className="text-xl" />
        All news in this category
      </button>
    </div>
  );
};

export default NewsDetailsCard;

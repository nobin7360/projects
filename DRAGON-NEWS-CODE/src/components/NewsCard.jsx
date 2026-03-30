import React from "react";
import { FaStar, FaRegEye } from "react-icons/fa";
import { FiShare2, FiBookmark } from "react-icons/fi";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const {
    id,
    title,
    rating,
    total_view,
    author,
    thumbnail_url,
    details,
    tags,
  } = news;

  const formattedDate = author?.published_date
    ? new Date(author.published_date).toISOString().split("T")[0]
    : "Unknown Date";

  return (
    <div className="max-w-md mx-auto bg-white rounded-md shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center justify-between p-4 bg-base-200">
        <div className="flex items-center gap-3">
          <img
            src={author?.img}
            alt={author?.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-gray-800">{author?.name}</h3>
            <p className="text-sm text-gray-500">{formattedDate}</p>
          </div>
        </div>

        <div className="flex gap-3 text-gray-500 text-xl">
          <FiBookmark className="hover:text-orange-500 cursor-pointer" />
          <FiShare2 className="hover:text-orange-500 cursor-pointer" />
        </div>
      </div>

      <h2 className="text-lg font-semibold text-gray-900 px-4">{title}</h2>
      <div className="mt-3">
        <img
          src={thumbnail_url}
          alt="news"
          className="w-full h-56 object-cover"
        />
      </div>

      <div className="p-4">
        {tags && (
          <p className="text-sm text-gray-600 mb-2">
            <span className="text-gray-500">Tags:</span>{" "}
            {tags.map((tag, i) => (
              <span key={i} className="text-orange-600">
                {tag}
                {i < tags.length - 1 ? ", " : ""}
              </span>
            ))}
          </p>
        )}

        {/* Description */}
        <p className="text-gray-700 text-sm line-clamp-3">{details}</p>

        {/* Read More */}
        <Link
          to={`/news-details/${id}`}
          className="text-orange-500 font-medium cursor-pointer mt-1 hover:underline"
        >
          Read More
        </Link>

        {/* Rating and Views */}
        <div className="flex items-center justify-between mt-3 border-t pt-3 text-gray-600">
          <div className="flex items-center gap-1 text-orange-500">
            {Array.from({ length: rating?.number || 0 }).map((_, i) => (
              <FaStar key={i} />
            ))}
            <span className="ml-1 text-gray-700 font-medium">
              {rating?.number?.toFixed(1)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <FaRegEye />
            <span>{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;

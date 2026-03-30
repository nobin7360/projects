import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import NewsCard from "../components/NewsCard";

const CategoryNews = () => {
  const { id } = useParams();
  const news = useLoaderData();
  const [newsdata, setNewsData] = useState([]);

  useEffect(() => {
    if (id == "0") {
      setNewsData(news);
      return;
    } else if (id == "1") {
      const filterData = news.filter(
        (data) => data.others.is_today_pick == true
      );
      setNewsData(filterData);
      return;
    } else {
      const filterData = news.filter((data) => data.category_id == id);
      setNewsData(filterData);
    }
  }, [news, id]);
  return (
    <div>
      <h2 className="font-bold">
        Total <span className="text-secondary">{newsdata.length}</span> news
        found
      </h2>

      <div className="grid grid-cols-1 gap-5 mt-5">
        {newsdata.map((news) => (
          <NewsCard key={news.id} news={news}></NewsCard>
        ))}
      </div>
    </div>
  );
};

export default CategoryNews;

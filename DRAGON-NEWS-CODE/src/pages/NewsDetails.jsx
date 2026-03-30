import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import LeftAside from "../components/homeLayout/LeftAside";
import NewsDetailsCard from "./NewsDetailsCard";
import { useLoaderData, useParams } from "react-router";

const NewsDetails = () => {
  const [news, setNews] = useState("");
  const data = useLoaderData();
  const { id } = useParams();
  useEffect(() => {
    const newsData = data.find((singleNews) => singleNews.id == id);
    setNews(newsData);
  }, [data, news]);

  return (
    <div>
      <header className="py-3">
        <Header></Header>
      </header>
      <main className="w-11/12 mx-auto grid grid-cols-12 gap-5 py-10">
        <section className="col-span-9">
          <h2 className="font-bold mb-5">News Details</h2>
          <NewsDetailsCard news={news}></NewsDetailsCard>
        </section>
        <aside className="col-span-3">
          <LeftAside></LeftAside>
        </aside>
      </main>
    </div>
  );
};

export default NewsDetails;

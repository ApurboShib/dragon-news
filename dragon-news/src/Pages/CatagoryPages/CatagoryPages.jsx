import React, { useEffect, useMemo, useState } from "react";
import { useLoaderData, useParams } from "react-router-dom";
import NewsCard from "../../components/NewsCard/NewsCard";

const CatagoryPages = () => {
  const { id } = useParams();
  const newsData = useLoaderData();
  const catId = useMemo(() => Number(id), [id]);
  const [catagoryNews, setCatagoryNews] = useState([]);
  //console.log(obj);
  //console.log(id, newsData);
  useEffect(() => {
    if (!Array.isArray(newsData)) return;
    // 0 => All news
    if (catId === 0) {
      setCatagoryNews(newsData);
    }
    // 1 => Today's pick (breaking)
    else if (catId === 1) {
      const filterNews = newsData.filter((news) => news?.others?.is_today_pick);
      setCatagoryNews(filterNews);
    }
    // Category-wise filter
    else {
      const filterNews = newsData.filter(
        (news) => Number(news.category_id) === catId
      );
      setCatagoryNews(filterNews);
    }
  }, [newsData, catId]);

  return (
    <div>
      <h3 className="font-bold mb-3">
        {" "}
        Total <span className="text-secondary">{catagoryNews.length} </span>
        News Found
      </h3>
      {/* key forces subtree remount on category change to avoid any stale local state */}
      <div key={catId} className="x">
        {catagoryNews.map((news) => (
          <NewsCard key={`${catId}-${news.id}`} news={news}></NewsCard>
        ))}
      </div>
    </div>
  );
};

export default CatagoryPages;

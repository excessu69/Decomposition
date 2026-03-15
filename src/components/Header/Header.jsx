/** Компонент отображает верхнюю часть страницы. */

import NewsTabs from "./NewsTabs";
import NewsList from "./NewsList";
import Rates from "./Rates";
import PromoCard from "./PromoCard";
import NewsItem from "./NewsItem";

export default function Header() {
  const news = [
    { icon: "🌐", text: "Новость 1", href: "#0" },
    { icon: "📰", text: "Новость 2", href: "#0" },
    { icon: "📍", text: "Новость 3", href: "#0" },
  ];

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        gap: "40px",
        marginBottom: "30px",
      }}
    >
      <div style={{ flex: 1 }}>
        <NewsTabs />
        <NewsList items={news} />
        <Rates />
        <NewsItem />
      </div>

      <PromoCard />
    </header>
  );
}

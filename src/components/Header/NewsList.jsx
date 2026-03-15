/** Компонент отображает список новостей. */

import NewsItem from "./NewsItem";

export default function NewsList({ items }) {
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {items.map((item, index) => (
        <NewsItem
          key={index}
          icon={item.icon}
          text={item.text}
          href={item.href}
        />
      ))}
    </ul>
  );
}

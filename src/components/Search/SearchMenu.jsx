/** Компонент отображает меню поиска. */

export default function SearchMenu() {
  const items = ["Видео", "Картинки", "Новости", "Карты", "Маркет", "ещё"];

  return (
    <nav style={{ marginBottom: "10px" }}>
      {items.map((item) => (
        <a
          key={item}
          href="#0"
          style={{ marginRight: "15px", textDecoration: "none" }}
        >
          {item}
        </a>
      ))}
    </nav>
  );
}

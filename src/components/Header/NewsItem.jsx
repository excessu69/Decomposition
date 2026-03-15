/** Компонент отображает одну новость. */

export default function NewsItem({ icon, text, href }) {
  return (
    <li style={{ marginBottom: "10px" }}>
      <span style={{ marginRight: "8px" }}>{icon}</span>
      <a href={href} style={{ textDecoration: "none", color: "#000" }}>
        {text}
      </a>
    </li>
  );
}

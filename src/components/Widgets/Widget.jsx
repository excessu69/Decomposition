/** Компонент отображает универсальный контейнер виджета. */

export default function Widget({ title, children }) {
  return (
    <article>
      <h3 style={{ marginTop: 0 }}>{title}</h3>
      {children}
    </article>
  );
}

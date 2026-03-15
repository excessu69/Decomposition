/** Компонент отображает вкладки новостного блока. */

export default function NewsTabs() {
  return (
    <div style={{ marginBottom: "15px" }}>
      <a href="#0" style={{ marginRight: "15px", fontWeight: "bold" }}>
        Сейчас в СМИ
      </a>
      <a href="#0" style={{ marginRight: "15px" }}>
        в Германии
      </a>
      <a href="#0">Рекомендуем</a>
    </div>
  );
}

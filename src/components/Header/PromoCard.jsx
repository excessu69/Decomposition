/** Компонент отображает промо-блок. */

export default function PromoCard() {
  return (
    <aside style={{ width: "220px" }}>
      <div
        style={{
          width: "100%",
          height: "120px",
          backgroundColor: "#d9d9d9",
          marginBottom: "10px",
        }}
      />
      <a
        href="#0"
        style={{
          display: "block",
          marginBottom: "10px",
          textDecoration: "none",
          fontWeight: "bold",
        }}
      >
        Промо
      </a>
      <p style={{ margin: 0 }}>Описание...</p>
    </aside>
  );
}

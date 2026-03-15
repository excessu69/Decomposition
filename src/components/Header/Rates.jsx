/** Компонент отображает блок курсов. */

export default function Rates() {
  const items = [
    { title: "USD", value: "33", diff: "+0" },
    { title: "EUR", value: "44", diff: "+0" },
    { title: "НЕФТЬ", value: "1КК", diff: "+0" },
  ];

  return (
    <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
      {items.map((item, index) => (
        <div key={index}>
          <strong>{item.title}</strong> {item.value}{" "}
          <span style={{ color: "gray" }}>{item.diff}</span>
        </div>
      ))}
    </div>
  );
}

/** Компонент отображает форму поиска. */

export default function SearchForm() {
  return (
    <form style={{ display: "flex", marginBottom: "10px" }}>
      <input
        type="text"
        style={{
          flex: 1,
          padding: "8px",
          border: "1px solid #999",
        }}
      />
      <button
        type="button"
        style={{
          padding: "8px 16px",
          border: "1px solid #999",
          backgroundColor: "#f5d24b",
          cursor: "pointer",
        }}
      >
        Найти
      </button>
    </form>
  );
}

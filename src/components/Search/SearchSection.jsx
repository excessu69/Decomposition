/** Компонент отображает секцию поиска. */

import Logo from "./Logo";
import SearchMenu from "./SearchMenu";
import SearchForm from "./SearchForm";
import SearchHint from "./SearchHint";

export default function SearchSection() {
  return (
    <section style={{ marginBottom: "30px" }}>
      <SearchMenu />
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <Logo />
        <div style={{ flex: 1 }}>
          <SearchForm />
          <SearchHint />
        </div>
      </div>
    </section>
  );
}

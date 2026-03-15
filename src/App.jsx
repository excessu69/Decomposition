/** Компонент собирает страницу из основных секций. */

import Header from "./components/Header/Header";
import SearchSection from "./components/Search/SearchSection";
import Banner from "./components/Banner/Banner";
import ContentSection from "./components/Widgets/ContentSection";

export default function App() {
  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      <Header />
      <SearchSection />
      <Banner />
      <ContentSection />
    </div>
  );
}

/** Компонент отображает секцию информационных виджетов. */

import WeatherWidget from "./WeatherWidget";
import VisitedWidget from "./VisitedWidget";
import MapWidget from "./MapWidget";
import TvWidget from "./TvWidget";

export default function ContentSection() {
  return (
    <section
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "30px",
      }}
    >
      <WeatherWidget />
      <VisitedWidget />
      <MapWidget />
      <TvWidget />
    </section>
  );
}

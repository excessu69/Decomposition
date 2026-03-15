/** Компонент отображает виджет телепрограммы. */

import Widget from "./Widget";

export default function TvWidget() {
  return (
    <Widget title="Телепрограмма">
      <ul style={{ margin: 0, paddingLeft: "20px" }}>
        <li>Передача 1</li>
        <li>Передача 2</li>
      </ul>
    </Widget>
  );
}

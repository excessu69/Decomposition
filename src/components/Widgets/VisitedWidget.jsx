/** Компонент отображает виджет посещаемых ссылок. */

import Widget from "./Widget";

export default function VisitedWidget() {
  return (
    <Widget title="Посещаемое">
      <ul style={{ margin: 0, paddingLeft: "20px" }}>
        <li>Ссылка 1</li>
        <li>Ссылка 2</li>
      </ul>
    </Widget>
  );
}

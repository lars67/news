import React from "react";
import ReactDOM from "react-dom";

import Tester from "./components/tester";
import * as serviceWorker from "./serviceWorker";
import IsAllowed from "./services/iex/IsAllowed";
const widgetId = 'widget-news';

const options = {
  symbol: "AAPL",
  view: "panel",
  title: "News",
  showNews: 1,
  showImg: true,
  showTooltip: true,
  id: widgetId,
  css: {
    panel: {
      wrapper: "",
      title: "color:red;font-weight:bold",
      row: "",
      leftColumn: "",
      imageWrapper: "",
      image: "",
      rightColumn: "",
      itemWrapper: "",
      itemTitle: "color:red",
      itemLink: "",
      infoRow: "",
      infoRowSymbol: "",
      infoRowDate: "",
      authorRow: "",
      descriptionRow: ""
    },
    grid: {
      wrapper: "",
      title: "color:red;font-weight:bold",
      row: "",
      imageWrapper: "",
      image: "",
      itemTitle: "color:red",
      itemLink: "",
      infoRowDate: ""
    }
  }
};
if (!process.env.NODE_ENV || process.env.NODE_ENV === "development") {
  ReactDOM.render(
    <IsAllowed>
      <Tester options={options} />
    </IsAllowed>,
    document.getElementById(widgetId)
  );
} else {
  ReactDOM.render(
    <IsAllowed>
      <Tester options={options} />
    </IsAllowed>,
    document.getElementById(widgetId)
  );
}


serviceWorker.unregister();

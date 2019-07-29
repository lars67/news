import React from "react";
import ReactDOM from "react-dom";
import App from "./App";

import * as serviceWorker from "./serviceWorker";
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
    <App options={options} />,
    document.getElementById(widgetId)
  );
} else {
  // production code

  window.scNews = function(elm, options) {
    ReactDOM.render(
      <App options={options} />,
      elm || document.getElementById(widgetId)
    );
  };
}


serviceWorker.unregister();

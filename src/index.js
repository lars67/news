import React from "react";
import ReactDOM from "react-dom";
import App from "./App";

import * as serviceWorker from "./serviceWorker";
const widgetId = 'widget-news';

const options = {
  symbol: "MSFT",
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
  // Render MSFT widget
  ReactDOM.render(
    <App options={options} />,
    document.getElementById(widgetId)
  );

  // Render AAPL widget
  const widgetIdAAPL = 'widget-news-aapl';
  const optionsAAPL = {
    ...options, // Start with base options
    symbol: "AAPL",
    title: "Apple News",
    id: widgetIdAAPL,
    // Optionally override specific CSS for the second widget if needed
    // css: { ... }
  };
  ReactDOM.render(
    <App options={optionsAAPL} />,
    document.getElementById(widgetIdAAPL)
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

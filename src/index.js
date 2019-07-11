import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
//import Tester from "./components/tester";
import * as serviceWorker from "./serviceWorker";
const Tester = () => null;
const options = {
  symbol: "AAPL",
  view: "panel",
  title: "News",
  showNews: 1,
  showImg: true,
  showTooltip: true,
  id: "xabnews",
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
  if (process.env.REACT_APP_TESTER) {
    ReactDOM.render(
      <Tester options={options} />,
      document.getElementById("xabnews")
    );
  } else {
    ReactDOM.render(
      <App options={options} />,
      document.getElementById("xabnews")
    );
  }
} else {
  // production code
  if (process.env.REACT_APP_TESTER) {
    ReactDOM.render(
      <Tester options={options} />,
      document.getElementById("xabnews")
    );
  } else {
    window.xabNews = function(elm, options) {
      ReactDOM.render(
        <App options={options} />,
        elm || document.getElementById("xabnews")
      );
    };
  }
}

//ReactDOM.render(<App />, document.getElementById('xabchart'));

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();

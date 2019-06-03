import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import Tester from "./components/tester";
import * as serviceWorker from "./serviceWorker";
const options = {
  view: "panel",
  title: "News",
  showNews: 1,

  css: {
    panel: {
      wrapper: "",
      title: "color:red;font-weight:bold",
      row: "background-color:#afa;",
      leftColumn: "",
      imageWrapper: "border:3px solid green",
      image: "border:1px #F08 solid",
      rightColumn: "border:1px red solid",
      itemWrapper: "backround-color:#FFA",
      itemTitle: "color:red",
      itemLink: "color:#ffa",
      infoRow: "",
      infoRowSymbol: "",
      infoRowDate: "",
      descriptionRow: "color:red"
    },
    grid: { wrapper: "" }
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
    window.xabNews = function(elm, options) {
      ReactDOM.render(
        <Tester options={options} />,
        elm || document.getElementById("xabnews")
      );
    };
  } else {
    ReactDOM.render(
      <Tester options={options} />,
      document.getElementById("xabnews")
    );
  }
}

//ReactDOM.render(<App />, document.getElementById('xabchart'));

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();

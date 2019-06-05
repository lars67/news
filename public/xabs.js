function createXabComponent(comp, id, options) {
  var head = document.getElementsByTagName("head")[0];
  var style = document.createElement("link");
  style.href = "https://top.softcapital.com/xabs/" + comp + "/bundle.css";
  style.type = "text/css";
  style.rel = "stylesheet";
  head.append(style);

  var fileref = document.createElement("script");
  fileref.setAttribute("type", "text/javascript");
  fileref.setAttribute(
    "src",
    "https://top.softcapital.com/xabs/" + comp + "/bundle.js"
  );
  fileref.onload = function() {
    window["xab" + comp](document.getElementById(id), options);
  };
  document.body.appendChild(fileref);
}

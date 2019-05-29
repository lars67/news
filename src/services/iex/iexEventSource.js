import { getIEXUrl } from "./utils";

export default class iexEventSource {
  constructor(endPoint, query, onData, onOpen) {
    this.stopped = true;
    this.url = getIEXUrl(endPoint, query);
    this.onData = onData;
    this.onOpen = onOpen;
    this.start();
  }

  start() {
    this.source = new EventSource(this.url);
    this.stopped = false;
    this.source.onopen = function(event) {
      console.log("open", this.url);
      this.onOpen && this.onOpen();
    }.bind(this);
    this.source.onmessage = function(event) {
      const data = JSON.parse(event.data);
      this.onData && this.onData(data);
    }.bind(this);
    this.source.onerror = function(event) {
      console.log("sse onerror", this.url);
    }.bind(this);
  }

  stop() {
    if (!this.stopped) {
      this.source.close();
      this.stopped = true;
    }
  }
}

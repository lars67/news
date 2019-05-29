import config from "../../config";

export const getIEXUrl = (endPoint, query) =>
  `${config.iex.proxyUrl}/${endPoint}?${query}`;

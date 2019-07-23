export const getParameterByName = (name, url) => {
  if (!url) url = window.location.href;
  name = name.replace(/[[]]/g, "\\$&");
  var regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)"),
    results = regex.exec(url);
  if (!results) return null;
  if (!results[2]) return "";
  return decodeURIComponent(results[2].replace(/\+/g, " "));
};

export const toQueryString = query =>
  Object.entries(query)
    .map(([key, val]) => `${key}=${encodeURI(val)}`)
    .join("&");

export const getQuerySearch = () => {
  const url = window.location.search.slice(1);
  return url.length >0 && url.length<12 && url.indexOf('=')<0 ? url : '';
}

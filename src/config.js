const iex = {
  proxyUrl: process.env.REACT_APP_PROXY_URL || "https://top.softcapital.com:5065", // Use env variable or fallback
  widgetUrl: `${process.env.REACT_APP_SITE_URL}/widget`
};

export default {
  iex
};

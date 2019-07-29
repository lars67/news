import config from '../../config';
export const images = {
  "Commercial Services": 36,
  Communications: 40,
  "Consumer Services": 44,
  "Consumer cyclicals": 11,
  "Consumer defensive": 12,
  "Consumer durables": 18,
  "Consumer non durables": 47,
  "Distribution Services": 24,
  "Electronic Technology": 23,
  "Energy Minerals": 39,
  Finance: 66,
  "Health Services": 45,
  "Health Technology": 63,
  // "Miscellanous": 0,
  "Non-Energy Minerals": 40,
  "Process Industries": 82,
  "Producer Manufacturing": 37,
  "Retail Trade": 69,
  "Technology Services": 39,
  Transportation: 90,
  Utilities: 38
};
const commonKey = "Finance";

export default function getDefImage({ sector }) {
  const key = images[sector] ? sector : commonKey;
  let index = Math.round(Math.random() * (images[key] - 0.5));

  return `${config.widgetUrl}/images/sectors/${key}/${index}.jpg`;
}

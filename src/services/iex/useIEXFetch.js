import { useState, useEffect } from "react";
import { getIEXUrl } from "./utils";
import { toQueryString } from "../../utils";
import _ from "lodash";

const useIEXFetch = (
  endPoint,
  startQuery,
  targetMap,
  startData,
  beforeRequest
) => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(startData);
  const [query, setQuery] = useState(startQuery);

  useEffect(() => {
    setLoading(true);
    setData([]);
    const request = async () => {
      try {
        const response = await fetch(
          getIEXUrl(endPoint, toQueryString(query))
        ).finally(() => {
          setLoading(false);
        });
        const data = await response.json();
        setData(Array.isArray(data) && targetMap ? data.map(targetMap) : data);
      } catch (err) {
        console.log("Error", err);
        setData([]);
      }
    };
    if (beforeRequest && !beforeRequest(query)) {
      return;
    }
    request();
  }, [query]);

  return {
    data,
    loading,
    setQuery: newQuery => {
      !_.isEqual(query, newQuery) && setQuery(newQuery);
    }
  };
};
export default useIEXFetch;

import { useState, useEffect, useRef } from "react";
import iexEventSource from "./iexEventSource";
import { toQueryString } from "../../utils";
import _ from "lodash";

const isEqualSymbols = (s1, s2) => _.isEqual(s1, s2);

const useIEXEventSource = (endPoint, startSymbol, targetMap, startData) => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(startData);
  const [symbol, setSymbol] = useState(startSymbol);
  const eventSource = useRef();
  const prevData = useRef([]);
  const stop = () => {
    eventSource && eventSource.current && eventSource.current.stop();
  };

  const timer = useRef(null);

  useEffect(() => {
    setLoading(true);
    setData([]);

    stop();
    prevData.current = [];
    if (!symbol) {
      return;
    }
    const query =
      typeof symbol === "string" ? `symbol=${symbol}` : toQueryString(symbol);

    eventSource.current = new iexEventSource(
      endPoint,
      query,
      changes => {
        if (changes && changes.length) {
          const newData = changes.map(targetMap);
          console.log("changes.length", changes.length, newData.length);
          prevData.current = [
            ...prevData.current,
            ...newData.filter(n =>
              prevData.current && prevData.current.length
                ? n.date > prevData.current[prevData.current.length - 1].date
                : true
            )
          ];
          //  prevData.current[0].extendedPrice =
          //  prevData.current[0].extendedPrice - 0.1+Math.random()*0.2;
          setData([...prevData.current]);
        }
      },
      () => setLoading(false)
    );
    return () => {
      stop();
    };
  }, [symbol]);

  return {
    data,
    loading,
    setSymbol: newSymbol => {
      newSymbol && !isEqualSymbols(symbol, newSymbol) && setSymbol(newSymbol);
    },
    currentSymbol: symbol,
    stop
  };
};
export default useIEXEventSource;

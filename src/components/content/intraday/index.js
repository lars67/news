import React, { useEffect } from "react";

import useIEXEventSource from "../../../services/iex/useIEXEventSource";
import styled from "styled-components";
import moment from "moment";
import Chart from "../../chart";
import loadingImg from "../../../assets/loading.gif";

const Loading = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
`;
const Wrapper = styled.div`
  display: flex;
  width: 100%;
  padding: 0px;
  min-height: 600px
  background-color: rgba(255, 255, 255, 1);
  position:relative;
  align-items: flex-start;
  justify-content: flex-start;
`;

const Intraday = ({ symbol }) => {
  //const [state, setState] = useContext(AppContext);
  //const {intraday} = state;

  const { data, setSymbol, loading, stop } = useIEXEventSource(
    "intraday",
    symbol,
    item => ({
      date: moment(`${item.date} ${item.minute}`, "YYYY-MM-DD HH:mm").toDate(),
      open: item.marketOpen,
      high: item.marketHigh,
      low: item.marketLow,
      close: item.marketClose,
      volume: item.marketVolume
    }),
    []
  );

  useEffect(() => {
    setSymbol(symbol);
  }, [symbol, setSymbol]);

  return (
    <Wrapper>
      {symbol && data.length && (
        <Chart type="hybrid" data={data} symbol={symbol} />
      )}
      {loading && (
        <Loading>
          <img src={loadingImg} alt={"Loading"} />
        </Loading>
      )}
    </Wrapper>
  );
};

export default Intraday;

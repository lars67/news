import React, { useEffect } from "react";

import useIEXFetch from "../../../services/iex/useIEXFetch";
import styled from "styled-components";
import moment from "moment";
import Chart from "../../chart";
import loadingImg from "../../../assets/loading.gif";

const Loading = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 5;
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

const History = ({ symbol, range }) => {
  const { data, setQuery, loading } = useIEXFetch(
    "historical",
    { symbol, range },
    item => ({
      date: moment(item.date, "YYYY-MM-DD").toDate(),
      open: item.open,
      high: item.high,
      low: item.low,
      close: item.close,
      volume: item.volume
    }),
    []
  );
  console.log(symbol, loading, data);

  useEffect(() => {
    setQuery({ symbol, range });
  }, [symbol, range, setQuery]);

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

export default History;

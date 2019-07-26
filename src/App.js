import React, { useState, useEffect } from "react";
import { getQuerySearch } from "./utils";
import Content from "./components/news";
import _ from "lodash";
import styled from "styled-components";
import useIEXFetch from "./services/iex/useIEXFetch";
import IsAllowed from "./services/iex/IsAllowed";

import loadingImg from "./assets/loading.gif";

const Loading = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 5;
`;

function App({ options, ...other }) {
  const [symbol] = useState(
    (getQuerySearch() || _.get(options, ["symbol"], "INTC")).toUpperCase()
  );

  const { data: company, setQuery, loading } = useIEXFetch(
    "company",
    { symbol },
    null,
    []
  );

  useEffect(() => {
    symbol && setQuery({ symbol });
  }, [symbol, setQuery]);
  return loading ? (
    <Loading>
      <img src={loadingImg} alt={"Loading"} />
    </Loading>
  ) : (
    <Content symbol={symbol} company={company} options={options} {...other} />
  );
}

const AllowedApp = props => (
  <IsAllowed>
    <App {...props} />
  </IsAllowed>
);

export default AllowedApp;

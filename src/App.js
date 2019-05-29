import React, {useState, useEffect} from 'react';
import {getParameterByName} from './utils';
import Content from "./components/news";
import _  from 'lodash';
import useIEXFetch from './services/iex/useIEXFetch'

function App({options}) {
  const  [symbol, setSymbol ] = useState((getParameterByName('symbol') || _.get(options, ['symbol'], 'INTC')) .toUpperCase());
  const { data:company, setQuery, loading} = useIEXFetch(
      "company",
      { symbol },
      null,
      []
  );

  useEffect(() => {
    symbol && setQuery({ symbol });
  },[symbol, setQuery])
  return (
      !loading && <Content symbol={symbol} company={company}/>

  );
}

export default App;

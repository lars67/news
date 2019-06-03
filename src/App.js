import React, {useState, useEffect} from 'react';
import {getParameterByName} from './utils';
import Content from "./components/news";
import _  from 'lodash';
import useIEXFetch from './services/iex/useIEXFetch'
import './assets/bootstrap.css';
import './assets/bootstrap-grid.css';
function App({options, ...other}) {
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
      !loading && <Content symbol={symbol} company={company} options={options} {...other}/>

  );
}

export default App;

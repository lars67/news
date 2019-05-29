import React, {useState} from 'react';
import {getParameterByName} from './utils';
import Content from "./components/content";

function App() {
  const  [symbol, setSymbol ] = useState((getParameterByName('symbol') || 'INTC') .toUpperCase());
  return (
   <Content symbol={symbol}/>

  );
}

export default App;

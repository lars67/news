import React, {useState} from 'react';
import {getParameterByName} from '../..//utils';
import ReactDOM from 'react-dom';
import './test.css'
function News() {
    const  [symbol, setSymbol ] = useState((getParameterByName('symbol') || 'INTC') .toUpperCase());
    return (
        <div className="test">Hiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii{symbol}</div>
    );
}

const Test = ()=> {

    ReactDOM.render(<News/>, document.getElementById('news'));
}

export default Test;

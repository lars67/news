import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import * as serviceWorker from './serviceWorker';
const options={
    title:'News',
   
    css: {
        title: 'color:red;font-weight:bold'
    }
}
if (!process.env.NODE_ENV || process.env.NODE_ENV === 'development') {
    ReactDOM.render(<App options={options} />, document.getElementById('xabnews'));
} else {
    // production code
    window.xabNews = function(elm, options) {
        ReactDOM.render(<App options={options} />, elm  || document.getElementById('xabnews') );
    }
}


//ReactDOM.render(<App />, document.getElementById('xabchart'));

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();

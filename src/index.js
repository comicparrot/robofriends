import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './Card.css';
import 'tachyons';
import App from './Containers/App'
import reportWebVitals from './reportWebVitals';



const root = ReactDOM.createRoot(document.getElementById('root'));

const getRandomHexColor = () => {
  return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
};

const fillArray = (len,min,max) => {
    return Array.from({length:len}, () => Math.floor(Math.random() * (max - min +1)) + min ).join('')
}

root.render(
  <React.StrictMode>
    <App randomColor = {getRandomHexColor()} fillArray={fillArray(4,1,5)}  />
  </React.StrictMode>
);

// If you want to start measuri+ng performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

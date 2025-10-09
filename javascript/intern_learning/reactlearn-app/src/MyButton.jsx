import React from 'react'
import './App.css'
import './MyButton.css'
import waterImage from './assets/water_2.jpg'



function MyButton({ count, onClick }) {
    return (
        <>
            <button className="hellow" onClick={onClick}>
                私はボタンじゃないMyButtonだ
            </button>
            <h1>こんばんは</h1>
            <h2 >
                カウント: {count}
            </h2>
        </>
    );
}

function Img() {
    return (
        <img className="water-image" src={waterImage} alt="テスト画像" />
    );
}

export default MyButton;
export {Img};


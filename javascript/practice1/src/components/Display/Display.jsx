import { useEffect,useState } from "react";


function Display(props) {

    const [text,setText] = useState('Loading...');
    const {count} = props;
    useEffect(() => {
        setTimeout(() => {//1秒後に実行setTimeout(関数,ミリ秒)
            setText(`カウント:${props.count}`);//文字列に変数入れる際はバッククオーター ``
        }, 1000);
    },[]);
    return (
        <h1>
          {text}
        </h1>
    );
}
export default Display;
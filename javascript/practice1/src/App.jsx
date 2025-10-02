import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button from './Button.jsx'
import Display from './components/Display/Display.jsx'
import Home from './components/pages/Home.jsx'
import SamplePage from './components/pages/SamplePage.jsx';


//App.jsxはルートコンポーネント　他のコンポーネントをまとめる役割
//Hooks系は関数内でも上部でしか使えない
function App() {

  const [count, setCount] = useState(0);//setCountでcountの値を変更できる 処理で変化する変数、処理を行う関数をセットで宣言する
  const handleClick = () => {
        setCount(count + 1);
    }
  const handleClick_two = () => {
        setCount(count - 1);
    }

    useEffect(() => {
      console.log('count;',count);
      if(count>=15){
        alert('カウントが15を超えました');
        setCount(0);//15を超えたら0にリセット
      }

    },[count])
//return内で複数記述の際は<>></>で全体を囲むdivタグなどでもいい　決まってない場合は空にしておけばいい
  return (<>
      <Button type="submit" disabled={false} onClick={handleClick} twoClick={handleClick_two}>
        加算
        </Button>
      <Display count={count}></Display>
      <h1>helloworld</h1>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sample-page" element={<SamplePage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

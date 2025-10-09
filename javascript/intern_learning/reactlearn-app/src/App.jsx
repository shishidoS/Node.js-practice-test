import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import water from './assets/gas_1.jpg'
import { useState } from 'react';
import MyButton from './MyButton.jsx'


const user = {
  name: 'ししどだよん',
  imageUrl: water,
  power: 900000,
  imageSize: 90,
};

const products = [
  { title: 'Cabbage', id: 1 },
  { title: 'Garlic', id: 2 },
  { title: 'Apple', id: 3 },
];

function ShoppingList() {
  const listItems = products.map(product =>
    <li
      key={product.id}
      style={{
        color: product.isFruit ? 'magenta' : 'darkgreen'
      }}
    >
      {product.title}
    </li>
  );

  return (
    <ul>{listItems}</ul>
  );
}

function Profile() {
  return (
    <>
      <h1>{user.name}</h1>
      <img
        className="avatar"
        src={user.imageUrl}
        alt={'Photo of ' + user.name}
        style={{
          width: user.imageSize,
          height: user.imageSize
        }}
      />
    </>
  );
}

function App() {

  const [count, setCount] = useState(0);
  
      function handleClick() {
          setCount(count + 1);
      }
      

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div>
      <h1>Counters that update together</h1>
      <MyButton count={count} onClick={handleClick} />
      <MyButton count={count} onClick={handleClick} />
    </div>
      
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}
function APPButton() {
  return (
    <button className="button1">私はボタンだけどAPP.jsxだよ
    </button>
  );
}
function APButton() {
  return (
    <button>私はボタンだけどAPP.jsxだよ
    </button>
  );
}
export default App;
export {APPButton, APButton, Profile, ShoppingList};

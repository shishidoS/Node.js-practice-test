import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {APPButton,APButton,Profile,ShoppingList} from './App.jsx'
import MyButton from './MyButton.jsx'
import {Img} from './MyButton.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <APPButton />
    <APButton />
    <MyButton />
    <MyButton />
    <Img />
    <Profile />
    <ShoppingList />
  </StrictMode>,
)

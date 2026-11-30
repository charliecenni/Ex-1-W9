import { useState } from 'react';
import './App.css';
import Button from './components/Button';
import Image from './components/Image';


function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='container'>
    <Button text='Sono un Bottone'/>
    <Image imageSrc='./img/reactLogo.png' altDesc='Logo React'/>
    <Image imageSrc='./img/webDev.png' altDesc='Coding'/>
    <Button text='Sono un nuovo button,sto altrove'/>

    </div>
  );
}

export default App

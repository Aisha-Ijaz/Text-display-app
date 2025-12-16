import { useState } from 'react';
import './App.css';

function App() {
  let [text, setText] = useState("");
  return (
    <div className='container'>
      <h1>Text Display App</h1>
      <div className='text-sec'>
        <div className='text'>
          <input type='text' placeholder='type here...' onChange={(e)=> setText(e.target.value)}/>
          <h3><span>You typed:</span> {text}</h3>
        </div>
        
      </div>
    </div>
  );
}

export default App;

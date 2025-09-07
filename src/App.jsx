import React, { useContext, useEffect } from 'react';
import "./App.css";
import va from "./assets/ai.png";
import { FaMicrophone } from "react-icons/fa";
//import { DataContext } from './context/UserContext';
import DataContext from './context/DataContext';

import speakinggif from "./assets/speak.gif";
import aigif from "./assets/aiVoice.gif";

function App () {
  const { recognition,speaking,setSpeaking,prompt,response,setPrompt,
    setResponse
  } = useContext(DataContext);

  return (
    <div className='main'>
      <img src={va} alt="Syntra AI" id='syntra' />
      <span>I'm Syntra, Your Advanced Virtual Assistant</span>

        {!speaking?
        <button onClick={()=>{
          setPrompt("listening...")
          setSpeaking(true)
          setResponse(false)
    recognition.start()
      }}>Click here <FaMicrophone /></button>
      :
        <div className='response'>
          {!response?
          <img src={speakinggif} alt="" id='speak' />
          :
          <img src={aigif} alt="" id='aigif' />
          }
<p>{prompt}</p>
        </div>
}
    </div>
  );
}

export default App;

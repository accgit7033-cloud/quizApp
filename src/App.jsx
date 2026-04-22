import { useState } from 'react'
import './App.css'
import { Timer } from './timer'
import Data from './data.json'
import {Card} from './card.jsx'
import { Result } from './result.jsx'
function App() {
  const [isover , isoverfunction] = useState(false)
  const [scorecard , setscorecard] = useState(0)
  function take_score_data(parameter){
    setscorecard((item)=>{
      return item+1;
    })
    console.log(parameter);
  }
  return(

    <div style={{
      height:"100vh",
      width:"100vw",
      boxSizing:"border-box"
    }} className='text-white bg-gray-900 ' >
      <h1 className='relative underline  text-center py-4 text-5xl font-bold text-cyan-700'>Quiz App</h1>
   <div style={{
    transform:"translate(-50% , -50%)",
    alignItems:"center",
    top:"50%",
   
   }} className='relative w-3/4 flex  flex-col  h-150 overflow-scroll  left-1/2'>
      
      {!isover ? (
        <>
       <Timer isoverfunction={isoverfunction} />
       <Card isoverfunction={isoverfunction} func={take_score_data} />
        </>
      ) :(
        <Result score={scorecard} />
      )}
  
  
  
   </div>


    </div>
  )
}

export default App

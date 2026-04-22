import { Final } from "./finalanswer.jsx";
import { useEffect, useState } from "react";
import Data from "./data.json";
// import { Result } from "./result.jsx";
export function Card({isoverfunction ,func}) {
  const [count, counfunction] = useState(0);
  const [score, scorefunction] = useState(0);
  
  useEffect(()=>{
   func(score)
  },[score])

  function increment() {
    counfunction((item) => {
      if (item >= Data.length - 1) {
        isoverfunction(true)
        return item;
      }
      return item + 1;
    });
  }

  // function result(){
  //   return score;
  // }

  function answer_data(parameter, current) {
    if (parameter === Data[count].answer) {
      ((current.style.background = "green"), (current.style.color = "white"));
      scorefunction((item) => item + 1);
      console.log("both are same");
      increment();
    } else {
      ((current.style.background = "red"), (current.style.color = "white"));
      increment();
    }

  }
  return (
    <div className="bg-gray-800 w-100 h-100 border-2 py-3 px-3 rounded-xl">
      {/* <h1>score hai {score} </h1> */}
      {/* <Result score={result} /> */}
      <h1 className="px-2 py-2 text-center mb-4 ">
        Q.-- {Data[count].question}{" "}
      </h1>
      <div>
        {Data[count].options.map((data) => {
          return (
            <button
              onClick={(event) => {
                // console.log(event.target);

                answer_data(data, event.target);
              }}
              key={data}
              style={{
                left: "50%",
                transform: "translatex(-50%)",
              }}
              className="bg-amber-600 py-4 cursor-pointer rounded-xl mr-10 w-3/4 relative  mb-3"
            >
              {" "}
              {data}{" "}
            </button>
          );
        })}
      </div>
    </div>
  );
}

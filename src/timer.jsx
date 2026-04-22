import { useState, useEffect } from "react";

export function Timer({isoverfunction}) {
  const [count, countfunction] = useState(30);
  const [time, timefunction] = useState();
  useEffect(() => {
    let id = setInterval(() => {
      countfunction((item) => {
        if (item <= 0) {
        
          clearInterval(id);
          return 0;
        }
        return item - 1;
      });
    }, 100000);
  }, []); 

  useEffect(() => {
    if(count === 0){
        isoverfunction(true)
    }
    let final_timer = `${Math.floor(count / 60)
      .toString()
      .padStart(2, 0)}:${(count % 60).toString().padStart(2, 0)}`;
    timefunction((time) => {
      return (time = final_timer);
    });
  }, [count]);

  return (
    <div className="text-white">
      {/* <h1> {count} </h1> */}
      <h1 className="text-3xl capitalize font-bold pb-5"> timer end soon : {time} </h1>
    </div>
  );
}


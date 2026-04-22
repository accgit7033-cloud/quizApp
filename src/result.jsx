
 import { useEffect , useState } from "react"

export function Result(propes){
    console.log(propes);
    

    return (
        <div>
            <h1 className="relative font-bold text-4xl border-2 py-3 px-6"> your score : {propes.score} </h1>
        </div>
    )
}
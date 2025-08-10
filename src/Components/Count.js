import { useState } from "react"

const Count=()=>{

    const[count,setcount]=useState(0);
    return(
        <div>
            <button onClick={()=>{
            setcount(count+1)
        }}>count</button>
        <h1>{count}</h1>
        </div>
    );
}
export default Count
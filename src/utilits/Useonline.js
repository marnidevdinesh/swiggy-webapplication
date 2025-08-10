import { useEffect,useState } from "react"

const Useonline=()=>{

    const [online,setonline]=useState(true);

    useEffect(()=>{
        window.addEventListener("offline", (e) => {
           setonline(false)
          });
          window.addEventListener("online", (e) => {
          setonline(true)
          });
          
    },[])
    return online;
}

export default Useonline;
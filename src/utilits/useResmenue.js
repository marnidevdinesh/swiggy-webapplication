import { res_url } from "../utilits/links";
import { useEffect ,useState} from "react";


const useResmenu=(resid)=>{

        const [resmenu,setresmenu]=useState(null)
    useEffect(()=>{
        fetchdata()
    },[])

    const fetchdata=async()=>{
        const data=await fetch(res_url+resid);
        const json= await data.json();
       
        setresmenu(json)
        // console.log(json)
    }
    // console.log(resmenu)
    return resmenu

}

export default useResmenu
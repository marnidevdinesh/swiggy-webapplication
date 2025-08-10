import { useRouteError } from "react-router";


const Error=()=>{
    const err=useRouteError();
    console.log(err)
    return(
        <div>
            <h3>oops something went wrong</h3>
            <h1>{err.status}:{err.statusText}</h1>
           
        </div>
    )
}
export default  Error;
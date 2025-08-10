import User from "./User";
import Count from "./Count";

const About=()=>{
    return(
        <div>
            <h1>this is about page</h1>
            <User name="dinesh" count="0"/>
            <User name="siva" count="2"/>
            <Count/>
        </div>
    )
}

export default About;
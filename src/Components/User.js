
import React from "react";

class User extends React.Component{

    constructor(props){
    super(props);
    // console.log(props)
    this.state={
        count:0
    }
    }
    
   async componentDidMount(){
   
        const data=await fetch("https://api.github.com/users/marnidevdinesh");
        const json= await data.json();
        console.log(json);
    
   
   }


    render(){
        const{name}=this.props
        const{count}=this.state
        return(
         <div>
              <h1>hello this is class component:{name}</h1>
             <button onClick={()=>{
                this.setState({
                    count:this.state.count+1,
                });
             }}>count</button>
             <p>{count}</p>
         </div>
        );
    }

}

export default User;
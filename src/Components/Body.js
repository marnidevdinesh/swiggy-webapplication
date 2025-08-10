import Cards from "./Cards"
import resobj from "../utilits/reslist"
import { useState,useEffect } from "react";
import Shimmer from "./shimmere";
import { Link } from "react-router";
import Useonline from "../utilits/Useonline";


const Body = () => {

    let [listofrestaurants,setlist]=useState([]);
    let [filterres,setfilterres]=useState([]);
    // let listofrestaurants=[
      
    // ]
    // console.log(listofrestaurants);
    const [serchtext,setserchtext]=useState("")
    const online=Useonline();
  useEffect(()=>{
    fetchapi();
  },[])
  const fetchapi=async()=>{
    const data=await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9351929&lng=77.62448069999999&page_type=DESKTOP_WEB_LISTING");
      const json=await data.json();
      // console.log(json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants);
      setlist(json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants);
      setfilterres(json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants)
  }
  if(online==false){
    return(
      <h1>looks like you are offline</h1>
    )
  }
  if(listofrestaurants.length==0){
    return(
      <Shimmer/>
    )
  }

    return (
      <div className="body">
        <div className="flex">
            <button className="px-3 bg-green-200 m-3 rounded-lg" onClick={()=>{
               listofrestaurants=listofrestaurants.filter((e)=>e.info.avgRating>4)
              // console.log(listofrestaurants);
              setlist(listofrestaurants)
            }
            
            }>filter</button>
           <div className="">
           <input type="text" className="border border-solid border-black rounded-sm" value={serchtext} onChange={(e)=>{
            let x=e.target.value;
            setserchtext(x);
            // consol/e.log(x)/;
            
           }} />
           <button className="px-3 bg-green-200 m-3 rounded-lg" onClick={()=>{
            // console.log(serchtext);
            const filtedrres=listofrestaurants.filter((e)=>
              e.info.name.toLowerCase().includes(serchtext.toLowerCase())
            
            )
            setfilterres(filtedrres)
           }}>search</button>
           </div>
        </div>
        <div className="flex flex-wrap">
          {/* <Cards 
           resdata={resobj[0]}/> */}
          {
            filterres.map((e)=>{
               return <Link key={e.info.id} to= {"/restaurant/"+e.info.id} ><Cards resdata={e}/></Link>
            })
          }
           {/* (e): */}
  {/* The parameter e represents the current element (object) in the array during each iteration. For example, the first time e might be { id: 1, name: "Card 1", description: "Description 1" }.
  <Cards key={e.id} resdata={e} /> */}
          {/* <Cards 
          res_name="meghna foods"
          cusine="indian,north indian"/> */}
          
        </div>
      </div>
    );
  };

  export default Body;
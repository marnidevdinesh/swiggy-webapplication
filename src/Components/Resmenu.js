import { useEffect,useState } from "react";
import Shimmer from "./shimmere";
import { useParams } from "react-router";
import { res_url } from "../utilits/links";
import useResmenu from "../utilits/useResmenue";
import NestedRes from "./NestedRes";
import ItemRes from "./ItemRes";



const Resmenu=()=>{

    // const [resmenu,setresmenu]=useState(null)
    const {resid}=useParams();
    // console.log(resid)
    const[menu,setmenu]=useState([])
    const resmenu=useResmenu(resid);
   
   
   
   useEffect(()=>{
   
        const resmenuelist=async()=>{
    
    const cards=resmenu?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(obj=>obj.card.card["@type"].includes("NestedItemCategory")||obj.card.card["@type"].includes("ItemCategory"))||[]
    
    console.log(cards)
   

  const mockdata=  cards.map(obj=>{
      const nesteditems=  obj.card.card
      const type=obj.card.card["@type"]
      const title=obj.card.card.title
      const itemcards=obj.card.card.itemCards||[]
      const categories=obj?.card.card?.categories||[]

    
   
      if(type.includes("NestedItemCategory")){
        return{
            title,
            type:"nested",
             categories :categories.map((subcategory)=>{
                return {
                    title:subcategory.title,
                    itemCards:subcategory.itemCards
                }
             })
        }
      }else{
             return {
                    title,
                    type:"item",
                    itemcards
                }
      }
     

    
    })
     setmenu(mockdata)
          
}
resmenuelist()
 
   },[resmenu])
 
//   console.log(menu)
  



 if(resmenu === null)
        return<Shimmer/>

 const { name, avgRating, cuisines, costForTwo,totalRatingsString,sla:{slaString},locality,areaName} = resmenu.data.cards[2]?.card?.card?.info||{}
// console.log(resmenu.data.cards[2]?.card?.card?.info.sla)
   
    return (
        <div className="flex justify-center  flex-col">
            
                <div  className="flex  justify-center">
                    <div className="flex flex-col justify-center  p-16  w-[60%]">
                    <h1 className="text-3xl font-bold m-3">{name}</h1>
                    <div className="p-4 border-2 rounded-lg shadow-xl ">
                         <h1 className="text-l font-bold ">{avgRating}({(totalRatingsString)}),₹{costForTwo/100}</h1>
                         <h1 className="text-l font-normal py-1">{areaName},{locality}</h1>
                         <h1 className="text-l font-semibold underline text-red-600 underline-offset-4 py-1 ">{cuisines.join()}</h1>
                    </div>
                     
                      
                </div>
            
                </div>
           {
            menu.map(item=>(
                 item.type==="item"? <ItemRes data={item}/>:<NestedRes data={item}/>
            ))
           }
        </div>
    )
}

export default Resmenu;
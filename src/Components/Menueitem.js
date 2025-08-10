import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addItem } from '../utilits/CartSlice';

const Menueitem = (props) => {
    // console.log(props.data)
    const{name,price,defaultPrice,description,imageId,ratings:{aggregatedRating:{rating}}}=props?.data?.card?.info||{}
    // console.log(name,defaultPrice,price)
    const Restaurand_image="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/"
    const dispatch = useDispatch();

  const handleAddItem = (item) => {
    // Dispatch an action
    // console.log(item)
    dispatch(addItem(item));
  };

    
   
  return (
    <div className=''>
      <ul className='flex justify-center'>
        <li className='flex w-full justify-between  py-10 px-[10px]'> 
          <div className='w-[70%]'>
             <div className='font-bold'>
             {<h1>{name}</h1>}
         <span>₹{(price||defaultPrice)/100}</span>
           </div>
           <span> &#x2605; {rating}</span>
            <h1>{description}</h1>
          </div>
        <div className='relative'>
           
            <img src={Restaurand_image+imageId} alt="" srcset="" className='h-[140px] w-[140px] rounded-xl' />
            <button onClick={()=>handleAddItem(props)} 
            className=' absolute bottom-1 text-orange-500 left-10 bg-white px-2 rounded-lg'>Add+</button>
        </div>
        </li>
        </ul>
    </div>
  )
}

export default Menueitem
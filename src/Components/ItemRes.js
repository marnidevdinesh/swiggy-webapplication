import React, { useState } from 'react'
import Menueitem from './Menueitem'

const ItemRes = (props) => {
    // console.log(props.data)
    // console.log(props.data.title)
    const {title,itemcards}=props.data
    // console.log(title)
    // console.log(itemcards.length)
const[show,setshow]=useState(false)

let handlclick=()=>{
  setshow(!show)
}
    
  return (
    <div className='flex justify-center' >
      <div className=' w-[60%] '>
        <div className='flex justify-between relative'>
         <h1 className='p-[10px]  w-[60%] text-[18px] font-bold relative'>{title}({itemcards.length})</h1>
         <span className='px-8 flex items-center' onClick={handlclick} ><i class="fa-solid fa-chevron-up"></i></span>
      </div>
      <hr></hr>
      {
        itemcards.map(item=>{
           return ( 
            <React.Fragment>
            {show && <Menueitem  data={item}/>}
            </React.Fragment>
          )
        })
      }
      </div>
    </div>
  )
}

export default ItemRes
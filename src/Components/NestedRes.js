import React, { useState } from 'react'
import Menueitem from './Menueitem'

const NestedRes = (props) => {
    // console.log(props.data)
    // console.log("nested")
     const {title}=props.data
    const {categories}=props.data
    // console.log(categories)
   

    const[show,setshow]=useState(false)
    
    let handlclick=()=>{
      setshow(!show)
    }
    var x=0
    let len=categories.map(e=>{
        return( 
            x+=e.itemCards.length
        )
    })
    // console.log(x)
  return (
    <div className='flex justify-center'>
        <div className='  w-[60%]'>
            <div className='flex justify-between '>
         <h1 className='p-[10px]  w-[60%] text-[18px] font-bold relative'>{title}({x})</h1>
          <span className='px-8 flex items-center' onClick={handlclick}><i class="fa-solid fa-chevron-up" ></i></span>
      </div>
      <hr></hr>
        {
            categories.map(e=>{
                return(
                    // console.log(e.itemCards)
                e.itemCards.map(sub=>(
                        <React.Fragment>
                    { show && <Menueitem data={sub}/>}
                    </React.Fragment>
                    )
                )
                )
            })
        }
        </div>
    </div>
  )
}

export default NestedRes
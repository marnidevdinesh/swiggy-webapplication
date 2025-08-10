import React from 'react'

const Cartdata = (props) => {
   // console.log(props.data)
    const{name,price,defaultPrice,description,imageId}=props?.data?.data?.card?.info||{}
    // console.log(name,defaultPrice,price)
    const Restaurand_image="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/"
    

  console.log(props)
    
   
  return (
    <div className=''>
      <ul className='flex justify-center'>
        <li className='flex w-full justify-between  py-10 px-[10px]'> 
          <div className='w-[70%]'>
             <div className='font-bold'>
             {<h1>{name}</h1>}
         <span>₹{(price||defaultPrice)/100}</span>
           </div>
           
            <h1>{description}</h1>
          </div>
        <div className='relative'>
           
            <img src={Restaurand_image+imageId} alt="" srcset="" className='h-[140px] w-[140px] rounded-xl' />
            
        </div>
        </li>
        </ul>
    </div>
  )
}

export default Cartdata
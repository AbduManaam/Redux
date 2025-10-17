import React, { useEffect, useState } from 'react'
import store from './Store'


const Count = () => {

    const[count,setCount]=useState(store.getState().count);

    useEffect(()=>{
        store.subscribe(()=>{
            setCount(store.getState().count)
        })
    },[])

  return (
    <div className='flex flex-col items-center justify-center bg-gray-100 mt-25'>
   
   <h1 className='text-3xl font-bold mb-6'>Count:{count}</h1>

   <div>
   <button
    className=' p-4 bg-gray-400 rounded-4xl mr-15'
    onClick={()=>store.dispatch({type: "increment"})}>
        Count+
    </button>

 <button
    className=' p-4 bg-gray-400 rounded-4xl '
    onClick={()=>store.dispatch({type: "decrement"})}>
        Count-
    </button>
   </div>
 

    </div>
  )
}

export default Count
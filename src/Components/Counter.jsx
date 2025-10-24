import React, { useState } from 'react';

const Counter = () => {
    const[count,setCount]=useState(0);

    const handleClick =(run)=>{
            if(run === "increase"){
                setCount(p => p+1)
            } 
           else if(run === "decrease") {
            setCount(p => p-1)
           }
         else if(run === "reset"){
            setCount(0)
         }
    }
    return (
        <div className='bg-blue-200 flex flex-col mt-40 lg:ml-[22%] ml-3 mr-2 lg:justify-center py-4 lg:w-[600px] lg:h-[400px] rounded-2xl'>
           <h1 className='text-4xl text-center text-white font-bold'>Counter</h1>
           <p className='text-6xl text-white text-center mt-4'>{count}</p>
           <div className=' flex justify-center gap-2.5 mt-6'>
            <button onClick={()=>handleClick("increase")} className='lg:px-9 px-3 bg-blue-400 py-3 rounded-xl text-white lg:text-xl'>Increase</button>
            <button onClick={()=>handleClick('decrease')} className='lg:px-9 px-3 bg-blue-400 py-3 rounded-xl text-white lg:text-xl'>Decrease</button>
            <button onClick={()=>handleClick('reset')} className='lg:px-9 px-3 bg-blue-400 py-3 rounded-xl text-white lg:text-xl'>Reset</button>
           </div>
        </div>
    );
};

export default Counter;
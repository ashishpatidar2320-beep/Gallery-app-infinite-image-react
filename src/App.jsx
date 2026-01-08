import React, { useEffect, useState } from 'react'
import axios from 'axios'
const App = () => {

    let [userData , setUserData] = useState([])
    let [num , setNum] = useState(7)
    let [contain ,setContain] = useState("Loading...")

  let getData = async()=>{
    setContain("Loading")
    let responce = await axios.get(`https://picsum.photos/v2/list?page=${num}&limit=10`)
    setUserData(responce.data) 
    // console.log(responce.data);
  }

  useEffect(()=>{
    getData()
   
  },[num])
  // let contain = "Loading..."
 
    if(userData.length>0){
     
      
   contain = userData.map((elem,idx)=>{
      return <div className='relative h-70 w-70 rounded-2xl ' key={idx}>
       <a href={elem.url}>
         <h1 className='absolute  bg-white text-black rounded-full h-11 w-11 px-auto py-1 m-1 flex'><span className='mx-auto'>{(idx) + 1}</span></h1>
        <img className="h-full w-full object-cover rounded-2xl" src={elem.download_url} alt="" />
       </a>
      </div>
      
    })
  }


  return (
    <div className=' relative h-screen flex flex-col p-4 w-full'>
      <div className='  h-[83%] flex items-center justify-center flex-wrap text-2xl text-gray-400 gap-10  '>
        {contain}
      </div>
      <div className=' absolute top-11/12 left-1/2 -translate-1/2 h-[10%]  z-10 p-6 flex items-center justify-center gap-5 text-2xl '>
        <button 
        style={{
          opacity: num-7 === 1 ? 0.5 : 1,
          cursor: num-7 === 1 ? "not-allowed" : "pointer",
          
        }}
        onClick={()=>{  
          setNum(num-1)
          setContain("Loading")
        }}
        className='bg-amber-300 px-4 py-2 rounded-xl capitalize active:scale-95'>prev</button>
        <h2 className='text-2xl font-bold'>page {num-7}</h2>
        <button 
        onClick={()=>{
          setNum(num+1)
          setContain("Loading")
        }}
        className='bg-amber-300 px-4 py-2 rounded-xl capitalize active:scale-95'>next</button>
      </div>
    </div>
  )
}

export default App



import React, { useEffect, useState } from 'react'
import axios from 'axios'


const App = () => {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)



  const getdata=async()=>{
    const response= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
    setUserData(response.data);
  
  }

  useEffect(function(){
     getdata()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[index])
let printUserData=<h3 className='text-gray-400 text-semibold absolute top-1/2 left-1/2 -translate-x-1/2
-translate-y-1/2'>Loading...</h3>

if(userData.length>0){
  printUserData=userData.map(function(elem,idx){
    
    
    return <div key={idx} >
      <a href={elem.url} target='_blank'>
      <div className='h-40 w-44 bg-white overflow-hidden rounded-xl '>
      <img className='h-full object-cover '
       src={elem.download_url} alt="" />
    </div>
    <h2>{elem.author}</h2>
    </a>
    </div>
    })
}
  
  return (
    <div className='bg-black h-screen overflow-auto text-white'>
     
      
        <div className='flex  flex-wrap gap-4 p-2'>
          {printUserData}

        </div>
        <div className='flex justify-center items-center gap-4 p-4 '>
          <button className='bg-amber-200 text-sm cursor-pointer active:scale-95 text-black rounded px-4
          py-2 font-semibold '
          onClick={()=>{
            if(index>1){
              setIndex(index-1)
              setUserData([])
            }

          }}>Prev
          </button>
          <h3>Page {index}</h3>
          <button className='bg-amber-200 text-black rounded px-4
          py-2 font-semibold text-sm cursor-pointer active:scale-95'
          onClick={()=>{
            setUserData([])
            setIndex(index+1)

          }}>
            Next
            </button>
        </div>
    </div>
  )
}

export default App
import React, { useState } from 'react'
import 'remixicon/fonts/remixicon.css'
import 'animate.css';
import { ToastContainer, toast } from 'react-toastify';
import getYouTubeID from 'get-youtube-id';

export default function App() {

  const urlModel =[
      {
         width: 120,
         height: 90,
         url:'https://img.youtube.com/vi',
         filname:'default.jpg'
      },
       {
         width: 320,
         height: 180,
         url:'https://img.youtube.com/vi',
         filname:'mqdefault.jpg'
      },
       {
         width: 480,
         height: 360,
         url:'https://img.youtube.com/vi',
         filname:'hqdefault.jpg'
      },
       {
         width: 640,
         height: 480,
         url:'https://img.youtube.com/vi',
         filname:'sddefault.jpg'
      },
       {
         width: 1280,
         height: 720,
         url:'https://img.youtube.com/vi',
         filname:'sddefault.jpg'
      }
  ]
   const [url,setUrl] = useState("")
   const [thumbnail,setThumbnail] = useState([])

 const fetchthumbnail = (e)=>{
  e.preventDefault()
  const videoId =  getYouTubeID(url)
  if(videoId){
    const model = urlModel.map((item)=>{
      return{
        ...item,
        url : `${item.url}/${videoId}/${item.filname}`
      }      
    })
    setThumbnail(model)
  }else{
   toast.error('Invaild Video Url')
  }  

 }



  
  return (
    <div className='min-h-screen bg-gray-200 py-8'>  
      <div className='text-center '>
        <h1 className='text-4xl text-center font-bold p-2'>Youtube Thumbnail Download</h1>
        <form className='space-x-4 mt-8' onSubmit={fetchthumbnail}>
        <input 
        type='url'
        className='bg-white p-3 rounded-lg w-[400px]'
        required
        placeholder='Enter Youtube Video Url'
        onChange={(e)=>setUrl(e.target.value)}
        />
        <button className='p-3 rounded-lg bg-indigo-600 text-white font-medium'>
        <i className="ri-search-line"></i> Search
        </button>
          
        </form>
      </div>

      <div className='grid grid-cols-3 gap-12 w-10/12 mx-auto mt-12'>
       
       {
        thumbnail.map((item,index)=>(      
        
      
        <div key={index} className='bg-white rounded-lg '>
          <img 
          src={item.url}
          className='w-full h-[250px] object-cover rounded-t-xl'
          />
            <div className='p-3 bg-white rounded-b-xl'>
              <h1 className='font-medium text-xl mb-2'>{item.width}* {item.height}</h1>

        <a href={item.url} target="_blank" className='mt-10 py-2 px-4 rounded-lg bg-green-600 text-white font-medium'>
         <i className="ri-download-cloud-line mr-1"></i> Download
        </a>
              </div>


        </div>
          ))
       }


      </div>
    <ToastContainer />

    </div>
  )
}

import React from 'react'
import { navList } from './data/navList'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
   <>
   <div className=' w-full flex justify-center items-center sticky top-0 z-100 bg-amber-50'>
   {
    navList.map((item,index)=>(
       
           
                <Link to={item.path}>
                     <h3 style={{color:item.color}} key={index} className=' w-full flex justify-center items-center m-2 p-4'> 
                        
                        
                        {
                            item.isButton? (<button className='border rounded-xl p-2 hover:bg-amber-300 cursor-pointer transition-all'>{item.label}</button>):(<h3>{item.label}</h3>)
                        }
                        
                        </h3>
                </Link>
                
    ))
   }
   </div>
   </>
  )
}

export default Navbar
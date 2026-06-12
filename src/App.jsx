import { MoveRight } from 'lucide-react'
import React from 'react'

const App = () => {
  
  return (
    <div className='bg-neutral-900 w-full h-screen px-100 py-15'>
      <div className='bg-neutral-900 w-120 h-120 rounded-2xl shadow-2xl shadow-yellow-50 '>
        <div className=''>
          <h1 className='text-white px-35 py-10 font-bold text-2xl'>CONTACT FORM</h1>
        </div>
        <div>
        <form action="" className='flex flex-col gap-3 items-center'>
          <input type="text" className='w-100 h-15 focus:outline-none border-b border-gray-400 placeholder:text-gray-500 text-white' placeholder='Your Name' />
          <input type="text" className='w-100 h-15 focus:outline-none border-b border-gray-400 placeholder:text-gray-500 text-white' placeholder='Your Phone'/>
          <input type="text" className='w-100 h-15 focus:outline-none border-b border-gray-400 placeholder:text-gray-500 text-white' placeholder='Your e-mail'/>
          <input type="text" className='w-100 h-15 focus:outline-none border-b border-gray-400 placeholder:text-gray-500 text-white' placeholder='Message'/>
          <button className='text-white text-[12px] bg-black rounded w-35 h-9 flex items-center justify-center mt-5 shadow-2xs shadow-amber-50'>SEND MESSAGE <MoveRight size={18}/></button>
        </form>
        </div>
      </div>
    </div>
  )
}

export default App
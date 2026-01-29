import React from 'react'
import { NavLink, useNavigate } from 'react-router'

const Navbar = () => {
    const navigate = useNavigate()
  return (
    <div>
         <nav className='h-20  px-6 py-3 flex  items-center justify-between gap-50'>

        <div className='w-15 h-15 '>
          <img className='w-full h-full ' src="https://imgs.search.brave.com/dMS1v18wGYTJi9Pb3CThHf9goC9iZA4F_SLy88a93Jo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc2Vla2xvZ28u/Y29tL2xvZ28tcG5n/LzYvMS9obS1sb2dv/LXBuZ19zZWVrbG9n/by02NDQ5Ni5wbmc" alt="" />
        </div>

        <div className='flex gap-20 text-xl font-semibold'>
          <NavLink to={'/home/mens'}>Mens</NavLink>
          <NavLink to={'/home/womens'}>Womens</NavLink>
          <NavLink to={'/home/kids'}>Kids</NavLink>
        </div>

        <div>
            <button onClick={()=> navigate('/home/create-product')} className='px-3 py-2 bg-blue-600 rounded text-white cursor-pointer'>Create Product</button>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
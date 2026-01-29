import { Outlet } from 'react-router'
import Navbar from '../components/Navbar';

const HomeLayout = () => {
  return (
    <div className='w-full h-screen '>
     <Navbar />

      <div className='px-10 py-5'>
        <Outlet />
      </div>
    </div>
  )
}

export default HomeLayout;
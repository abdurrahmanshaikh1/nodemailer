import { createBrowserRouter, RouterProvider } from 'react-router'
import AuthLayout from '../layout/AuthLayout'
import HomeLayout from '../layout/HomeLayout'
import PublicRoute from '../components/PublicRoute'
import { useDispatch } from 'react-redux'
import { setUser } from '../features/AuthSlice'
import { useEffect } from 'react'
import { axiosInstance } from '../config/axiosInstance'
import ProtectedRoute from '../components/protectedRoute'
import Mens from '../pages/Mens'
import Womens from '../pages/Womens'
import Kids from '../pages/Kids'
import CreateProducts from '../pages/CreateProducts'

const AppRouter = () => {

  const dispatch = useDispatch()

  useEffect(() => {
      (async ()=> {
        try {
          let res = await axiosInstance.get('auth/current-user' , {
            withCredentials: true
          })
          if(res){
            dispatch(setUser(res.data.user))
          }
        } catch (error) {
          console.log("error in current api" , error)
        }
      })();
  }, []);
  

    let router = createBrowserRouter([
        {
            path: '/',
            element: <PublicRoute />,
            children : [
              {
                path: '',
                element: <AuthLayout />
              },
            ],
        },

        {
          path: "/home",
          element: <ProtectedRoute />,
          children: [
            {
              path: '',
              element: <HomeLayout />,
              children: [
                {
                  path: 'mens',
                  element: <Mens />
                },
                {
                  path: 'womens',
                  element: <Womens />
                },
                {
                  path: 'kids',
                  element: <Kids />
                },
                {
                  path: 'create-product',
                  element: <CreateProducts />
                }
              ]
            }
          ]
        },


    ])
  return (
    <div><RouterProvider router={router} /></div>
  )
}

export default AppRouter
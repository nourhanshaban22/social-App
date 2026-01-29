
import { Bounce, ToastContainer } from 'react-toastify'
import './App.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart } from '@fortawesome/free-regular-svg-icons'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Home from './Pages/Home/Home'
import Signup from './Pages/Signup/Signup'
import Login from './Pages/Login/Login'
import Notfound from './Pages/Notfound/Notfound'
import Profilies from './Pages/Profiles/Profilies'
import PostDetails from './Pages/PostDetails/PostDetails'
import AuthProvider from './Component/Context/Auth.context'
import ProtectRoute from './Component/ProtectRoute/ProtectRoute'
import AuthRoute from './Component/AuthRoute/AuthRoute'

function App() {
  const router= createBrowserRouter([
    {
      path: "/",
      element: (
         <ProtectRoute>
          <Home/>
         </ProtectRoute>
      )
    
    },
    {
      path: "/signup",
      element:(
        <AuthRoute>
           <Signup/>
        </AuthRoute>
      )
    
    },
    {
      path: "/login",
      element:(
        <AuthRoute>
           <Login/>
        </AuthRoute>
      )
    
    },
    {
      path: "*",
      element: <Notfound/>
    
    },
    {
      path: "/profile",
      element: 
      (
         <ProtectRoute>
        <Profilies/>
         </ProtectRoute>
      )

    
    },
    {
      path: "/post/:id",
      element:
      (
         <ProtectRoute>
           <PostDetails/>
         </ProtectRoute>
      )

    
    }
  ])
  return (
    <>
    <AuthProvider>
      <RouterProvider router={router}></RouterProvider>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
    </AuthProvider>
    </>
  )
}

export default App

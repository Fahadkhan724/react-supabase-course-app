import React from 'react'
import { createBrowserRouter,createRoutesFromElements,Route,RouterProvider } from 'react-router-dom'
import RootLayout from './layouts/RootLayout'
import { Home,About,SignUp,Login,MyCourses, Profile, CourseDetail } from './pages'
import { LoginAction, loginLoader,  } from './pages/Login'
import { myCourseLoader } from './pages/MyCourses'
import { profileLoader } from './pages/Profile'
import { signupAction, signupLoader } from './pages/SignUp'
import { logoutAction } from './pages/Logout'
import { getUser } from './Utils/getUser'
import { homeLoader } from './pages/Home'
import { courseDetailLoader } from './pages/CourseDetail'
import Payment, { paymentLoader } from './pages/Payment'
import Thankyou from './pages/Thankyou'
import MyCourseVideos, { myCourseVideosLoader } from './pages/MyCourseVideos'
// import { loginLoader } from './pages/Login'
const router = createBrowserRouter(createRoutesFromElements(
 
<Route path='/' element={<RootLayout/>} loader={getUser} id='parentRoute' >
<Route index element={<Home/>} loader={homeLoader} />
<Route path='about' element={<About/>} />
<Route path='profile' element={<Profile/>} loader={profileLoader} />
<Route path='login' element={<Login/>}  action={LoginAction} loader={loginLoader}  />
<Route path='signup' element={<SignUp/>} action={signupAction} loader={signupLoader} />
<Route path='my-courses' element={<MyCourses/>} loader={myCourseLoader}  />
<Route  path='/course-detail/:id'  element={<CourseDetail/>} loader={courseDetailLoader} />
<Route  path='/payment/:courseID'  element={<Payment/>} loader={paymentLoader}  />
<Route  path='/my-courses/:courseID'  element={<MyCourseVideos/>} loader={myCourseVideosLoader}  />
<Route path='thankyou' element={<Thankyou/>} />
<Route  path='/logout' action={logoutAction}    />
</Route>))


function App() {
  return ( 
    <>
    <RouterProvider router={router} />
    </>
  )
}

export default App
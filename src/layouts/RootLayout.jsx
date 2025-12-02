import React from 'react'
import { Form, NavLink, Outlet, useNavigation, useRouteLoaderData } from 'react-router-dom'

function RootLayout() {
  const user = useRouteLoaderData("parentRoute")
   const navigation = useNavigation()
     const isSubmitting = navigation.state === "submitting"
  return (
    <main>
        <nav>
            <h1 className='logo'> <NavLink to="/" >CodeProg</NavLink> </h1>
            <ul>
              <li> <NavLink to="about" >  About </NavLink> </li>
              {user && 
              <li> <NavLink to="profile" > Profile </NavLink> </li>
              }
              {
                !user && 
              <li> <NavLink to="login" >  Login </NavLink> </li>
              }
              {
                !user && 
              <li> <NavLink to="signup" >  Signup </NavLink> </li>
              }
              {
                user && 
              <li> <NavLink to="my-courses" >  My Courses </NavLink> </li>
              }
            </ul>
            {
              user && 
              <Form method='POST' action='/logout' >
              <button value={isSubmitting ? "Logging out wait..." : "logout"} disabled={isSubmitting} >Logout</button>
            </Form>
            }
            
        </nav>
        <Outlet/>
    </main>
  )
}

export default RootLayout
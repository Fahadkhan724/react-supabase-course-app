import axios from "axios";
import React from "react";
import { Form, redirect, useActionData, useLocation, useNavigation } from "react-router-dom";
import { LOGIN_URL, SUPABASE_API_KEY } from "../constants";
import { getUser } from "../Utils/getUser";



  export const loginLoader = async () => {
  const user = await getUser()
  if(user === null) {
    return null
  } else {
    return redirect("/")
  }
}

export const LoginAction = async({ request }) => {
  const data = await request.formData()
  const redirectTo = new URL(request.url).searchParams.get("redirectTo") || "/"
  const credentials = {
 email: data.get("email"),
    password: data.get("password"),
  }

  try {
    const response = await axios.post(LOGIN_URL,credentials,{
      headers: {
        apiKey : SUPABASE_API_KEY,
         "Content-Type": "application/json",
      }
    })

   const { access_token,expires_at, refresh_token, user:{id:user_id} } = response.data
   const user = {access_token,expires_at,refresh_token,user_id}

   localStorage.setItem("user",JSON.stringify(user))
   return redirect(redirectTo)
  } catch (error) {
    if(error.response.status === 400) {
      localStorage.removeItem("user")
      return {error: "ghalat password he yar chula b sahi password dal or email bhi"}
    } else {
       return {error : error?.response?.data?.message || error.message}
    }
  }

}

// export const loginAction = async ({ request }) => {
//   const data = await request.formData();
//   const credentials = {
//     email: data.get("email"),
//     password: data.get("password"),
//   };
//   try {
//     const response = await axios.post(LOGIN_URL, credentials, {
//       headers: {
//         apikey: SUPABASE_API_KEY,
//         "Content-Type": "application/json",
//       },
//     });

    // const { access_token, expires_at, refresh_token, user:{id:user_id} } = response.data; // now we need used id to and it inside nested object let show u 
    // // for example
    // console.log(user_id)
    // const user = {access_token,expires_at,refresh_token,user_id}
    // console.log(user)
    // // sessionStorage.setItem("user",JSON.stringify(user))
    // localStorage.setItem("user",JSON.stringify(user))
    // return redirect to lhome page 
    // always write writen when usng redirect 
    // now we want to store the user in some storage 
    // like we have 2 options lcoal storage and session storagge 
      // whats the differnce between 
      // local storage is bperment data cannot be deleted its stored in local storage 
      // session storage is when tab is closed data is gone 
    // return redirect("/")
//   } catch (error) { 
//      if(error.response.status === 400) {
//     localStorage.removeItem("users")
//       return {error: "ghalat password or email yar chul abh sahi password dal"}
//     } else {
//       return {error : error?.response?.data?.message || error.message}
//     }
//   }
// };


  // if("user" in localStorage) {
  //   const user = JSON.parse(localStorage.getItem("user")) 
  //   if("user_id" in user && "access_token" in user && "refresh_token" ) {
  //     return redirect("/")
  //   }
  // }
  // return null






function Login() {
  const data = useActionData()
  const location = useLocation()
  const navigation = useNavigation()
  const isSubmitting = navigation.state === "submitting"
  const loginURL = location.pathname + location.search
  // const parentRouteData = useRouteLoaderData("parentRoute")
  return (
    <Form method="post" action={loginURL} replace >
      <h2>Login Page</h2>
      <div>
        <input
          type="email"
          name="email"
          id="email"
          placeholder="email"
          autoComplete="off"
        />
      </div>
      <div>
        <input
          type="password"
          name="password"
          id="password"
          placeholder="password"
          autoComplete="off"
        />
      </div>
      <div>
        {" "}
        <input type="submit" value={isSubmitting ? "submitting..." : "login"} disabled={isSubmitting} />
      </div>
      {data && data.error && <p> {data.error} </p>}
    </Form>
  );
}

export default Login;

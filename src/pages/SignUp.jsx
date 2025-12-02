import React from 'react'
import { SIGNUP_URL, SUPABASE_API_KEY } from '../constants'
import { Form, redirect, useActionData } from 'react-router-dom'
import axios from 'axios'
import { getUser } from '../Utils/getUser'


export const signupLoader = async () => {
   const user = await getUser()
  if(user === null) {
    return null
  } else {
    return redirect("/")
  }
}

export const signupAction = async({request}) => {
    // its similar like login we will need only enmail andpasword confiorm passwoird is for just checking
    const formData = await request.formData()
    const newUser = {
      email : formData.get("email"),
      password: formData.get("password")
    }
    const confirmPassword = formData.get("confirm-password")
    if(newUser.password !== confirmPassword) {
      return {error: "password must match"}
    }

    try {
      const response = await axios.post(SIGNUP_URL,  newUser,{
         headers: { 
        apiKey : SUPABASE_API_KEY,
         "Content-Type": "application/json",
      }
      })

      const data = response.data
      if(data.identities && data.identities.length === 0) {
        return {error: "nigga already exist"}
      }
      console.log(data)
      return {message: "confrim your email and login nigga"}
    } catch (error) {
      return {error: error.message}
    }

}

function SignUp() {
  const data = useActionData()
  return (
    <Form action='/signup' method='POST'>
      <h2>SignUp Form</h2>
        <div>
          <input type="email" name='email' id='email' placeholder='email' autoComplete='off' />
        </div>
        <div>
          <input type="password" name='password' id='password' placeholder='password' autoComplete='off' />
        </div>
        <div>
          <input type="password" name='confirm-password' id='confirm-password' placeholder='confirm-password' autoComplete='off' />
        </div>
        <div>
          <input type="submit" value="Signup" />
          {data?.error && <p>{data.error} </p>}
          {data?.message && <p>{data.message} </p>}
        </div>
    </Form>
  )
}

export default SignUp
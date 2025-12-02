import { redirect, useNavigation } from "react-router-dom"
import { getUser } from "../Utils/getUser"
import axios from "axios"
import {  LOGOUT_URL, SUPABASE_API_KEY } from "../constants"
import { isTokenExpire } from "../Utils/isTakenExpire"
import { refreshToken } from "../Utils/refreshToken"

export const logoutAction =  async() => {
    // logout 
    // call logout api 
    // remove user from localstorage 
    let {access_token,expires_at} = await getUser()
    if(isTokenExpire(expires_at)) {
        console.log("nigga workig")
        access_token =  await refreshToken()
    }
    try {
    await axios.post(LOGOUT_URL,null,{
        headers: {
            apikey : SUPABASE_API_KEY,
            Authorization: `Bearer ${access_token}`,
             'Content-Type': 'application/json'
        }
    })
    } catch (error) {
        console.log(error.message)
    } finally{
  localStorage.removeItem("user")
    return redirect("/")
}
    }
  

  

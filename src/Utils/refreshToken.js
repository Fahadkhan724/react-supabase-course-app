import axios from "axios";
import {REFRESH_URL,SUPABASE_API_KEY } from "../constants";
import { getUser } from "./getUser";

export const refreshToken = async () => {
  const user = await getUser()

  const {data} = await axios.post(REFRESH_URL, {refresh_token: user.refresh_token}, {
    headers: {apikey: SUPABASE_API_KEY}
  })
  const {refresh_token,expires_at,access_token,user:{id:user_id}} = data
  localStorage.setItem("user",JSON.stringify({refresh_token,expires_at,access_token,user_id}))
  return access_token
}
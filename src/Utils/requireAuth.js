import { getUser } from "./getUser"
import { redirect } from "react-router-dom"
export const requireAtuh =  async({redirectTo}) => {
    const user = await getUser()
    if(user === null) {
    throw redirect(`/login?redirectTo=${redirectTo}`)
  
  }
}
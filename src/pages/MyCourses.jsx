import React from 'react'
import { requireAtuh } from '../Utils/requireAuth'
import { isTokenExpire } from '../Utils/isTakenExpire'
import { getUser } from '../Utils/getUser'
import { refreshToken } from '../Utils/refreshToken'
import { BASE_URL, SUPABASE_API_KEY } from '../constants'
import axios from 'axios'
import { Link, useLoaderData } from 'react-router-dom'

export const myCourseLoader = async ({request}) => {
  const pathname = new URL(request.url).pathname
await requireAtuh({redirectTo: pathname})
 let {access_token,expires_at,user_id} = await getUser()
    if(isTokenExpire(expires_at)) {
        console.log("nigga workig")
        access_token =  await refreshToken()
    }
    const subscriptionEndpoint = `${BASE_URL}rest/v1/subscriptions?user_id=eq.${user_id}&select=*`
    const {data:subscriptions} = await axios.get(subscriptionEndpoint,{
      headers: {
        Authorization: `Bearer ${access_token}`,
        apikey: SUPABASE_API_KEY
      }
    } )
    const courseNumber = subscriptions.map((course) => {
        return `"${course.course_id}"`
    }).join(",")

    const myCoursesEndpoint = `${BASE_URL}rest/v1//courses?id=in.%28${courseNumber}%29`;
     const {data:myCourses} = await axios.get(myCoursesEndpoint,{
      headers: {
        Authorization: `Bearer ${access_token}`,
        apikey: SUPABASE_API_KEY
      }
    } )

return myCourses
 
}

function MyCourses() {
  const myCourses = useLoaderData()
  return (
    <div>
      {myCourses.map((course) => {
        return <Link key={course.id} to={course.id.toString()} >
            <p> {course.name} <br /> </p>
        </Link>
      })}
    </div>
  )
}

export default MyCourses
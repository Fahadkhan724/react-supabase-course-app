import React from 'react'
import { requireAtuh } from '../Utils/requireAuth'
export const profileLoader = async ({request}) => {
  const pathname = new URL(request.url).pathname
await requireAtuh({redirectTo: pathname})
return null
}
function Profile() {
  return (
    <div>Profile</div>
  )
}

export default Profile
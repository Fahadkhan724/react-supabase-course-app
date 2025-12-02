import React from 'react'
import { requireAtuh } from '../Utils/requireAuth'
import { getUser } from '../Utils/getUser'
import { BASE_URL, SUPABASE_API_KEY } from '../constants'
import axios from 'axios'
import { useLoaderData } from 'react-router-dom'

export const myCourseVideosLoader = async ({ request, params }) => {
  const pathname = new URL(request.url).pathname
  await requireAtuh({ redirectTo: pathname })

  const { courseID } = params
  const { access_token } = await getUser()

  const modulesURL = `${BASE_URL}/rest/v1/modules?course_id=eq.${courseID}&select=*`
  const { data: modules } = await axios.get(modulesURL, {
    headers: { apikey: SUPABASE_API_KEY }
  })

  const videos = await Promise.all(
    modules.map((module) =>
      axios.get(
        `${BASE_URL}/rest/v1/videos?module_id=eq.${module.id}&select=*`,
        {
          headers: {
            apikey: SUPABASE_API_KEY,
            Authorization: `Bearer ${access_token}`,
          },
        }
      )
    )
  )

  const videosData = videos.map((video) => video.data)
  const flatVideoData = [].concat(...videosData)
  return flatVideoData
}

function normalizeVimeoUrl(url) {
  try {
    const urlObj = new URL(url)
    const id = urlObj.pathname.replace('/', '')
    return `https://player.vimeo.com/video/${id}`
  } catch {
    return url
  }
}

function MyCourseVideos({ videos }) {
  const loaderData = useLoaderData()
  const flatVideoData = videos || loaderData

  return (
    <div>
      <h1>Videos Below</h1>
      {flatVideoData.map((video) =>
        video?.vimeo_url ? (
          <iframe
            key={video.id}
            src={normalizeVimeoUrl(video.vimeo_url)}
            width="100%"
            height="450"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title={video.name}
          />
        ) : null
      )}
    </div>
  )
}

export default MyCourseVideos

import { getAccessToken } from '../auth/authStore'

export default function Profile() {
  return (
    <div className='flex flex-col gap-4 px-4  items-center justify-center w-full min-h-screen overflow-hidden '>



      <div className="bg-white p-8 rounded shadow w-96 h-full text-center overflow-hidden whitespace-break-spaces">
        <h2 className="text-xl font-semibold mb-4">
          Profile
        </h2>

        <p className="text-gray-600 mb-6 overflow-hidden flex-wrap">
          Access Token:
          <br />
          <span className="font-mono text-sm">{getAccessToken()}</span>
        </p>
      </div>



    </div>
  )
}

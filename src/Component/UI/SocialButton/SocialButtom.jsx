import { faFacebookF, faGoogle } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

export default function SocialButtom() {
  return <>
  <div className="social-button flex items-center gap-3 *:grow ">
          <button className='cursor-pointer py-2 px-4 space-x-1 border border-gray-400/30 rounded-xl hover:scale-104 transition-transform duration-300' type="button">
            <FontAwesomeIcon icon={faGoogle} className=' text-red-500' />
            <span>Google</span>
          </button>
          <button className='btn bg-blue-500  text-white ' type="button">
            <FontAwesomeIcon icon={faFacebookF} />
            <span>Facebook</span>
          </button>
        </div>
  </>
}

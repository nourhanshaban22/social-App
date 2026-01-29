import { faBell, faBookmark, faCompass, faEnvelope, faGear, faHouse, faList, faMagnifyingGlass, faPlus, faShareNodes } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link, NavLink } from 'react-router'

export default function Navbar() {
  return <>
    <nav className='bg-white shadow p-3  text-lg'>
        <div className='container mx-auto px-4 max-w-7xl flex items-center justify-between'>
          <div className='right-side flex gap-7 items-center'>
           <h1 className='' >
             <Link to="/" className='flex items-center gap-3' >
              <div className="logo w-10 h-10 bg-blue-400 text-center pt-2 rounded-xl text-white">
                  <FontAwesomeIcon icon={faShareNodes} className='text-xl' />
              </div>
            <span className='gap-3 text-xl text-black font-bold '>SocialHub</span>
            </Link>
           </h1>
           <ul className='hidden md:flex gap-7 font-semibold'>
            <li>
              <NavLink to='/' className= {({isActive}) => `${isActive && ' text-blue-400'} space-x-1.5 hover:text-blue-600 transition-colors duration-300  `}>
                <FontAwesomeIcon icon={faHouse} />
                <span >Home</span>
              </NavLink>
            </li>
            <li>
              <NavLink to='/explore' className= {({isActive}) => `${isActive && ' text-blue-400'} space-x-1.5 hover:text-blue-600 transition-colors duration-300  `}>
                <FontAwesomeIcon icon={faCompass} />
                <span>Explore</span>
              </NavLink>
            </li>
             <li>
              <NavLink to='/notifications' className= {({isActive}) => `${isActive && ' text-blue-400'} space-x-1.5 hover:text-blue-600 transition-colors duration-300 flex `}>
                <div className='relative  after:w-2 after:h-2 after:bg-red-500 after:rounded-circle after:absolute after:right-5 after:top-0 after: translate-x-0.3 after: -translate-y-0.3'><FontAwesomeIcon icon={faBell} className='' /></div>
                <span>Notifications</span>
              </NavLink>
            </li>
            <li>
              <NavLink to='/message' className= {({isActive}) => `${isActive && ' text-blue-400'} space-x-1.5 hover:text-blue-600 transition-colors duration-300 flex `}>
               
                <div className='relative  after:w-2 after:h-2 after:bg-red-500 after:rounded-circle after:absolute after:right-5 after:top-0 after: translate-x-0.5 after: -translate-y-0.5'> <FontAwesomeIcon icon={faEnvelope} /></div>
                <span>Message</span>
              </NavLink>
            </li>
           
            <li>
              <NavLink to='/seve' className= {({isActive}) => `${isActive && ' text-blue-400'} space-x-1.5 hover:text-blue-600 transition-colors duration-300  `}>
               <FontAwesomeIcon icon={faBookmark} />
                <span>Seved</span>
              </NavLink>
            </li>
           </ul>
          </div>
          <div className='left-side hidden md:flex gap-7 items-center'>
            <div className='input-search relative hidden xl:block '>
              <FontAwesomeIcon icon={faMagnifyingGlass} className='absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500' />
              <input type="text" placeholder="Search Posts, Pepole,topics ..."
              className='border border-transparent focus:outline-none focus:border-blue-400 py-0.5 px-4 bg-gray-100 rounded-full pl-11 min-w-72 transition-colors duration-300' />
            </div>
            <button className="icons-plus w-10 h-10 bg-blue-400 text-center  rounded-xl text-white hover:bg-blue-600 transition-colors duration-300">
              <FontAwesomeIcon icon={faPlus} />
            </button>
            <FontAwesomeIcon icon={faGear} className='hover:text-blue-600' />
          </div>
           <button className='text-2xl md:hidden'>
            <FontAwesomeIcon icon={faList} />
            </button>   
        </div>
    </nav>
  </>
}

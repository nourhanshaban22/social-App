import { faMessage, faImage, faBell, faUsers, faHeart, faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router'
import img from "../../assets/imags/img1.jpg"
import img2 from "../../assets/imags/img3.jpg"

export default function AuthHero({description,title}) {
  const featurs = [
    {
      icon: faMessage,
      title: "Real-Time Chat ",
      description: " Instant Messaging ",
      color: "bg-teal-400/20 text-green-300 "
    },
    {
      icon: faImage,
      title: "Share Media ",
      description: "Photos & Videos ",
      color: "bg-blue-400/20 text-blue-100 "
    },
    {
      icon: faBell,
      title: "Smart Alerts ",
      description: " Stay Updated",
      color: "bg-pink-400/20 text-pink-100 "
    },
    {
      icon: faUsers,
      title: " Communities",
      description: "Find Your trips ",
      color: "bg-teal-400/20 text-green-300 "
    }
  ]
  const stats = [
    {
      icon: faUsers,
      value: "2M+ ",
      label: "Active Users ",
     color: "bg-teal-400/20 text-green-300 "
    },
    {
      icon: faHeart,
      value: "10M+ ",
      label: "Posts Shared ",
      color: "bg-pink-400/20 text-pink-100 "
    },
    {
      icon: faMessage,
      value: "50M+ ",
      label: "Message Sent",
      color: "bg-blue-400/20 text-blue-100 "
    }
  ]
  return <>
    <div className ={`signup-hero text-white min-h-screen bg-center bg-cover flex flex-col justify-between px-10 py-6 `} style={{backgroundImage: `linear-gradient(#1447e6cc,#1447e6cc) ,url(${img2})`}}>
      <header className='pb-10'>
        <h1>
          <Link className='flex items-center gap-3 ' to={'/'}>
            <span className='size-10 text-lg font-bold flex justify-center items-center bg-white/40 border border-white/20 rounded-xl '>S</span>
            <span className='text-2xl font-bold'>SocialHub</span>
          </Link>
        </h1>
      </header>
      <div className='content space-y-6'>
        <div className="title">
          <h2 className='text-4xl font-bold max-w-96'>{title.normal} <span className='pb-3 bg-linear-to-r from-cyan-300 to-cyan-100 bg-clip-text text-transparent'>
           {title.highlited} </span> </h2>
          <p className='max-w-md'>{description}</p>
        </div>
        <section className='featurs-cards '>
          <h3 className='sr-only'>platforms Features</h3>
          <ul className='grid lg:grid-cols-2 gap-3'>
            {featurs.map((featur, index) => (
              <li key={index} className='flex items-center px-4 py-2 gap-3 bg-white/10 backdrop-blur-sm  rounded-xl border border-white/15 hover:scale-104 transition-transform duration-300'>
                <div className={`icon size-10 rounded-xl flex justify-center items-center ${featur.color}`}>
                  <FontAwesomeIcon icon={featur.icon} />
                </div>

                <div className="body-card">
                  <h4>{featur.title}</h4>
                  <span>{featur.description}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section className='pb-10'>
          <ul className='flex items-center gap-5 '>
            {
              stats.map((state,index) =>
                <li key={index}>
                  <div className={`flex items-center gap-2`}>
                    <FontAwesomeIcon icon={state.icon} color={state.color} />
                    <span className='text-xl font-bold'>{state.value}</span>
                  </div>
                  <p>{state.label}</p>
                </li>
              )
            }
          </ul>
        </section>

      </div>
      <figure className='bg-white/10 rounded-xl backdrop-blur-md border border-white/30 p-5 space-y-4 hover:bg-white/15 transition-transform duration-300'>
        <div className="rating-average text-yellow-300">
          {[...Array(5)].map((_,index) => (
            <FontAwesomeIcon key={index} icon={faStar} className='hover:scale-115 transition-transform duration-300' />
          ))}
        </div>
        <blockquote className='text-lg italic'>
          <p> "socialHub has Completly changed How i conect with frindes and
            discover new communities experince is seemless " </p>
        </blockquote>
        <figcaption className='auther flex items-center gap-3'>
          <img src={img} className='size-12 rounded-circle ' alt='' />
          <div className='info flex flex-col'>
            <cite>Alis Johans</cite> 
            <span className='text-sm text-gray-300'>Product Designer</span>
          </div>

        </figcaption>
      </figure>

    </div>
  </>
}

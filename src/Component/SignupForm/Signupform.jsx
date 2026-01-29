
import { faFacebookF, faGoogle } from '@fortawesome/free-brands-svg-icons'
import { faArrowRight, faCalendar, faEnvelope, faLock, faSpinner, faUser, faUserPlus, faVenusMars } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useFormik } from 'formik'
import * as yup from "yup"
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import Formfiled from '../UI/Formfiled/Formfiled'
import Divider from '../UI/Divider/Divider'
import SocialButtom from '../UI/SocialButton/SocialButtom'
import axios from 'axios'

export default function Signupform() {
  const [accountisexist,setaccountisexist]=useState(null)
  const navigate = useNavigate()
  async function handlesubmit(values) {
    try{
      const options={
        url:"https://linked-posts.routemisr.com/users/signup",
        method: "POST",
        data:values
      }
      const {data}= await axios.request(options)
      if (data.message == "success") {
      toast.success("Your Account has been created")
      setTimeout(() => {
        navigate('/login')
      }, 4000
      )

    }

    }
    catch(error){
      console.log(error.response.data)
      setaccountisexist(error.response.data.error)
    }
    
    

  }
  const passregex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/
  const signupschema = yup.object({
    name: yup.string().required("name is required").min(3, "name must be at least 3 character").max(14, "name can not more than 14"),
    email: yup.string().required("email is required").email("email is not valid"),
    password: yup.string().required("password is required").matches(passregex),
    rePassword: yup.string().required("password is required").oneOf([yup.ref("password")], 'Confirm password must be the same Password'),
    dateOfBirth: yup.string().required("Date of Birth is required"),
    gender: yup.string().required("Gender is required").oneOf(["female", "male"], "please select avalid gender")

  })
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: ""
    },
    validationSchema: signupschema,
    onSubmit: handlesubmit
  })
  return <>
    <div className='formsignup bg-gray-100 py-12 min-h-screen flex justify-center items-center '>
      <form className='form w-full bg-white max-w-lg mx-auto space-y-5 p-8 rounded-2xl shadow' onSubmit={formik.handleSubmit}>
        <header className='text-center'>
          <div className='flex items-center justify-center text-center space-x-2 space-y-1'>
            <span className="icon size-10 text-lg font-bold flex justify-center items-center bg-blue-500 border border-white/20 rounded-xl "><FontAwesomeIcon icon={faUserPlus} className='text-white' /></span>
            <h2 className='font-bold text-4xl'>Create Account</h2>
          </div>
          <p className='text-md'>Already have an account? <Link to={'/login'} className='text-blue-400'>Sign in here</Link> </p>
        </header>
        <SocialButtom/>
        
         <Divider text={'Or continue with email'} />
        <div className="control-form space-y-3">
         <Formfiled
         elementtype={'input'}
         inputtype={'text'}
         labeltext={'Full Name'}
         starticon={faUser}
         placeholder={'Enter Your Name'}
         id={'name'}
         name={'name'}
         value={formik.values.name}
         error={formik.errors.name}
         touched={formik.touched.name}
         onchange={formik.handleChange}
         onBlur={formik.handleBlur}
         />
          <Formfiled
         elementtype={'input'}
         inputtype={'email'}
         labeltext={'E-mail'}
         starticon={faEnvelope}
         placeholder={'name@examle.com'}
         id={'email'}
         name={'email'}
         value={formik.values.email}
         error={formik.errors.email}
         touched={formik.touched.email}
         onchange={(e)=>{
          formik.handleChange(e)
          setaccountisexist(null)
         }}
         onBlur={formik.handleBlur}
         isExistError={accountisexist}
         />
          <Formfiled
         elementtype={'input'}
         inputtype={'password'}
         labeltext={'Password'}
         starticon={faLock}
         placeholder={'Your password'}
         id={'password'}
         name={'password'}
         value={formik.values.password}
         error={formik.errors.password}
         touched={formik.touched.password}
         onchange={formik.handleChange}
         onBlur={formik.handleBlur}
         />
          <Formfiled
         elementtype={'input'}
         inputtype={'password'}
         labeltext={'Confirm Password'}
         starticon={faLock}
         placeholder={'Confirm Your password'}
         id={'rePassword'}
         name={'rePassword'}
         value={formik.values.rePassword}
         error={formik.errors.rePassword}
         touched={formik.touched.rePassword}
         onchange={formik.handleChange}
         onBlur={formik.handleBlur}
         />
          <div className='flex items-center justify-center gap-3 *:grow'>
            <Formfiled
         elementtype={'input'}
         inputtype={'date'}
         labeltext={'Date Of Birth'}
         starticon={faCalendar}
         id={'dateOfBirth'}
         name={'dateOfBirth'}
         value={formik.values.dateOfBirth}
         error={formik.errors.dateOfBirth}
         touched={formik.touched.dateOfBirth}
         onchange={formik.handleChange}
         onBlur={formik.handleBlur}
         />
            <Formfiled
         elementtype={'select'}
         labeltext={'Select Your Gender'}
         starticon={faVenusMars}
         classname={'py-2'}
         id={'gender'}
         name={'gender'}
         value={formik.values.gender}
         error={formik.errors.gender}
         touched={formik.touched.gender}
         onchange={formik.handleChange}
         onBlur={formik.handleBlur}
         option={[
          {text:"Select Your Gender"},
          {text:"Male", value:"male"},
          {text:"Female", value:"female"},
         ]}
         defaultOption={'0'}
         />

          </div>
        </div>
        <button className='btn disabled:cursor-not-allowed disabled:from-gray-500 disabled:to-gray-400 w-full py-3 bg-linear-to-r from-blue-700 to-blue-500 border-none font-bold text-white' type="submit"
          disabled={!(formik.isValid && formik.dirty) || formik.isSubmitting}
        >
          {formik.isSubmitting ? (
            <>
              <span>Creating your Account</span>
              <FontAwesomeIcon icon={faSpinner} />
            </>
          ) : (
            <>
              <span>Create Account</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </>
          )

          }

        </button>
      </form>

    </div>
  </>
}

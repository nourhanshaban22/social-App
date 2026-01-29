
import { faFacebookF, faGoogle } from '@fortawesome/free-brands-svg-icons'
import { faArrowRight, faEnvelope, faLock, faSpinner, faUserPlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useFormik } from 'formik'
import * as yup from "yup"
import { Link, useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import Formfiled from '../UI/Formfiled/Formfiled'
import Divider from '../UI/Divider/Divider'
import SocialButtom from '../UI/SocialButton/SocialButtom'
import axios from 'axios'
import { useSearchParams } from 'react-router'
import { useContext, useState } from 'react'
import { AuthContext } from '../Context/Auth.context'

export default function Loginform() {
 
  const navigate = useNavigate()

  const {token,settoken}  = useContext(AuthContext)
  console.log(token)
 
  const passregex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/
  const [wrongcredetials,setwrongcredetials] = useState(null)
  async function handlesubmit(values) {
    try{
      const options={
        url:"https://linked-posts.routemisr.com/users/signin",
        method: "POST",
        data:values
      }
      const {data}= await axios.request(options)
      if (data.message == "success") {
      settoken(data.token)
      localStorage.setItem('token',data.token)
      toast.success("Welcome Back")
      setTimeout(() => {
        navigate('/')
      }, 4000
      )

    }

    }
    catch(error){
      console.log(error.response.data)
      setwrongcredetials(error.response.data.error)
    }
  }

  const loginschema = yup.object({
    email: yup.string().required("email is required").email("email is not valid"),
    password: yup.string().required("password is required").matches(passregex),
  })
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginschema,
    onSubmit: handlesubmit
  })
  return <>
    <div className='formlogin bg-gray-100 py-12 min-h-screen flex justify-center items-center '>
      <form className='form w-full bg-white max-w-lg mx-auto space-y-5 p-8 rounded-2xl shadow' onSubmit={formik.handleSubmit}>
        <header className='text-center'>
          <div className='flex items-center justify-center text-center space-x-2 space-y-1'>
            <span className="icon size-10 text-lg font-bold flex justify-center items-center bg-blue-500 border border-white/20 rounded-xl "><FontAwesomeIcon icon={faUserPlus} className='text-white' /></span>
            <h2 className='font-bold text-4xl'>Login</h2>
          </div>
          <p className='text-md'>Do not have an account? <Link to={'/signup'} className='text-blue-400'>signup here</Link> </p>
        </header>
        <SocialButtom/>
        
         <Divider text={'Or continue with email'} />
        <div className="control-form space-y-3">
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
         }}
         onBlur={formik.handleBlur}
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
        </div>

        { wrongcredetials &&( <div className=' text-red-500 -mt-3 '> *{wrongcredetials} </div>)}
        <button className='btn disabled:cursor-not-allowed disabled:from-gray-500 disabled:to-gray-400 w-full py-3 bg-linear-to-r from-blue-700 to-blue-500 border-none font-bold text-white' type="submit"
          disabled={!(formik.isValid && formik.dirty) || formik.isSubmitting}
        >
          {formik.isSubmitting ? (
            <>
              <span>Sign in</span>
              <FontAwesomeIcon icon={faSpinner} />
            </>
          ) : (
            <>
              <span>Sign in</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </>
          )

          }

        </button>
      </form>

    </div>
  </>
}

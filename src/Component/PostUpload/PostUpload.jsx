import React, { useContext, useState } from 'react'
import img from "../../assets/imags/img3.jpg"
import Formfiled from '../UI/Formfiled/Formfiled'
import { faImage, faLightbulb, faPaperPlane, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { AuthContext } from '../Context/Auth.context'
import { useFormik } from 'formik'
import * as yup from "yup"
import { toast } from 'react-toastify'
import axios from 'axios'
import { useQueryClient } from "@tanstack/react-query"

export default function PostUpload() {

    const { token } = useContext(AuthContext)
   const [previewimg,setpreviewimg]= useState(null)
   const queryClient = useQueryClient()
    function handelimagechange(e) {
     const file = e.target.files[0];
     formik.setFieldValue("image", file);
    formik.setFieldTouched("image", true);
    const url=URL.createObjectURL(file)
    setpreviewimg(url)
    
   }
    const validationSchema = yup.object({

        body: yup
            .string()
            .required("Caption is required")
            .min(2, 'Caption can not be less than 2 characters')
            .max(500, 'Caption can not be more than 500 characters'),

        image: yup
            .mixed()
            .nullable()
            .test('filesize', 'file is too large (max:5MB)', (file) => {
                if (!file) return true;
                return file.size < 5 * 1024 * 1024;
            })
            .test('filetype', 'only image files are allowed', (file) => {
                if (!file) return true
                const supporttype = ['image/jpg'
                    , 'image/png'
                    , 'image/jpeg'
                    , 'image/gif'];
                return supporttype.includes(file.type)
            })
    })


    async function handelsubmit(values) {

     try {
        const formData= new FormData();
        formData.append('body',values.body);
        if(values.image){
            formData.append('image', values.image)
        }
    const options={
      url:"https://linked-posts.routemisr.com/posts",
      method:"Post",
      headers:{
        token
      },
      data:formData,
    }
    const {data}= await axios.request(options)
    console.log(data)
    if(data.message == 'success'){
        toast.success('post created successfully')
        formik.resetForm()
        setpreviewimg(null)
        // هنا بعت اجيب كل البوستات تاني علشان اللي ضفته في الاخر يظهر
        queryClient.invalidateQueries(["posts"])
    }
  } catch (error) {
    toast.error('faild created successfully')
     console.log(error)
  }
  
    }
    const formik = useFormik({
        initialValues: {
            body: '',
            image: null
        },
        validationSchema,
        onSubmit: handelsubmit
    })

    return <>
        <section className='pt-2'>
            <form className='container max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-5 ' onSubmit={formik.handleSubmit}>
                <header className='flex items-center gap-2'>
                    <div className='avatar rounded-full border-2 border-blue-300/20'>
                        <img src={img} alt=""
                            className='size-10 rounded-full'
                        />

                    </div>
                    <div className='auther '>
                        <h2 className='font-semibold'>Create Post</h2>
                        <p className='text-gray-500 text-sm '>Share Your Thoughtes With World</p>
                    </div>
                </header>
                <Formfiled inputtype='textarea'
                    starticon={faLightbulb}
                    placeholder={`What's on Your mind?`}
                    classname={'min-h-15'}
                    value={formik.values.body}
                    name={'body'}
                    id={'body'}
                    onchange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    touched={formik.touched.body}
                    error={formik.errors.body}
                />
                  {previewimg && <div className='preview relative'>
                    <img src={previewimg} alt="" 
                     className='w-full rounded-2xl aspect-video object-cover mb-5'
                    />
                    <button type='button' 
                    onClick={()=>{
                        setpreviewimg(null)
                        formik.setFieldValue('image',null)
                    }}
                     className='size-6 text-white rounded-full flex justify-center items-center absolute top-4 right-4 bg-red-500 hover:bg-red-600 duration-200 transition-colors'>
                        <FontAwesomeIcon icon={faXmark}/>
                    </button>

                  </div>}
                <div className='py-3 border-t border-gray-400/20 flex justify-between items-center rounded-md text-gray-600'>
                    <button className='' type='button'>
                        <label htmlFor='image' className='btn rounded-md  cursor-pointer '>
                            <div className='space-x-1 ' >
                                <FontAwesomeIcon className='text-blue-400' icon={faImage} />
                                <span className='text-gray-500'>Upload a Photo</span>
                            </div>
                        </label>
                        <input
                            type="file"
                            id="image"
                            name="image"
                            className="hidden"
                            onChange={handelimagechange}
                            onBlur={formik.handleBlur}
                            error={formik.errors.image}
                        />
                        {formik.touched.image && formik.errors.image && (
                                <p className="text-red-500 text-sm mt-1">
                                    {formik.errors.image}
                                </p>
                            )}
                    </button>

                    <button type='submit' className=' hover:scale-105 transition-transform duration-200 gap-3 bg-linear-to-r border-none from-blue-600 to-blue-400 text-white px-3 py-2 rounded-md shadow cursor-pointer '>
                        <span>Post</span>
                        <FontAwesomeIcon icon={faPaperPlane} />
                    </button>
                </div>
            </form>

        </section>
    </>
}

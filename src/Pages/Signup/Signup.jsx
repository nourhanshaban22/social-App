
import Signupform from '../../Component/SignupForm/Signupform'
import AuthHero from '../../Component/AuthHero/AuthHero'

export default function Signup() {
  return <>
  <main>
    <div className='grid lg:grid-cols-2'>
      
    <AuthHero title={{normal:'Connect with ',highlited:' Amazing people'}} description={'Join Million of Users Sharing Moments, ideas and building meaningful connections every day '} />
      
    <Signupform/>
    </div>
  </main>
    
  </>
}
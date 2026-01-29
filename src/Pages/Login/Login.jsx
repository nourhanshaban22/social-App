
import Signupform from '../../Component/SignupForm/Signupform'
import Loginform from '../../Component/LoginForm/Loginform'
import AuthHero from '../../Component/AuthHero/AuthHero'
export default function Login() {
  return <>
   <main>
     <div className='grid lg:grid-cols-2'>
       
     <AuthHero title={{normal:'Welcom Back ',highlited:' to Socia App'}}
      description={'Signin to connect People all over the world '} />
       
     <Loginform/>
     </div>
   </main>
     
   </>
}

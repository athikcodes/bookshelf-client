import React, { use } from 'react';
import { AuthContext } from '../../context/AuthContext';
import Swal from 'sweetalert2';
import { Link } from 'react-router';
import signInLottie from '../../assets/Animation.json.json'
import Lottie from 'lottie-react';
import SocialLogin from '../../Shared/SocialLogin';
const SignIn = () => {
    const {signUser}=use(AuthContext)
    const{user,setUser}=use(AuthContext)
    console.log(user)

    const handleSignIn = e=>{
        e.preventDefault()
        const email=e.target.email.value;
        const password = e.target.password.value;
        console.log(email,password)

        signUser(email,password)
        .then((userCredential) => {
                
                const currentUser = userCredential.user;
                setUser(currentUser)
                if(currentUser.email){
                    Swal.fire({
                    title: "Login completed",
                    icon: "success",
                    draggable: true
                    });
                                    }
                
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.log(errorCode,errorMessage)
            });
    }
    return (
        <div>
            <div className='flex items-center justify-center'>
            <Lottie style={{width:"200px"}} animationData={signInLottie}></Lottie>
            </div>
            <div className="flex m-auto mt-6 flex-col max-w-md p-6 rounded-md sm:p-10 bg-black text-white">
                 
            <div className="mb-8 text-center">
                <h1 className="my-3 text-4xl font-bold">Sign in</h1>
                <p className="text-sm dark:text-gray-600">Sign in to access your account</p>
            </div>
            <form onSubmit={handleSignIn} className="space-y-12">
                <div className="space-y-4">
                    <div>
                        <label htmlFor="email" className="block mb-2 text-sm">Email address</label>
                        <input type="email" name="email" id="email" placeholder="athik@hossain.com" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800" />
                    </div>
                    <div>
                        <div className="flex justify-between mb-2">
                            <label htmlFor="password" className="text-sm">Password</label>
                            <a rel="noopener noreferrer" href="#" className="text-xs hover:underline dark:text-gray-600">Forgot password?</a>
                        </div>
                        <input type="password" name="password" id="password" placeholder="*****" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800" />
                    </div>
                </div>
                <div className="space-y-2">
                    <div>
                        <button type="submit" className="w-full px-8 py-3 font-semibold rounded-md dark:bg-violet-600 dark:text-gray-50 cursor-pointer">Sign in</button>
                    </div>
                    <p className="px-6 text-sm text-center dark:text-gray-600">Don't have an account yet?
                        <Link to='/signUp' className="hover:underline dark:text-violet-600 text-blue-500"> Sign up</Link>.
                    </p>
                </div>
                <SocialLogin></SocialLogin>
            </form>
        
        </div>
            
        </div>
    );
};

export default SignIn;
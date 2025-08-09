import React, { use } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../context/AuthContext';
import { auth } from '../../firebase/firebase.init';
import Swal from 'sweetalert2';
import SocialLogin from '../../Shared/SocialLogin';

const SignUp = () => {
    const {createUser} = use(AuthContext)
    const { setUser}=use(AuthContext)
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from || '/' ;

    const handleSubmit=e=> {
        e.preventDefault();
        const name = e.target.name.value;
        const photoUrl = e.target.photoUrl.value;
        const email = e.target.email.value;
        const password= e.target.password.value;
        console.log(name,photoUrl,email,password);

        if (
            password.length < 6 ||
            !/[A-Z]/.test(password) ||
            !/[a-z]/.test(password) ||
            !/[!@#$%^&*(),.?":{}|<>]/.test(password)
            ) {
            Swal.fire({
                title: "Invalid Password",
                text: "Min 6 character, 1 uppercase, 1 lowercase & 1 symbol needed.",
                icon: "error"
            });
            return;
            }

        createUser(email,password)
        .then((userCredential) => {
            // Signed up 
            const currentUser = userCredential.user;
            setUser(currentUser)
            if(currentUser.accessToken){
                Swal.fire({
                title: "Oww great signup successfully",
                icon: "success",
                draggable: true
                });
                navigate(from)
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
            <div className="flex m-auto mt-6 flex-col max-w-md p-6 rounded-md sm:p-10 bg-black text-white">
            <div className="mb-8 text-center">
                <h1 className="my-3 text-4xl font-bold">Sign up</h1>
                <p className="text-sm dark:text-gray-600">Sign up a new account</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-12">
                <div className="space-y-4">
                    <div>
                        <label htmlFor="text" className="block mb-2 text-sm">Name</label>
                        <input type="text" name="name" id="name" placeholder="Enter Name" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800" />
                    </div>
                    <div>
                        <label htmlFor="text" className="block mb-2 text-sm">PhotoUrl</label>
                        <input type="text" name="photoUrl" id="photoUrl" placeholder="Write photoUrl" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block mb-2 text-sm">Email address</label>
                        <input type="email" name="email" id="email" placeholder="Your Email here" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800" />
                    </div>
                    <div>
                        <div className="flex justify-between mb-2">
                            <label htmlFor="password" className="text-sm">Password</label>
                            
                        </div>
                        <input type="password" name="password" id="password" placeholder="*****" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800" />
                    </div>
                </div>
                <div>
                    <div className='-mt-4'>
                        <button type="submit" className="w-full px-8 py-3 font-semibold rounded-md bg-violet-600 dark:text-gray-50 cursor-pointer">Sign up</button>
                    </div>
                    <p className="px-6 text-sm text-center dark:text-gray-600 mt-1">Already have an account?
                        <Link to='/signin' className="text-sm font-bold text-blue-400 ml-1 cursor-pointer"> Sign in</Link>.
                    </p>
                </div>
            </form>
            <SocialLogin></SocialLogin>
        </div>
        </div>
    );
};

export default SignUp;
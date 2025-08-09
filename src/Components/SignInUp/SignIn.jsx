import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import Swal from 'sweetalert2';
import { Link, useLocation, useNavigate } from 'react-router';
import SocialLogin from '../../Shared/SocialLogin';

const SignIn = () => {
    const { signUser, setLoading, setUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from || '/';

    const handleSignIn = e => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        setLoading(true);  // loading চালু

        signUser(email, password)
            .then((userCredential) => {
                setLoading(false);  
                const currentUser = userCredential.user;
                setUser(currentUser);
                Swal.fire({
                    title: "Login successfully",
                    icon: "success",
                    draggable: true
                });
                navigate(from);
            })
            .catch((error) => {
                setLoading(false);  
                Swal.fire({
                    title: "Login Failed!",
                    text: error.message,
                    icon: "error",
                    confirmButtonText: "Try Again"
                });
            });
    };

    return (
        <div>
            <div className="flex m-auto mt-6 flex-col max-w-md p-6 rounded-md sm:p-10 bg-black text-white">
                <div className="mb-8 text-center">
                    <h1 className="my-3 text-4xl font-bold">Sign in</h1>
                    <p className="text-sm dark:text-gray-600">Sign in to access your account</p>
                </div>
                <form onSubmit={handleSignIn} className="space-y-12">
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="email" className="block mb-2 text-sm">Email address</label>
                            <input
                                type="email"
                                name="email"
                                id="email"
                                placeholder="Your Email Here"
                                className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800"
                                required
                            />
                        </div>
                        <div className='mt-5'>
                            <label htmlFor="password" className="block mb-2 text-sm">Password</label>
                            <input
                                type="password"
                                name="password"
                                id="password"
                                placeholder="*****"
                                className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800"
                                required
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div>
                            <button
                                type="submit"
                                className="w-full px-8 py-3 font-semibold rounded-md bg-violet-600 text-gray-100 cursor-pointer"
                            >
                                Sign in
                            </button>
                        </div>
                        <p className="px-6 text-sm text-center dark:text-gray-600">
                            Don't have an account yet?
                            <Link to='/signUp' className="text-sm font-bold text-blue-400 ml-1"> Sign Up</Link>
                        </p>
                    </div>
                    <SocialLogin />
                </form>
            </div>
        </div>
    );
};

export default SignIn;

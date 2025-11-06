import { Link } from "react-router-dom";
import {  useState } from "react";
import { useDispatch } from "react-redux";
import { loginUser, signupUser } from "../redux/middlewares/user/authMiddlwares";
import { loginAdmin } from "../redux/middlewares/admin/authMiddlwares";


function Login({ isAdmin }) {

    
    const dispatch = useDispatch();
    
    const [login, setLogin] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        
    })
    
    const [errors, setErrors] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    })

    function handleSubmit(e) {
        e.preventDefault();
        const {
            name,
            email,
            password,
            confirmPassword
        } = formData;
        if (login) {
            if (!email.trim() || !password.trim()) {
                setErrors({
                    ...errors,
                    email: !email.trim() ? 'field is requred!' : '',
                    password: !password.trim() ? 'field is required!' : ''
                });
                return;
            }

            if (isAdmin) {
                dispatch(loginAdmin(formData));
                return;
            }

            dispatch(loginUser(formData));
        } else {

            if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
                setErrors({
                    ...formData,
                    name: !name.trim() ? 'field is required' : '',
                    email: !email.trim() ? 'field is required' : '',
                    password: !password.trim() ? 'field is required' : '',
                    confirmPassword: !confirmPassword.trim() ? 'field is required' : ''
                })
                return;
            }

            if (password.length <= 4) {
                setErrors({ ...errors, password: 'it is too short! minimum 8 characters' });
                return;
            }

            if (password !== confirmPassword) {
                setErrors({ ...errors, confirmPassword: 'Passwords are not same!' })
                return;
            }

            dispatch(signupUser(formData));
        }
    }

    function handleInput(e) {
        const value = e.target.value.trim();

        if (!value) {
            setErrors({ ...errors, [e.target.name]: `*${e.target.name} is required!` });
        } else {
            setErrors({ ...errors, [e.target.name]: '' });
        }
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }
    return (
        <div className="bg-[#1d2438] w-full h-screen flex justify-center items-center">
            <div className="bg-blue-100 w-fit flex flex-col items-center px-10 py-10 space-y-8 rounded-sm">

                <h1 className="font-black text-3xl ">{isAdmin ? 'Admin panel' : login ? 'Login' : 'Signup'}</h1>
                <div className="flex flex-col space-y-3 w-70">
                    {!login &&
                        <div className="flex flex-col w-70">

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter Your Name"
                                value={formData.name}
                                onChange={handleInput}
                                className={`bg-blue-200 py-1 rounded px-5 focus:outline-none 
                                    ${errors.name ? "border border-red-500" : "border border-gray-300 focus:border-blue-400"}`}
                            />
                            {errors.name && (
                                <p className="text-red-500 text-sm ps-2">{errors.name}</p>
                            )}
                        </div>
                    }
                    <div className="flex flex-col w-70">
                        <input
                            type="text"
                            placeholder="Enter Your Email"
                            value={FormData.email}
                            name="email"
                            onChange={handleInput}
                            className={`bg-blue-200 py-1 rounded px-5 focus:outline-none 
                                    ${errors.email ? "border border-red-500" : "border border-gray-300 focus:border-blue-400"}`}

                        />

                        {errors.email && (
                            <p className="text-red-500 text-sm ps-2">{errors.email}</p>
                        )}
                    </div>
                    <div className="flex flex-col w-70">
                        <input
                            type="password"
                            placeholder="Enter Your Password"
                            value={formData.password}
                            name="password"
                            onChange={handleInput}
                            className={`bg-blue-200 py-1 rounded px-5 focus:outline-none 
                                    ${errors.password ? "border border-red-500" : "border border-gray-300 focus:border-blue-400"}`}
                        />
                        {errors.password && (
                            <p className="text-red-500 text-sm ps-2">{errors.password}</p>
                        )}
                    </div >
                    {!login &&
                        <div className="flex flex-col w-70">
                            <input type="password"
                                placeholder="Confirm the Password"
                                value={formData.confirmPassword}
                                name="confirmPassword"
                                onChange={handleInput}
                                className={`bg-blue-200 py-1 rounded px-5 focus:outline-none 
                                        ${errors.confirmPassword ? "border border-red-500" : "border border-gray-300 focus:border-blue-400"}`}
                            />
                            {errors.confirmPassword && (
                                <p className="text-red-500 text-sm ps-2">{errors.confirmPassword}</p>
                            )}
                        </div>
                    }
                </div>
                <button
                    className="bg-blue-600 text-white py-2 px-4 rounded-md cursor-pointer hover:bg-blue-500"
                    onClick={handleSubmit}
                >{!login ? 'Signup' : 'Login'}</button>

                {!isAdmin && <Link
                    onClick={() => setLogin(prev => !prev)}
                    className="text-sm hover:underline text-blue-400"
                >{!login ?
                    <>Already have an account ? <span className="underline">Login</span></>
                    : <>Create new Account ? <span className="underline">Signup</span></>
                    }
                </Link>}
            </div>
        </div>
    )
}

export default Login;
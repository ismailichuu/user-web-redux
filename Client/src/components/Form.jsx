import { ArrowBigLeft, FilePenLine } from "lucide-react";
import { useEffect, useState } from "react"
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom"
import { addUser, editUser } from "../redux/middlewares/admin/manageUser";


function Form({ user }) {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [preview, setPreview] = useState();

    const [formData, setFormData] = useState({
        id: '',
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        contact: '',
        image: '',
    })

    useEffect(() => {
        
        if (user) {
            setFormData({
                id: user._id || '',
                name: user.name || '',
                email: user.email || '',
                password: '',
                confirmPassword: '',
                contact: user.contact || '',
                image: user.image || '',
            });
        }
    }, [user]);
    const [errors, setErrors] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        contact: '',
        image: '',
    })

    function handleChange(e) {
        const { name, value, files } = e.target;

        if (name === 'image' && files && files[0]) {
            setFormData(prev => ({ ...prev, image: files[0] }));
            setPreview(URL.createObjectURL(files[0]));
        } else {

            if (!value.trim() && name !== 'contact') {
                setErrors({ ...errors, [name]: `*${name} is required` })
            } else {
                setErrors({ ...errors, [name]: '' })
            }
            setFormData({ ...formData, [name]: value })
        }

    }

    async function handleSubmit(e) {
        e.preventDefault();

        const {
            name,
            email,
            password,
            confirmPassword,
            contact
        } = formData;

        if (!user) {

            if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
                setErrors({
                    name: !name.trim() ? '*name can\'t be empty' : '',
                    email: !email.trim() ? '*email can\'t be empty' : '',
                    password: !password.trim() ? '*password can\'t be empty' : '',
                    confirmPassword: !confirmPassword.trim() ? '*Confirm password can\'t be empty' : ''
                })
                return;
            }

            if (password.length <= 5) {
                setErrors({
                    ...errors,
                    password: 'password is too weak'
                })
                return;
            }

            if (password !== confirmPassword) {
                setErrors({
                    ...errors,
                    confirmPassword: 'passwords do not match'
                })

                return;
            }

            if (contact && contact.length !== 10) {
                setErrors({
                    ...errors,
                    contact: 'Not a valid number',
                })

                return;
            }
        } else {
            if (!name.trim() || !email.trim()) {
                setErrors({
                    ...errors,
                    name: !name.trim() ? '*name can\'t be empty' : '',
                    email: !email.trim() ? '*email can\'t be empty' : '',
                })
                return;
            }
        }

        if (!email.includes('@')) {
            setErrors({
                ...errors,
                email: 'give a valid email',
            })
            return;
        }

        setErrors({
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
            contact: '',
            image: '',
        })

        if (user) {
            try {
                await dispatch(editUser(formData)).unwrap();
                navigate('/admin', { replace: true });
                setFormData({
                    name: '',
                    email: '',
                    password: '',
                    confirmPassword: '',
                    contact: '',
                    image: null,
                });
            } catch (err) {
                console.error('Edit failed:', err);
                setErrors(prev => ({ ...prev, email: err}));
            }

        } else {
            dispatch(addUser(formData));

            setFormData({
                name: '',
                email: '',
                password: '',
                confirmPassword: '',
                contact: '',
                image: null,
            })
        }



    }

    return (
        <div className="min-h-screen flex justify-center items-center bg-gray-100">
            <button
                className='absolute top-4 left-4 bg-white hover:bg-gray-200 p-2 rounded-full transition-all shadow-md'
                onClick={() => navigate(-1)}
            >
                <ArrowBigLeft className='cursor-pointer text-blue-600' size={24} />
            </button>
            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-md rounded-2xl p-8 w-96 space-y-4"
            >
                <h2 className="text-2xl font-semibold text-center text-gray-800">
                    {user ? 'Edit ' : 'Add '}User Form
                </h2>

                {/* Name Field */}
                <div>
                    <label className="block text-gray-700 mb-1">Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full border ${errors.name ? "border-red-500" : "border-gray-300"
                            } rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                    {errors.name && (
                        <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                </div>

                {/* Email Field */}
                <div>
                    <label className="block text-gray-700 mb-1">Email</label>
                    <input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full border ${errors.email ? "border-red-500" : "border-gray-300"
                            } rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                    {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                </div>

                <div>
                    <label className="block text-gray-700 mb-1">Contact</label>
                    <input
                        name="contact"
                        value={formData.contact}
                        onChange={handleChange}
                        className={`w-full border ${errors.contact ? "border-red-500" : "border-gray-300"
                            } rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                    {errors.contact && (
                        <p className="text-red-500 text-sm mt-1">{errors.contact}</p>
                    )}
                </div>

                {/* Password Field */}
                {!user &&
                    <>
                        <div>
                            <label className="block text-gray-700 mb-1">Password</label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className={`w-full border ${errors.password ? "border-red-500" : "border-gray-300"
                                    } rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500`}
                            />
                            {errors.password && (
                                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-gray-700 mb-1">Confirm Password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className={`w-full border ${errors.confirmPassword ? "border-red-500" : "border-gray-300"
                                    } rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500`}
                            />
                            {errors.confirmPassword && (
                                <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
                            )}
                        </div>

                    </>
                }
                {user &&
                    <>
                        <div className="relative inline-block">
                            <img
                                src={preview ? preview :
                                    user?.image
                                        ? `${import.meta.env.VITE_API_BASE_URL}/uploads/${user.image}`
                                        : '/default-avatar.png'
                                }
                                alt="User"
                                className="w-40 h-40 rounded-full border-4 border-white shadow-xl object-cover"
                            />

                            <label className="absolute bottom-2 right-2 bg-white cursor-pointer hover:bg-gray-100 p-3 rounded-full shadow-lg transition-all transform hover:scale-110">
                                <FilePenLine className="text-blue-600" size={20} />
                                <input
                                    type="file"
                                    name="image"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleChange}
                                />
                            </label>
                        </div>

                    </>
                }

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition"
                >
                    {user ? 'Edit' : 'Add'}
                </button>
            </form>
        </div>
    )
}

export default Form;
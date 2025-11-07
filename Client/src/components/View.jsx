import userIcon from '../assets/user-icon.png';
import { FilePenLine, ArrowBigLeft, Check, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setData } from '../redux/slices/authSlice';
import { fetchUserDetails } from '../redux/middlewares/user/fetchUserMiddlwares';
import { updateUserDetails } from '../redux/middlewares/user/updateUserMiddlware';

function View() {
    const dispatch = useDispatch();
    const [errors, setErrors] = useState({
        name: '',
        email: '',
        contact: '',
        image: '',
    })

    useEffect(() => {
        dispatch(fetchUserDetails());
    }, [dispatch])

    const [edit, setEdit] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        contact: '',
        image: '',
    });
    const [preview, setPreview] = useState(null);
    const navigate = useNavigate();

    const user = useSelector(state => state.auth?.user);

    const year = user ? new Date(user.createdAt).getFullYear() : '';

    const handleEdit = () => {
        setFormData({
            name: user.name,
            email: user.email,
            contact: user.contact || '',
            image: null,
        });
        setPreview(null);
        setEdit(true);
    };

    const handleChange = (e) => {
        const { name, value, files } = e.target;

        if (files && files[0].type !== 'image/jpeg' && files[0].type !== 'image/png') {
            setErrors({ ...errors, image: 'only jpeg and png image files are allowed' });

            setTimeout(() => {
                setErrors({ ...errors, image: '' });
            }, 6000);
            return;
        }

        if (name === 'image' && files && files[0]) {
            setFormData(prev => ({ ...prev, image: files[0] }));
            setPreview(URL.createObjectURL(files[0]));
        } else {
            if (!value && name !== 'contact') {
                setErrors({ ...errors, [name]: `${name} can't be empty` });
            } else {
                setErrors({ ...errors, [name]: `` });
            }

            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleCancel = () => {
        setEdit(false);
        setFormData({});
        setPreview(null);
    };

    const handleSave = () => {
        if (!formData.name || !formData.email) {
            setErrors({
                ...errors,
                name: !formData.name ? 'name can\'t be empty' : '',
                email: !formData.email ? 'email can\'t be empty' : ''
            })
            return;
        }

        if (!formData.email.includes('@')) {
            setErrors({
                ...errors,
                email: 'Not a valid email'
            })
            return;
        }

        if (formData.contact && formData.contact.length !== 10) {
            setErrors({
                ...errors,
                contact: 'Not valid Contact Number'
            })
            return;
        }

        const formDataToSend = new FormData();
        formDataToSend.append('name', formData.name);
        formDataToSend.append('email', formData.email);
        formDataToSend.append('contact', formData.contact);
        if (formData.image) formDataToSend.append('image', formData.image);

        dispatch(updateUserDetails(formDataToSend))
            .unwrap()
            .then(data => {
                dispatch(setData(data.user));
                setEdit(false);
            })
            .catch(err => {
                if(err === 'Token verification failed') return;
                setErrors({ ...errors, email: err });
            });
    };

    if (!user) {
        return (
            <div className="flex justify-center items-center h-screen bg-[#1d2438]">
                <p className="text-white">Loading user details...</p>
            </div>
        );
    }

    return (
        <div className='flex justify-center items-center min-h-screen bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 p-4'>
            <div className='flex flex-col md:flex-row bg-white rounded-2xl shadow-2xl overflow-hidden max-w-4xl w-full'>

                {/* Left Panel - Profile Image Section */}
                <div className='bg-gradient-to-br from-blue-600 to-blue-700 flex flex-col items-center p-8 md:w-80 relative'>
                    <button
                        className='absolute top-4 left-4 bg-white hover:bg-gray-100 p-2 rounded-full transition-all shadow-md'
                        onClick={() => navigate(-1)}
                    >
                        <ArrowBigLeft className='cursor-pointer text-blue-600' size={24} />
                    </button>

                    <div className='mt-8 mb-4'>
                        {errors.image && (
                            <p className='text-sm text-red-200 bg-red-500 bg-opacity-30 px-3 py-1 rounded mb-2 text-center'>
                                {errors.image}
                            </p>
                        )}

                        <div className='relative group'>
                            <img
                                src={preview ? preview : user?.image ? `${import.meta.env.VITE_API_BASE_URL}/uploads/${user.image}` : userIcon}
                                alt="User"
                                className="w-40 h-40 rounded-full border-4 border-white shadow-xl object-cover"
                            />
                            {edit && (
                                <label className='absolute bottom-2 right-2 cursor-pointer bg-white hover:bg-gray-100 p-3 rounded-full shadow-lg transition-all transform hover:scale-110'>
                                    <FilePenLine className='text-blue-600' size={20} />
                                    <input
                                        type='file'
                                        name='image'
                                        accept='image/*'
                                        className='hidden'
                                        onChange={handleChange}
                                    />
                                </label>
                            )}
                        </div>
                    </div>

                    {!edit ? (
                        <h3 className='text-white text-2xl font-bold text-center mt-4'>{user.name}</h3>
                    ) : (
                        <div className='w-full mt-4'>
                            <input
                                type='text'
                                name='name'
                                value={formData.name}
                                onChange={handleChange}
                                placeholder='Enter name'
                                className={`rounded-lg px-4 py-2 w-full text-center font-semibold ${errors.name ? 'border-2 border-red-300' : 'border border-gray-300'
                                    }`}
                            />
                            {errors.name && (
                                <p className='text-sm text-red-200 mt-2 text-center bg-red-500 bg-opacity-30 px-2 py-1 rounded'>
                                    {errors.name}
                                </p>
                            )}
                        </div>
                    )}

                    {!edit && (
                        <button
                            className='mt-6 bg-white hover:bg-gray-100 p-3 rounded-full shadow-lg transition-all transform hover:scale-110'
                            onClick={handleEdit}
                        >
                            <FilePenLine className='text-blue-600 cursor-pointer' size={20} />
                        </button>
                    )}
                </div>

                {/* Right Panel - User Details Section */}
                <div className='flex flex-col justify-center p-8 md:p-12 flex-1 bg-gray-50'>
                    <h2 className='text-3xl font-bold text-gray-800 mb-8'>Profile Details</h2>

                    {!edit ? (
                        <div className='space-y-6'>
                            <div className='bg-white p-4 rounded-lg shadow-sm border border-gray-200'>
                                <label className='text-sm font-semibold text-gray-500 uppercase tracking-wide'>Email</label>
                                <p className='text-lg text-gray-800 mt-1'>{user.email}</p>
                            </div>

                            <div className='bg-white p-4 rounded-lg shadow-sm border border-gray-200'>
                                <label className='text-sm font-semibold text-gray-500 uppercase tracking-wide'>Phone</label>
                                <p className='text-lg text-gray-800 mt-1'>{user.contact || 'Not provided'}</p>
                            </div>
                        </div>
                    ) : (
                        <div className='space-y-6'>
                            <div>
                                <label className='text-sm font-semibold text-gray-700 mb-2 block'>Email Address</label>
                                <input
                                    type='email'
                                    name='email'
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder='Enter email'
                                    className={`rounded-lg px-4 py-3 w-full border ${errors.email ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-white'
                                        } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                />
                                {errors.email && (
                                    <p className='text-sm text-red-600 mt-1'>{errors.email}</p>
                                )}
                            </div>

                            <div>
                                <label className='text-sm font-semibold text-gray-700 mb-2 block'>Phone Number</label>
                                <input
                                    type='text'
                                    name='contact'
                                    value={formData.contact}
                                    onChange={handleChange}
                                    placeholder='Enter phone number'
                                    className={`rounded-lg px-4 py-3 w-full border ${errors.contact ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-white'
                                        } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                />
                                {errors.contact && (
                                    <p className='text-sm text-red-600 mt-1'>{errors.contact}</p>
                                )}
                            </div>
                        </div>
                    )}

                    <div className='mt-8 pt-6 border-t border-gray-300 space-y-3'>
                        <div className='flex justify-between items-center'>
                            <span className='text-sm text-gray-600 font-medium'>Last Updated</span>
                            <span className='text-sm text-gray-800'>
                                {new Date(user.updatedAt).toLocaleDateString('en-GB', {
                                    day: '2-digit',
                                    month: '2-digit',
                                    year: '2-digit'
                                })}
                            </span>
                        </div>
                        <div className='flex justify-between items-center'>
                            <span className='text-sm text-gray-600 font-medium'>Member Since</span>
                            <span className='text-sm text-gray-800'>{year}</span>
                        </div>
                    </div>

                    {edit && (
                        <div className='flex space-x-4 mt-8'>
                            <button
                                onClick={handleSave}
                                className='cursor-pointer bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg flex items-center justify-center space-x-2 flex-1 font-semibold shadow-md transition-all transform hover:scale-105'
                            >
                                <Check size={20} /> <span>Save Changes</span>
                            </button>
                            <button
                                onClick={handleCancel}
                                className='cursor-pointer bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg flex items-center justify-center space-x-2 flex-1 font-semibold shadow-md transition-all transform hover:scale-105'
                            >
                                <X size={20} /> <span>Cancel</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default View;

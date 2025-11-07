import backgroundUser from '../../assets/background-user.jpg';
import userIcon from '../../assets/user-icon.png';
import { NavLink } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { fetchUserDetails } from '../../redux/middlewares/user/fetchUserMiddlwares';

function Home() {
    const { user } = useSelector(state => state.auth);
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchUserDetails());
    }, [dispatch])
    return (
        <div
            className="w-full h-screen bg-center relative bg-cover"
            style={{ backgroundImage: `url(${backgroundUser})` }}
        >
            <div className='absolute w-full z-20'>

                <Navbar />
            </div>
            <div
                className="absolute inset-0 bg-black/50 pointer-events-none z-10"
            >
            </div>


            <div
                className="relative z-10 text-white flex justify-center items-center h-screen"
            >
                <div className='flex flex-col justify-center space-y-3'>
                    <img
                        src={user ? `${import.meta.env.VITE_API_BASE_URL}/uploads/${user.image}` : userIcon}
                        alt=""
                        className='w-30'
                    />
                    <p>{user.name}</p>
                    <NavLink
                        className='flex justify-center border bg-gray-200 text-black rounded-sm text-md cursor-pointer hover:bg-gray-300'
                        to={'/view'}
                    >View Profile</NavLink>
                </div>

            </div>

        </div>
    )
}

export default Home;
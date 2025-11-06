import backgroundUser from '../../assets/background-user.jpg';
import userIcon from '../../assets/user-icon.png';
import { NavLink } from 'react-router-dom';
import Navbar from '../../components/Navbar';

function Home() {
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
                        src={userIcon}
                        alt=""
                        className='w-30'
                    />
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
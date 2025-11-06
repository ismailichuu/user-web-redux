import { useDispatch } from 'react-redux';
import { logout as logoutAction } from '../redux/slices/authSlice';
import { logout as logoutAdminAction } from '../redux/slices/authAdminSlice';
import { useNavigate } from 'react-router-dom';
import { logoutApi } from '../../services/user/authServices';
import { logoutApi as logoutAdmin } from '../../services/admin/authServices';

function Navbar({ isAdmin }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    async function handleLogout(e) {
        e.preventDefault();
        if (isAdmin) {
            logoutAdmin();
            dispatch(logoutAdminAction());
            navigate('/admin/login', { replace: true });
            return;
        }
        logoutApi();
        dispatch(logoutAction());
        navigate('/login', { replace: true });
    }
    return (
        <div className='bg-white/95 backdrop-blur-sm w-full py-4 px-6 flex justify-between items-center shadow-md border-b border-gray-100'>
            <div className='flex items-center space-x-4'>
                <div className='w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-sm'>
                    <span className='text-white font-bold text-lg'>A</span>
                </div>
                {isAdmin ? (
                    <h1 className='text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
                        Admin Panel
                    </h1>
                ) : (
                    <h1 className='text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
                        User Web
                    </h1>
                )}
            </div>
            <button
                className='cursor-pointer px-5 py-2 bg-gradient-to-r from-gray-700 to-gray-900 text-white font-medium rounded-lg hover:from-gray-800 hover:to-black transition-all duration-200 shadow-sm hover:shadow-md'
                onClick={handleLogout}
            >
                Logout
            </button>
        </div>
    )
}

export default Navbar;
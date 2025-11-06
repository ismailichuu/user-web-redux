import { Route, Routes } from 'react-router-dom';
import LoginPage from './pages/Admin/LoginPage';
import Home from './pages/Admin/Home';
import ProtectedAdmin from './components/protectedAdmin';
import AddForm from './pages/Admin/AddForm';
import EditForm from './pages/Admin/EditForm';

function AdminRoutes() {
    return (
        <>
            <Routes>
                <Route path="login" element={<LoginPage />} />
                <Route element={<ProtectedAdmin />}>
                    <Route path="" element={<Home />} />
                </Route>
                <Route element={<ProtectedAdmin />}>
                    <Route path="/add" element={<AddForm />} />
                </Route>
                <Route element={<ProtectedAdmin />}>
                    <Route path="/edit/:id" element={<EditForm />} />
                </Route>
            </Routes>
        </>
    )
}

export default AdminRoutes;
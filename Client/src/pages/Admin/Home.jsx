import { useDispatch, useSelector } from "react-redux";
import Navbar from "../../components/Navbar";
import { useEffect, useState } from "react";
import { deleteUser, fetchUsers } from "../../redux/middlewares/admin/manageUser";
import { PlusIcon, Trash, Edit } from "lucide-react";
import { useNavigate } from "react-router-dom";
import DeleteModal from "../../components/DeleteModal";
import SearchBar from "../../components/SearchBar";
import spinner from '../../assets/spinner.gif';

function Home() {
  const { users, loading, error, totalPages } = useSelector(
    (state) => state.authAdmin
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [selectedUser, setSelectedUser] = useState(null);
  const [openModal, setOpenModal] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");

  const [page, setPage] = useState(1);
  const usersPerPage = 5;

  useEffect(() => {
    const delay = setTimeout(() => setDebouncedTerm(searchTerm), 400);
    return () => clearTimeout(delay);
  }, [searchTerm]);

  useEffect(() => {
    dispatch(fetchUsers({ page, limit: usersPerPage, search: debouncedTerm }));
  }, [dispatch, page, debouncedTerm]);

     


  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-900 text-red-500">
        {error}
      </div>
    );
  }

  return (
    <>
      <Navbar isAdmin={true} />

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex justify-center py-10 px-4">
        <div className="bg-white/95 backdrop-blur-sm p-8 rounded-3xl shadow-2xl w-full max-w-3xl transition-all duration-200">

          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">All Users</h2>
              <p className="text-sm text-gray-500 mt-1">
                Manage user accounts easily
              </p>
            </div>
            <button
              onClick={() => navigate("/admin/add")}
              className="cursor-pointer hover:bg-green-600 bg-green-500 text-white px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 font-medium"
            >
              <PlusIcon size={20} /> New User
            </button>
          </div>

          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

          {users.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-block p-6 bg-gray-100 rounded-full mb-4">
                <svg
                  className="w-16 h-16 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <p className="text-gray-500 text-lg">No users found.</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {users && users.map((user) => (
                
                <li
                  key={user._id}
                  className="flex justify-between items-center bg-gradient-to-r from-blue-50 to-indigo-50 p-5 rounded-2xl hover:shadow-md transition-all duration-200 border border-blue-100 hover:border-blue-200"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                      {!user.image ? (
                        user.name.charAt(0).toUpperCase()
                      ) : (
                        <img
                          src={`${import.meta.env.VITE_API_BASE_URL}/uploads/${user.image}`}
                          alt={user.name}
                          className="w-full h-full rounded-full object-cover"
                        />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-lg">
                        {user.name}
                      </p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Joined {new Date(user.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(`/admin/edit/${user._id}`)}
                      className="cursor-pointer hover:bg-blue-500 bg-white hover:text-white rounded-xl px-3 py-2 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 border border-gray-200"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => {
                        setOpenModal(true);
                        setSelectedUser(user);
                      }}
                      className="cursor-pointer hover:bg-red-500 bg-white hover:text-white px-3 py-2 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 border border-gray-200"
                    >
                      <Trash size={18} color="red" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {openModal && selectedUser && (
            <DeleteModal
              user={selectedUser.name}
              onClose={() => setOpenModal(false)}
              onConfirm={() => {
                dispatch(deleteUser(selectedUser._id));
                setOpenModal(false);
              }}
            />
          )}

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-3 mt-8">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                  page === 1
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg hover:scale-105"
                }`}
              >
                Prev
              </button>

              <span className="text-gray-700 font-semibold">
                Page {page} of {totalPages}
              </span>

              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                  page === totalPages
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg hover:scale-105"
                }`}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Home;

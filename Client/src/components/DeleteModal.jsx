

function DeleteModal({ user, onClose, onConfirm }) {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
            <div className="bg-white rounded-2xl p-6 w-[90%] max-w-sm shadow-lg text-center">
                <h2 className="text-lg font-semibold text-gray-800 mb-2">Are you sure ?</h2>
                <p className="text-gray-600 mb-6">user : {user}</p>

                <div className="flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="cursor-pointer px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 text-gray-700 transition"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => {
                            onConfirm();
                            onClose();
                        }}
                        className="cursor-pointer px-4 py-2 rounded-md bg-red-500 hover:bg-red-600 text-white transition"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    )
}

export default DeleteModal
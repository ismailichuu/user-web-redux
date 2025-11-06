import { useEffect, useState } from "react";
import Form from "../../components/form";
import { useParams } from "react-router-dom";
import { fetchUserDetailsApi } from "../../../services/admin/manageUsers";
import { useDispatch } from "react-redux";

function EditForm() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getUserDetails = async () => {
      try {
        setLoading(true);
        const res = await fetchUserDetailsApi(id, dispatch);
        if (!res || !res.user) throw new Error("User not found");
        setUser(res.user);
      } catch (err) {
        console.error("Failed to fetch user:", err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    getUserDetails();
  }, [id]);

  if (loading || !user) {
    return (
      <p className="text-center text-gray-500 mt-5">
        Loading user data...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center text-red-500 mt-5">
        {error}
      </p>
    );
  }

  if (!user) {
    return (
      <p className="text-center text-gray-500 mt-5">
        No user data found.
      </p>
    );
  }

  return <Form user={user} />;
}

export default EditForm;

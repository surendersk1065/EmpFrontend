
import axios from "axios";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const [users, setUsers] = useState([]);
  const [popup, setPopup] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formdata, setFormdata] = useState({
    EmpName: "",
    Email: "",
    Role: "",
  });

  // GET METHOD - FETCH EMPLOYEES
  const getUser = async () => {
    try {
      const response = await axios.get(
        "https://empbackend-dx5g.onrender.com/users"
      );

      if (response.data.success) {
        setUsers(response.data.message);
      }
    } catch (err) {
      console.log("GET ERROR:", err);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value,
    });
  };

  // RESET FORM
  const resetForm = () => {
    setFormdata({
      EmpName: "",
      Email: "",
      Role: "",
    });

    setEditId(null);
  };

  // POST METHOD - ADD EMPLOYEE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "https://empbackend-dx5g.onrender.com/users",
        {
          EmpName: formdata.EmpName,
          Email: formdata.Email,
          Role: formdata.Role,
        }
      );

      alert(
        response.data.message ||
        "Employee added successfully!"
      );

      resetForm();
      setPopup(false);

      await getUser();

    } catch (error) {
      console.log("POST ERROR:", error);

      alert(
        error.response?.data?.message ||
        "Failed to add employee"
      );
    }
  };

  // EDIT EMPLOYEE - LOAD EXISTING DATA
  const handleEdit = (user) => {
    setEditId(user._id);

    setFormdata({
      EmpName: user.EmpName || "",
      Email: user.Email || "",
      Role: user.Role || "",
    });

    setPopup(true);
  };

  // Patch METHOD - UPDATE EMPLOYEE
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.patch(
        `https://empbackend-dx5g.onrender.com/users/${editId}`,
        {
          EmpName: formdata.EmpName,
          Email: formdata.Email,
          Role: formdata.Role,
        }
      );

      alert(
        response.data.message ||
        "Employee updated successfully!"
      );

      resetForm();
      setPopup(false);

      await getUser();

    } catch (error) {
      console.log("PUT ERROR:", error);

      alert(
        error.response?.data?.message ||
        "Failed to update employee"
      );
    }
  };

// DELETE METHOD - DELETE EMPLOYEE
const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this employee?"
  );

  if (!confirmDelete) return;

  try {
    const response = await axios.delete(
      `https://empbackend-dx5g.onrender.com/users/${id}`
    );

    if (response.data.success) {
      // Immediately remove employee from UI
      setUsers((prevUsers) =>
        prevUsers.filter((user) => user._id !== id)
      );

      alert(response.data.message);
    }

  } catch (error) {
    console.log("DELETE ERROR:", error);

    alert(
      error.response?.data?.message ||
      "Failed to delete employee"
    );
  }
};
  // CLOSE POPUP
  const closePopup = () => {
    setPopup(false);
    resetForm();
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12">

      <div className="mx-auto max-w-5xl">

        {/* HEADER */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-800">
              Employee Management
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage and organize your team members
            </p>
          </div>

          <div className="flex flex-wrap gap-5">

            <div className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              Total Employees: {users.length}
            </div>

            <div className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <button
                onClick={() => {
                  resetForm();
                  setPopup(true);
                }}
              >
                + Add Employees
              </button>
            </div>

          </div>
        </div>

        {/* ADD / EDIT POPUP */}
        <AnimatePresence>
          {popup && (

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
              onClick={closePopup}
            >

              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 40 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
              >

                <div className="mb-6 flex items-center justify-between">

                  <h2 className="text-xl font-bold text-gray-800">
                    {editId
                      ? "Update Employee"
                      : "Add New Employee"}
                  </h2>

                  <button
                    type="button"
                    onClick={closePopup}
                    className="text-2xl text-gray-500 hover:text-red-500"
                  >
                    &times;
                  </button>

                </div>

                <form
                  className="space-y-4"
                  onSubmit={
                    editId
                      ? handleUpdate
                      : handleSubmit
                  }
                >

                  {/* EMPLOYEE NAME */}
                  <div>

                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Employee Name
                    </label>

                    <input
                      type="text"
                      name="EmpName"
                      placeholder="Enter employee name"
                      required
                      value={formdata.EmpName}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                  </div>

                  {/* EMAIL */}
                  <div>

                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="Email"
                      placeholder="Enter email address"
                      required
                      value={formdata.Email}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                  </div>

                  {/* ROLE */}
                  <div>

                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Role
                    </label>

                    <input
                      type="text"
                      name="Role"
                      placeholder="Enter employee role"
                      required
                      value={formdata.Role}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                  </div>

                  {/* FORM BUTTONS */}
                  <div className="flex justify-end gap-3 pt-3">

                    <button
                      type="button"
                      onClick={closePopup}
                      className="rounded-lg border border-gray-300 px-5 py-2 text-gray-600 hover:bg-gray-100"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700"
                    >
                      {editId
                        ? "Update Employee"
                        : "Add Employee"}
                    </button>

                  </div>

                </form>

              </motion.div>

            </motion.div>

          )}
        </AnimatePresence>

        {/* EMPLOYEE CARDS */}
        <div className="grid gap-5 sm:grid-cols-2">

          {users.map((user) => (

            <div
              key={user._id}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >

              {/* EMPLOYEE HEADER */}
              <div className="flex items-center justify-between">

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700">
                    {user.EmpName
                      ? user.EmpName.charAt(0).toUpperCase()
                      : "?"}
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-slate-800">
                      {user.EmpName || "Name not available"}
                    </h2>

                    <p className="text-sm text-slate-500">
                      Employee
                    </p>
                  </div>

                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                  Active
                </span>

              </div>

              {/* EMPLOYEE DETAILS */}
              <div className="my-6 space-y-4 border-y border-slate-100 py-5">

                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Email Address
                  </p>

                  <p className="break-all text-sm font-medium text-slate-700">
                    {user.Email}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Employee Role
                  </p>

                  <span className="inline-block rounded-md bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                    {user.Role}
                  </span>
                </div>

              </div>

              {/* ACTION BUTTONS */}
              <div className="flex justify-end gap-3">

                <button
                  type="button"
                  onClick={() => handleEdit(user)}
                  className="rounded-lg border border-blue-200 px-5 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(user._id)}
                  className="rounded-lg border border-red-200 px-5 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

        {/* EMPTY STATE */}
        {users.length === 0 && (

          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">

            <h2 className="text-lg font-semibold text-slate-700">
              No employees found
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Add your first employee to get started.
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default App;

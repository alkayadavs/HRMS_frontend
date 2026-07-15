import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import axios from "axios";
import { useEffect, useState } from "react";
let baseUrl = import.meta.env.VITE_BASE_URL;

export default function Employes() {
  const [empData, setempData] = useState({
    empId: "",
    empName: "",
    empEmail: "",
    empPhone: "",
    empAddress: "",
    empDOB: "",
    joining: "",
    department: "",
    role: "",
  });

  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState({});
  const [openModal, setOpenModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState({});
  const [editIndex, setEditIndex] = useState(-1);
  const [openAccountModal, setOpenAccountModal] = useState(false);

  const [accountData, setAccountData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handelChange = (e) => {
    const { name, value } = e.target;

    setempData({
      ...empData,
      [name]: value,
    });
  };

  //   // validation
  const handelValidation = (empData) => {
    let empError = {};
    if (!empData.id) {
      empError.id = "employee id is require";
    } else {
      addEmpolyee();
      console.log("Api data", empData);
      navigate("/panel");
    }
  };
  console.log(empData);

  // add data
  const handelAddEmploye = () => {
    if (!empData.empId || !empData.empName || !empData.empEmail) {
      alert("Please fill required fields");
      return;
    }

    console.log("Selected Employee:", empData);

    if (editIndex >= 0) {
      console.log("Selected Employee 2:", empData);

      axios
        .put(`${baseUrl}/update/employee/${empData.empId}`, empData)
        .then((res) => {
          alert(res.data.message);

          setEditIndex(-1);
          setOpenModal(false);
          fetchEmployee();
          setempData({});
        })
        .catch((err) => {
          alert(err.response?.data?.message || "Failed to update employee");
        });
      return;
    }

    axios
      .post(`${baseUrl}/post/employee`, empData)
      .then((res) => {
        alert("employee add");
        setEmployees([...employees, empData]);
        setempData({});
        setOpenModal(false);
      })
      .catch((err) => {
        console.log(err.response.data);
        alert(err.response.data.message);
      });
  };
  // get data
  const fetchEmployee = () => {
    axios
      .get(`${baseUrl}/get/employee`, employees)
      .then((res) => {
        setEmployees(res.data.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    fetchEmployee();
  }, [empData]);

  const updateEmployee = (index) => {
    console.log(employees[index]);
    setempData(employees[index]);
    setEditIndex(index);
    console.log(editIndex);
    setOpenModal(true);
  };

  const openAccountCreation = (emp) => {
  setAccountData({
    name: emp.empName,
    email: emp.empEmail,
    role: emp.role,
    password: "",
    confirmPassword: "",
  });

  setOpenAccountModal(true);
};

  const createAccount = async () => {
    if (!accountData.password) {
      return alert("Password is required");
    }

    if (accountData.password !== accountData.confirmPassword) {
      return alert("Passwords do not match");
    }

    try {
      const res = await axios.post(`${baseUrl}/create_account`, {
        name: accountData.name,
        email: accountData.email,
        role: accountData.role,
        password: accountData.password,
        confirmpassword: accountData.confirmPassword,

      });

      alert(res.data.message);

      setOpenAccountModal(false);

      setAccountData({
        name: "",
        email: "",
        role: "",
        password: "",
        confirmPassword: "",
      });
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create account");
    }
  };
  const handleUpdateChange = (e) => {
    const { name, value } = e.target;

    setSelectedEmployee({
      ...selectedEmployee,
      [name]: value,
    });
  };

  const deleteEmployee = (id) => {
    console.log("Deleting employee:", id);

    axios
      .delete(`${baseUrl}/delete/employee/${id}`, employees)
      .then((res) => {
        alert(res.data.message);
        fetchEmployee();
      })
      .catch((err) => {
        alert(err.response?.data?.message || "failed to delete employee");
      });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Employee Management</CardTitle>
        <CardDescription>Manage employee records</CardDescription>

        <CardAction>
          <Dialog open={openModal} onOpenChange={setOpenModal}>
            <button
              className="h-10 px-5 border border-blue-500 rounded-lg bg-blue-500 text-white"
              onClick={() => setOpenModal(true)}
            >
              Add Employee
            </button>

            <DialogContent className="max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Employee Form</DialogTitle>
              </DialogHeader>

              <div className="space-y-4 mt-4">
                <div>
                  <label className="font-semibold">Employee ID</label>
                  <input
                    className="w-full border rounded-md p-2"
                    type="text"
                    name="empId"
                    value={empData.empId}
                    onChange={handelChange}
                    placeholder="Enter employee id"
                  />
                </div>

                <div>
                  <label className="font-semibold">Employee Name</label>
                  <input
                    className="w-full border rounded-md p-2"
                    type="text"
                    name="empName"
                    value={empData.empName}
                    onChange={handelChange}
                    placeholder="Enter employee name"
                  />
                </div>

                <div>
                  <label className="font-semibold">Employee Email</label>
                  <input
                    className="w-full border rounded-md p-2"
                    type="email"
                    name="empEmail"
                    value={empData.empEmail}
                    onChange={handelChange}
                    placeholder="Enter employee email"
                  />
                </div>

                <div>
                  <label className="font-semibold">Phone Number</label>
                  <input
                    className="w-full border rounded-md p-2"
                    type="text"
                    name="empPhone"
                    value={empData.empPhone}
                    onChange={handelChange}
                    placeholder="Enter phone number"
                  />
                </div>

                <div>
                  <label className="font-semibold">Department</label>
                  <input
                    className="w-full border rounded-md p-2"
                    type="text"
                    name="department"
                    value={empData.department}
                    onChange={handelChange}
                    placeholder="Enter department"
                  />
                </div>

                <div>
                  <label className="font-semibold">DOB</label>
                  <input
                    className="w-full border rounded-md p-2"
                    type="date"
                    name="empDOB"
                    value={empData.empDOB}
                    onChange={handelChange}
                  />
                </div>

                <div>
                  <label className="font-semibold">Joining Date</label>
                  <input
                    className="w-full border rounded-md p-2"
                    type="date"
                    name="joining"
                    value={empData.joining}
                    onChange={handelChange}
                  />
                </div>

                <div>
                  <label className="font-semibold">Designation</label>
                  <input
                    className="w-full border rounded-md p-2"
                    type="text"
                    name="role"
                    value={empData.role}
                    onChange={handelChange}
                    placeholder="Enter role"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    className="px-5 py-2 bg-red-500 text-white rounded-lg"
                    onClick={() => setOpenModal(false)}
                  >
                    Close
                  </button>

                  <button
                    type="button"
                    onClick={handelAddEmploye}
                    className="px-5 py-2 bg-blue-500 text-white rounded-lg"
                  >
                    {editIndex !== null ? "Update Employee" : "Add Employee"}
                  </button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={openAccountModal} onOpenChange={setOpenAccountModal}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Employee Account</DialogTitle>
              </DialogHeader>

              <div className="space-y-4">
                <div>
                  <label>Name</label>
                  <input
                    value={accountData.name}
                    readOnly
                    className="w-full border rounded p-2 bg-gray-100"
                  />
                </div>

                <div>
                  <label>Email</label>
                  <input
                    value={accountData.email}
                    readOnly
                    className="w-full border rounded p-2 bg-gray-100"
                  />
                </div>

                <div>
                  <label>Role</label>
                  <input
                    value={accountData.role}
                    readOnly
                    className="w-full border rounded p-2 bg-gray-100"
                  />
                </div>

                <div>
                  <label>Password</label>
                  <input
                    type="password"
                    name="password"
                    value={accountData.password}
                    onChange={(e) =>
                      setAccountData({
                        ...accountData,
                        password: e.target.value,
                      })
                    }
                    className="w-full border rounded p-2"
                  />
                </div>

                <div>
                  <label>Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={accountData.confirmPassword}
                    onChange={(e) =>
                      setAccountData({
                        ...accountData,
                        confirmPassword: e.target.value,
                      })
                    }
                    className="w-full border rounded p-2"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setOpenAccountModal(false)}
                    className="bg-gray-500 text-white px-4 py-2 rounded"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={createAccount}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                  >
                    Create Account
                  </button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </CardAction>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto rounded-xl shadow-lg border">
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-4 py-3 text-left">ID</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Department</th>
                <th className="px-4 py-3 text-left">Phone</th>
                <th className="px-4 py-3 text-left">DOB</th>
                <th className="px-4 py-3 text-left">Role</th>
                <th className="px-4 py-3 text-left">Joining Date</th>
                <th className="px-4 py-3 text-left">Action</th>
              </tr>
            </thead>

            <tbody>
              {employees.length > 0 ? (
                employees.map((emp, index) => (
                  <tr key={index} className="hover:bg-gray-100">
                    <td className="px-4 py-3 border-b">{emp.empId}</td>
                    <td className="px-4 py-3 border-b">{emp.empName}</td>
                    <td className="px-4 py-3 border-b">{emp.empEmail}</td>
                    <td className="px-4 py-3 border-b">{emp.department}</td>
                    <td className="px-4 py-3 border-b">{emp.empPhone}</td>
                    <td className="px-4 py-3 border-b">{emp.empDOB}</td>
                    <td className="px-4 py-3 border-b">{emp.role}</td>
                    <td className="px-4 py-3 border-b">{emp.joining}</td>

                    <td className="px-4 py-3 border-b">
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => openAccountCreation(emp)}
                          className="bg-green-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-md"
                        >
                          Account create
                        </button>
                        <button
                          onClick={() => updateEmployee(index)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-md"
                        >
                          Update
                        </button>

                        <button
                          onClick={() => deleteEmployee(emp.empId)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="text-center py-6 text-gray-500">
                    No employees added yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>

      <CardFooter>Total Employees: {employees.length}</CardFooter>
    </Card>
  );
}

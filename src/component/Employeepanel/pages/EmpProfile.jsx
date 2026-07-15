// import React, { useEffect, useState } from "react";
// import axios from "axios";


// export default function MyProfile() {
//   const [user, setUser] = useState({
//     name: "John Doe",
//     email: "john.doe@example.com",
//     phone: "+1 234 567 890",
//     department: "Engineering",
//     role: "Software Engineer",
//     address: "123 Main Street, New York, USA",
//     avatar:
//       "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
//   });

 
//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-sm overflow-hidden">
//         <div className="bg-indigo-600 p-6 text-white">
//           <h1 className="text-2xl font-semibold">My Profile</h1>
//           <p className="text-indigo-100 mt-1">Personal information</p>
//         </div>

//         <div className="p-6 md:flex gap-8">
//           <div className="flex flex-col items-center md:items-start">
//             <img
//               src={user.avatar}
//               alt={user.name}
//               className="w-32 h-32 rounded-full object-cover border-4 border-indigo-100"
//             />
//             <label className="mt-4 cursor-pointer rounded-md border border-indigo-200 px-3 py-2 text-sm text-indigo-600 hover:bg-indigo-50">
//               Update profile picture
//               <input
//                 type="file"
//                 accept="image/*"
//                 className="hidden"
//                 name="empImage"
//               />
//             </label>
//             <h2 className="mt-4 text-xl font-semibold text-gray-800">
//               {user.name}
//             </h2>
//             <p className="text-gray-500">{user.role}</p>
//           </div>

//           <div className="flex-1 mt-6 md:mt-0 grid gap-4 sm:grid-cols-2">
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <p className="text-sm text-gray-500">Email</p>
//               <p className="font-medium text-gray-800">{user.email}</p>
//             </div>
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <p className="text-sm text-gray-500">Phone</p>
//               <p className="font-medium text-gray-800">{user.phone}</p>
//             </div>
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <p className="text-sm text-gray-500">Department</p>
//               <p className="font-medium text-gray-800">{user.department}</p>
//             </div>
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <p className="text-sm text-gray-500">Role</p>
//               <p className="font-medium text-gray-800">{user.role}</p>
//             </div>
//             <div className="sm:col-span-2 bg-gray-50 p-4 rounded-lg">
//               <p className="text-sm text-gray-500">Address</p>
//               <p className="font-medium text-gray-800">{user.address}</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



import React, { useState } from "react";

export default function MyProfile() {
  const [isEditing, setIsEditing] = useState(false);

  const [user, setUser] = useState({
    empName: "John Doe",
    empEmail: "john.doe@example.com",
    empPhone: "+91 9876543210",
    department: "Engineering",
    role: "Software Engineer",
    empAddress: "123 Main Street, New York",
    empDOB: "12-03-2002",
    joining: "01-01-2024",
    empImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">

        {/* Header */}
        <div className="bg-indigo-600 px-6 py-5 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">My Profile</h2>
            <p className="text-indigo-100 text-sm">
              Manage your personal information
            </p>
          </div>

          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-white text-indigo-600 px-5 py-2 rounded-lg font-semibold hover:bg-indigo-100"
            >
              Edit Profile
            </button>
          ) : (
            <div className="flex gap-3">
              <button
                className="bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600"
              >
                Save
              </button>

              <button
                onClick={() => setIsEditing(false)}
                className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        <div className="p-8 grid lg:grid-cols-3 gap-10">

          {/* Left Side */}
          <div className="flex flex-col items-center">

            <img
              src={user.empImage}
              alt="profile"
              className="w-40 h-40 rounded-full object-cover border-4 border-indigo-200"
            />

            {isEditing && (
              <label className="mt-5 bg-indigo-600 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-indigo-700">
                Upload Photo
                <input
                  type="file"
                  className="hidden"
                />
              </label>
            )}

            <h2 className="mt-5 text-2xl font-bold text-gray-800">
              {user.empName}
            </h2>

            <p className="text-gray-500">{user.role}</p>
          </div>

          {/* Right Side */}
          <div className="lg:col-span-2 grid md:grid-cols-2 gap-5">

            {/* Name */}
            <InputBox
              label="Full Name"
              name="empName"
              value={user.empName}
              editing={isEditing}
              onChange={handleChange}
            />

            {/* Email */}
            <InputBox
              label="Email"
              name="empEmail"
              value={user.empEmail}
              editing={true}
              disabled={true}
            />

            {/* Phone */}
            <InputBox
              label="Phone"
              name="empPhone"
              value={user.empPhone}
              editing={isEditing}
              onChange={handleChange}
            />

            {/* Department */}
            <InputBox
              label="Department"
              name="department"
              value={user.department}
              editing={isEditing}
              onChange={handleChange}
            />

            {/* Role */}
            <InputBox
              label="Role"
              name="role"
              value={user.role}
              editing={isEditing}
              onChange={handleChange}
            />

            {/* DOB */}
            <InputBox
              label="Date of Birth"
              name="empDOB"
              value={user.empDOB}
              editing={isEditing}
              onChange={handleChange}
            />

            {/* Joining */}
            <InputBox
              label="Joining Date"
              name="joining"
              value={user.joining}
              editing={isEditing}
              onChange={handleChange}
            />

            {/* Address */}
            <div className="md:col-span-2">
              <label className="text-sm font-medium text-gray-600">
                Address
              </label>

              {isEditing ? (
                <textarea
                  rows="3"
                  name="empAddress"
                  value={user.empAddress}
                  onChange={handleChange}
                  className="mt-2 w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              ) : (
                <div className="mt-2 bg-gray-100 rounded-lg p-3">
                  {user.empAddress}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

function InputBox({
  label,
  name,
  value,
  editing,
  onChange,
  disabled = false,
}) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-600">{label}</label>

      {editing ? (
        <input
          type="text"
          name={name}
          value={value}
          disabled={disabled}
          onChange={onChange}
          className={`mt-2 w-full border rounded-lg p-3 outline-none
          ${
            disabled
              ? "bg-gray-100 cursor-not-allowed"
              : "focus:ring-2 focus:ring-indigo-500"
          }`}
        />
      ) : (
        <div className="mt-2 bg-gray-100 rounded-lg p-3">
          {value}
        </div>
      )}
    </div>
  );
}
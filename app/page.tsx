"use client";
import { useState, useEffect } from "react";

export default function Home() {

  const [name, setName] = useState("");
const [email, setEmail] = useState("");
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (editId) {
    await fetch("/api/users", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: editId, name, email }),
    });

    setEditId(null);
  } else {
    await fetch("/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email }),
    });
  }

  setName("");
  setEmail("");

  const res = await fetch("/api/users");
  const data = await res.json();
  setUsers(data);
};


const [users, setUsers] = useState<any[]>([]);

// useEffect(() => {
//   const fetchUsers = async () => {
//     const res = await fetch("/api/users");
//     const data = await res.json();
//     setUsers(data);
//   };

//   fetchUsers();
// }, []);

const [showUsers, setShowUsers] = useState(false);
const [editId, setEditId] = useState<number | null>(null);

  return (
    <div className="p-6 grid justify-center items-center">
      <h1 className="block text-center font-extrabold font-serif text-lg text-teal-500">
        CRUD Operations</h1>

  <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-6">
  <input
    type="text"
    placeholder="Enter name"
    value={name}
    onChange={(e) => setName(e.target.value)}
    className="border p-2 rounded"
  />

  <input
    type="email"
    placeholder="Enter email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    className="border p-2 rounded"
  />

  <button
    type="submit" 
    className="bg-teal-500 text-white p-2 rounded"
  >
    {editId ? "Update User" : "Add User"}
  </button>
</form>

<button
  onClick={async () => {
    const res = await fetch("/api/users");
    const data = await res.json();
    setUsers(data);
    setShowUsers(true);
  }} 
  className="bg-teal-500 text-white p-2 rounded mt-4"
>
  Display Users
</button>


{showUsers && (
  <div className="mt-8">
    {users.map((user) => (
  <div key={user.id} className="border p-4 mb-2 rounded">
    <p><strong>Name:</strong> {user.name}</p>
    <p><strong>Email:</strong> {user.email}</p>

    <button
      onClick={async () => {
        await fetch("/api/users", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ id: user.id }),
        });

        // Refresh users after delete
        const res = await fetch("/api/users");
        const data = await res.json();
        setUsers(data);
      }}
      className="bg-red-500 text-white px-3 py-1 rounded mt-2"
    >
      Delete
    </button>
    <button
  onClick={() => {
    setName(user.name);
    setEmail(user.email);
    setEditId(user.id);
  }}
  className="bg-blue-500 text-white px-3 py-1 rounded mt-2 ml-2"
>
  Edit
</button>
  </div>
))}

  </div>
)}
    </div>
    
  );
}

import React, { use, useState } from "react";
import { Link } from "react-router";

const Users = ({ usersPromise }) => {
  const initialUser = use(usersPromise);
  const [user, setUser] = useState(initialUser);
  const handleAddUser = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    console.log(name, email);
    const newUser = { name, email };
    fetch("http://localhost:5000/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("after post", data);
        if (data.insertedId) {
          newUser._id = data.insertedId;
          const newUsers = [...user, newUser];
          setUser(newUsers);
          alert("user added successfully");
          e.target.reset();
        }
      });
  };
  const handleDeleteUSer = (id) => {
    console.log("deleted", id);
    fetch(`http://localhost:5000/users/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("after delete", data);
        if (data.deletedCount) {
          alert("user deleted");
          const remainingUsers = user.filter((us) => us._id !== id);
          setUser(remainingUsers);
        }
      });
  };
  return (
    <div>
      <h3>users {user.length}</h3>
      <form onSubmit={handleAddUser}>
        <input type="text" name="name" id="" />
        <br />
        <input type="email" name="email" id="" />
        <br />
        <input type="submit" value="Add user" />
      </form>
      <div>
        {user.map((us) => (
          <p key={us._id}>
            {us.name} : {us.email}
            <Link to={`/users/${us._id}`}>Details</Link>
            <Link to={`/update/${us._id}`}>Edit</Link>
            <button onClick={() => handleDeleteUSer(us._id)}>x</button>
          </p>
        ))}
      </div>
    </div>
  );
};

export default Users;

import React from "react";

const Users = () => {
  const handleusers = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const newUser = { name, email };

    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json)
      .then((data) => {
        console.log("After saving user", data);
      });
  };
  return (
    <div>
      <form onSubmit={handleusers}>
        <input type="text" name="name" id="" />
        <br />
        <input type="email" name="email" placeholder="nobin@gmail.com" id="" />
        <br />
        <input type="submit" value="Add User" />
      </form>
    </div>
  );
};

export default Users;

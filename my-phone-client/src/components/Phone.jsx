import React from "react";
import { useLoaderData } from "react-router";

const Phone = () => {
  const phone = useLoaderData();

  return (
    <div>
      <h3>{phone.model}</h3>
      <img src={phone.image} alt="" />
    </div>
  );
};

export default Phone;

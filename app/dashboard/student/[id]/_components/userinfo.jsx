"use client";
import React from "react";

const UserInfo = ({ user }) => {
  if (!user) return <div>User not found.</div>;

  return (
    <div>
      <div>ID: {user.id}</div>
      <div>Name: {user.name}</div>
      <div>Email: {user.email}</div>
      {/* Add more fields as needed */}
    </div>
  );
};

export default UserInfo;

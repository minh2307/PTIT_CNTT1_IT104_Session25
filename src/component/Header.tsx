import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import "/src/index.css";

export const Header = () => {
  return (
    <div>
      <NavLink
        to=""
        className={({ isActive }) => (isActive ? "active" : "")}
        style={{ textDecoration: "none" }}
        end
      >
        Home
      </NavLink>
      <NavLink
        to="/product"
        className={({ isActive }) => (isActive ? "active" : "")}
        style={{ textDecoration: "none" }}
      >
        Product
      </NavLink>
      <NavLink
        to="/detail"
        className={({ isActive }) => (isActive ? "active" : "")}
        style={{ textDecoration: "none" }}
      >
        Detail
      </NavLink>
      <Outlet></Outlet>
    </div>
  );
};

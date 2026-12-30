import React from "react";
import classes from "./NavigationItem.module.css";
import { NavLink } from "react-router-dom";

const navigationItem = (props) => (
  <li className={classes.NavigationItem}>
    {props.active}
    <NavLink
      to={props.link}
      end={props.exact}
      className={({ isActive }) => (isActive ? classes.active : undefined)}
    >
      {props.children}
    </NavLink>
  </li>
);

export default navigationItem;

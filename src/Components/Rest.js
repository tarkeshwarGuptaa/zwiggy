import RestHeader from "./RestHeader.js";
import { Outlet } from "react-router";

export default function Rest() {
  return (
    <>
      <RestHeader></RestHeader>
      <Outlet></Outlet>
    </>
  );
}

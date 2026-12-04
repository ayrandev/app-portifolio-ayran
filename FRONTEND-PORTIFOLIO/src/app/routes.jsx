import { Navigate, createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/HomePage";

const toHome = <Navigate to="/" replace />;

export default createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/dev", element: toHome },
  { path: "/cliente", element: toHome },
  { path: "*", element: toHome },
]);

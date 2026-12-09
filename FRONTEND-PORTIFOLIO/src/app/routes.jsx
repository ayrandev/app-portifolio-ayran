import { Navigate, createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/HomePage";
import AfipePage from "../pages/AfipePage";
import AfipePrivacidadePage from "../pages/AfipePrivacidadePage";

const toHome = <Navigate to="/" replace />;

export default createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/afipe", element: <AfipePage /> },
  { path: "/afipe/privacidade", element: <AfipePrivacidadePage /> },
  { path: "/dev", element: toHome },
  { path: "/cliente", element: toHome },
  { path: "*", element: toHome },
]);

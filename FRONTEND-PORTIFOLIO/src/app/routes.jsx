import { Navigate, createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/HomePage";
import AfipePage from "../pages/AfipePage";
import AfipeDocumentoPage from "../pages/AfipeDocumentoPage";
import AfipeFeedbackPage from "../pages/AfipeFeedbackPage";

const toHome = <Navigate to="/" replace />;

export default createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/afipe", element: <AfipePage /> },
  { path: "/afipe/privacidade", element: <AfipeDocumentoPage documento="privacidade" /> },
  { path: "/afipe/termos", element: <AfipeDocumentoPage documento="termos" /> },
  { path: "/afipe/feedback", element: <AfipeFeedbackPage /> },
  { path: "/dev", element: toHome },
  { path: "/cliente", element: toHome },
  { path: "*", element: toHome },
]);

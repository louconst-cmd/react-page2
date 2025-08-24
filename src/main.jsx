import Spinach from './Spinach.jsx';
import { createRoot } from 'react-dom/client'
import Popeye from './Popeye.jsx';
import { StrictMode } from "react";
import DefaultProfile from "./DefaultProfile";  
import './index.css'
import App from './App.jsx'
import Profile from "./Profile";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "profile",
    element: <Profile />,
    children: [
      { index: true, element: <DefaultProfile /> },
      { path: "spinach", element: <Spinach /> },
      { path: "popeye", element: <Popeye /> },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
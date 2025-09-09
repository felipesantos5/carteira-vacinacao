import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./layout/index.tsx";
import UserProfile from "./pages/Profile/index.tsx";
import AvailableVaccines from "./pages/AvaliableVaccines/index.tsx";
import MapPage from "./pages/Mapa/index.tsx";
import BookingPage from "./pages/booking/index.tsx";
import SuccessPage from "./pages/Sucess/index.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/perfil",
        element: <UserProfile />,
      },
      {
        path: "/vacinas-disponiveis",
        element: <AvailableVaccines />,
      },
      {
        path: "mapa",
        element: <MapPage />,
      },
      {
        path: "agendamento",
        element: <BookingPage />,
      },
      {
        path: "sucesso",
        element: <SuccessPage />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

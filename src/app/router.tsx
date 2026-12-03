import { createBrowserRouter } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import Home from "@/pages/Home";

// Accueil chargé tout de suite ; les autres pages à la demande (site plus léger au démarrage).
const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({ Component: (await load()).default });

export const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/toi", lazy: page(() => import("@/pages/Toi")) },
        { path: "/photos", lazy: page(() => import("@/pages/Photos")) },
        { path: "/invitation", lazy: page(() => import("@/pages/Invitation")) },
        { path: "*", lazy: page(() => import("@/pages/NotFound")) },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" },
);

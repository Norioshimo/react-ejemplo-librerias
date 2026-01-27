import { createHashRouter, Navigate } from "react-router-dom";
import {
  FormikForm,
  Home,
  PokemonListPage,
  ReactHookForm,
  SimpleTablePage,
  YupForm,
  ZodForm,
} from "./pages";
import { AdminLayout } from "./layouts/AdminLayout";

export const appRouter = createHashRouter([
  {
    path: "/",
    element: <AdminLayout />,
    children: [{ path: "home", element: <Home /> }],
  },

  // Rutas para los formularios
  {
    path: "/formulario",
    element: <AdminLayout />,
    children: [
      { path: "formik-form", element: <FormikForm /> },
      { path: "react-hook-form", element: <ReactHookForm /> },
      { path: "yup-form", element: <YupForm /> },
      { path: "zod-form", element: <ZodForm /> },
    ],
  },

  // Data table
  {
    path: "datatable",
    element: <AdminLayout />,
    children: [{ path: "simple-table", element: <SimpleTablePage /> }],
  },

  // TanStack
  {
    path: "tanstack",
    element: <AdminLayout />,
    children: [{ path: "pokemon-list", element: <PokemonListPage /> }],
  },

  // Ruta no encontrada (404)
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

import { createHashRouter, Navigate } from "react-router-dom";
import { FormikForm, Home, ReactHookForm, SimpleTablePage, YupForm, ZodForm } from "./pages";

export const appRouter = createHashRouter([
  {
    path: "/",
    element: <Home />,
  },

  // Rutas para los formularios
  {
    path: "/formulario",
    children: [
      { path: "formik-form", element: <FormikForm /> },
      { path: "react-hook-form", element: <ReactHookForm /> },
      { path: "yup-form", element: <YupForm /> },
      { path: "zod-form", element: <ZodForm /> },
    ],
  },

  // Data table
  {
    path:"datatable",
    children:[
      {path:"simple-table",element:<SimpleTablePage/>}
    ]
  },

  // Ruta no encontrada (404)
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

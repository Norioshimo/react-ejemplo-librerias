import { createHashRouter, Navigate } from "react-router-dom";
import { FormikForm, Home, ReactHookForm, SimpleTablePage, YupForm, ZodForm } from "./pages";
import { AdminLayout } from "./layouts/adminLayout";

export const appRouter = createHashRouter([
  {
    path: "/",
    element:(
      <AdminLayout/>
    ),
    children:[
      {path:"home",element: <Home />}
    ]
  },

  // Rutas para los formularios
  {
    path: "/formulario",
    element:(
      <AdminLayout/>
    ),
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
    element:(
      <AdminLayout/>
    ),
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

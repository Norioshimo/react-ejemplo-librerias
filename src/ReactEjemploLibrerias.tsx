 
import { RouterProvider } from "react-router-dom";


import { appRouter } from "./app-router";

export const ReactEjemploLibrerias = () => {
  return (
    <>
    <RouterProvider router={appRouter} />
    </>
  );
};

import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ReactEjemploLibrerias } from "./ReactEjemploLibrerias";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ReactEjemploLibrerias />
      
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>,
);

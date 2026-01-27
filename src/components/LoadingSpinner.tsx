import { LoaderCircle  } from "lucide-react";

export const LoadingSpinner = () => {
  return (
    <div className="loading">
      <div className="flex w-full h-52 justify-center items-center">
        <LoaderCircle size={40} className="animate-spin" />
        Cargando...
      </div>
    </div>
  );
};
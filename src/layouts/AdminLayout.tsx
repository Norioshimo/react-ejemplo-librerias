 
import { SimpleMenubar } from "@/components/SimpleMenubar";
import { Outlet } from "react-router";

export const AdminLayout = () => {
  return (
    <div className="flex min-h-screen">
      <SimpleMenubar />
      <main className="flex-1 bg-gray-100 p-6">
        <Outlet />
      </main>
    </div>
  );
};

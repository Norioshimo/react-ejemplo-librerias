import { FileText, Home, Menu, Table,Activity } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router";

export const SimpleMenubar = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
   <>
    <aside
      className={`${collapsed ? "w-20" : "w-64"} h-screen bg-gray-800 text-white flex flex-col p-4 overflow-y-auto`}
    >
      <button onClick={() => setCollapsed(!collapsed)}>
        <Menu className="w-6 h-6" />
      </button>

      <h2 className="text-xl font-bold mb-6">{!collapsed && "Mi App"}</h2>

      <nav className="flex flex-col gap-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `p-2 rounded hover:bg-gray-700 transition-colors duration-150 ${
              isActive
                ? "bg-gray-700 font-semibold border-l-4 border-blue-500"
                : ""
            }`
          }
        >
          <div className="flex gap-1">
            <Home className="w-5 h-5" />
            {!collapsed && "Inicio"}
          </div>
        </NavLink>

        {/* Formularios */}
        <div>
          <h3 className="text-gray-400 uppercase text-xs mb-2">Formularios</h3>
          <div className="flex flex-col gap-1">
            <NavLink
              to="/formulario/formik-form"
              className={({ isActive }) =>
                `p-2 rounded hover:bg-gray-700 transition-colors duration-150 ${
                  isActive
                    ? "bg-gray-700 font-semibold border-l-4 border-blue-500"
                    : ""
                }`
              }
            >
              <div className="flex gap-1">
                <FileText className="w-5 h-5" />
                {!collapsed && "Formik Form"}
              </div>
            </NavLink>

            <NavLink
              to="/formulario/react-hook-form"
              className={({ isActive }) =>
                `p-2 rounded hover:bg-gray-700 transition-colors duration-150 ${
                  isActive
                    ? "bg-gray-700 font-semibold border-l-4 border-blue-500"
                    : ""
                }`
              }
            >
              <div className="flex gap-1">
                <FileText className="w-5 h-5" />
                {!collapsed && "React Hook Form"}
              </div>
            </NavLink>

            <NavLink
              to="/formulario/yup-form"
              className={({ isActive }) =>
                `p-2 rounded hover:bg-gray-700 transition-colors duration-150 ${
                  isActive
                    ? "bg-gray-700 font-semibold border-l-4 border-blue-500"
                    : ""
                }`
              }
            >
              <div className="flex gap-1">
                <FileText className="w-5 h-5" />
                {!collapsed && "Yup Form"}
              </div>
            </NavLink>

            <NavLink
              to="/formulario/zod-form"
              className={({ isActive }) =>
                `p-2 rounded hover:bg-gray-700 transition-colors duration-150 ${
                  isActive
                    ? "bg-gray-700 font-semibold border-l-4 border-blue-500"
                    : ""
                }`
              }
            >
              <div className="flex gap-1">
                <FileText className="w-5 h-5" />
                {!collapsed && "Zod Form"}
              </div>
            </NavLink>
          </div>
        </div>

        {/* Tablas */}
        <div>
          <h3 className="text-gray-400 uppercase text-xs mb-2">Tablas</h3>.
          <div className="flex flex-col gap-1">
            <NavLink
              to="/datatable/simple-table"
              className={({ isActive }) =>
                `p-2 rounded hover:bg-gray-700 transition-colors duration-150 ${
                  isActive
                    ? "bg-gray-700 font-semibold border-l-4 border-blue-500"
                    : ""
                }`
              }
            >
              <div className="flex gap-1">
                <Table className="w-5 h-5" />
                {!collapsed && "Simple Table"}
              </div>
            </NavLink>
          </div>
        </div>

        
        {/* TanStack */}
        <div>
          <h3 className="text-gray-400 uppercase text-xs mb-2">TanStack</h3>.
          <div className="flex flex-col gap-1">
            <NavLink
              to="/tanstack/pokemon-list"
              className={({ isActive }) =>
                `p-2 rounded hover:bg-gray-700 transition-colors duration-150 ${
                  isActive
                    ? "bg-gray-700 font-semibold border-l-4 border-blue-500"
                    : ""
                }`
              }
            >
              <div className="flex gap-1">
                <Activity className="w-5 h-5" />
                {!collapsed && "Pokemon"}
              </div>
            </NavLink>
          </div>
        </div>

      </nav>
    </aside>
   </>
  );
};

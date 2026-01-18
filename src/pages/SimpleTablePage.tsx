import type { ColumnDef } from "@tanstack/react-table";
import dayjs from "dayjs";

import data from "../mocks/MOCK_DATA.json"; 
import { SimpleTable, startsWithFilter } from "../components/SimpleTable";

interface SimpleTableProps {
  id: number;
  name: string;
  lastname: string;
  email: string;
  country: string;
  dateOfBirth: string;
}

export const SimpleTablePage = () => {
  const columns: ColumnDef<SimpleTableProps>[] = [
    {
      header: "ID",
      accessorKey: "id",
      footer: "Mi ID",
    },
    {
      id: "fullName",
      header: "Nombre y Apellido",
      accessorFn: (row) => `${row.name} ${row.lastname}`,
      footer: "Mi nombre y apellido",
    },
    // Una forma de definir columnas con accessorFn
    //{
    //  header: "Nombres Completos",
    //  columns: [
    //    {
    //      header: "Nombre",
    //      accessorKey: "name",
    //    },
    //    {
    //      header: "Apellido",
    //      accessorKey: "lastname",
    //    },
    //  ],
    //},
    // Una forma alternativa de definir columnas
    //{
    //  header: "Nombre",
    //  accessorKey: "name",
    //  footer: "Mi nombre",
    //},
    //{
    //  header: "Apellido",
    //  accessorKey: "lastname",
    //  footer: "Mi apellido",
    //},
    {
      header: "Email",
      accessorKey: "email",
      footer: "Mi Email",
      //filterFn: startsWithFilter,
    },
    {
      header: "Ciudad",
      accessorKey: "country",
      footer: "Mi Ciudad",
    },
    {
      header: "Fecha de Nacimiento",
      accessorKey: "dateOfBirth",
      footer: "Mi fecha nacimiento",
      cell: (info) => {
        return dayjs(info.getValue<string>()).format("DD/MM/YYYY");
      },
    },
  ];
  return (
    <>
      <h1>Simple Table usando TanStack Table</h1>
      <SimpleTable data={data} columns={columns} />
    </>
  );
};

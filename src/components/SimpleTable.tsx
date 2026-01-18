import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type FilterFn,
  type PaginationState,
  type SortingState,
} from "@tanstack/react-table";

import { useState } from "react";

interface Props {
  data: any[];
  columns: ColumnDef<any>[];
}

export const startsWithFilter: FilterFn<any> = (row, columnId, value) => {
  console.log("Filtering:", { row, columnId, value });
  return row
    .getValue<string>(columnId)
    ?.toLowerCase()
    .startsWith(value.toLowerCase());
};

export const SimpleTable = ({ data, columns }: Props) => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      pagination,
      globalFilter,
      columnFilters,
    },
    onColumnFiltersChange: setColumnFilters,
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    onGlobalFilterChange: setGlobalFilter,
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });

  return (
    <>
      <input
        value={globalFilter ?? ""}
        onChange={(e) => setGlobalFilter(e.target.value)}
        placeholder="Busqueda global."
      />

      <input
        value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
        onChange={(e) =>
          table.getColumn("email")?.setFilterValue(e.target.value)
        }
        placeholder="Buscar por email"
      />

      <input
        value={(table.getColumn("fullName")?.getFilterValue() as string) ?? ""}
        onChange={(e) =>
          table.getColumn("fullName")?.setFilterValue(e.target.value)
        }
        placeholder="Buscar por Nombre y Apellido"
      />

      <table>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  onClick={header.column.getToggleSortingHandler()}
                >
                  {header.isPlaceholder ? null : (
                    <>
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                      {{
                        asc: "⬆️",
                        desc: "⬇️",
                      }[header.column.getIsSorted() as string] ?? null}
                    </>
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          {table.getFooterGroups().map((footergroup) => (
            <tr key={footergroup.id}>
              {footergroup.headers.map((footer) => (
                <td key={footer.id}>
                  {flexRender(
                    footer.column.columnDef.footer,
                    footer.getContext(),
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tfoot>
      </table>
      <button
        onClick={() => table.setPageIndex(0)}
        disabled={table.getState().pagination.pageIndex === 0}
      >
        Primer Pagina
      </button>
      <button
        onClick={() => table.previousPage()}
        disabled={!table.getCanPreviousPage()}
      >
        Página Anterior
      </button>
      <button
        onClick={() => table.nextPage()}
        disabled={!table.getCanNextPage()}
      >
        Página Siguiente
      </button>
      <button
        onClick={() => table.setPageIndex(table.getPageCount() - 1)}
        disabled={
          table.getState().pagination.pageIndex === table.getPageCount() - 1
        }
      >
        Ultima página
      </button>

      <span>
        Página {table.getState().pagination.pageIndex + 1} de{" "}
        {table.getPageCount()}
      </span>
    </>
  );
};

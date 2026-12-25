"use client";

import { useState, type ReactNode } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import { AppIcon } from "@/components/icons/IconRegistry";

export function DataTable<TData>({
  columns,
  data,
  searchPlaceholder = "Search…",
  emptyTitle = "No records found",
  emptyDescription = "Adjust your search or filter, or add a new item.",
  filterSlot,
  renderMobileCard,
  pageSize = 10,
}: {
  columns: ColumnDef<TData, unknown>[];
  data: TData[];
  searchPlaceholder?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  filterSlot?: ReactNode;
  renderMobileCard?: (row: TData) => ReactNode;
  pageSize?: number;
}) {
  "use no memo";
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: { pageSize },
    },
  });

  const rows = table.getRowModel().rows;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <AppIcon
            name="Search"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7069]"
          />
          <input
            type="search"
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="input-luxury pl-10 text-[13.5px]"
          />
        </div>
        {filterSlot ? (
          <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center">
            {filterSlot}
          </div>
        ) : null}
      </div>

      {rows.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#DDDCD5] bg-white p-10 text-center">
          <p className="font-heading text-[18px] font-semibold text-[#262724]">{emptyTitle}</p>
          <p className="mt-1.5 font-body text-[13.5px] text-[#6B7069]">{emptyDescription}</p>
        </div>
      ) : (
        <>
          {/* Mobile card view when provided */}
          {renderMobileCard ? (
            <div className="space-y-3 md:hidden">
              {rows.map((row) => (
                <div key={row.id}>{renderMobileCard(row.original)}</div>
              ))}
            </div>
          ) : null}

          {/* Table view */}
          <div
            className={`overflow-x-auto rounded-2xl border border-[#DDDCD5] bg-white shadow-xs ${
              renderMobileCard ? "hidden md:block" : ""
            }`}
          >
            <table className="w-full border-collapse text-left">
              <thead className="border-b border-[#DDDCD5] bg-[#F8F5EF]">
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      const canSort = header.column.getCanSort();
                      return (
                        <th
                          key={header.id}
                          className="px-4 py-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7069]"
                        >
                          {header.isPlaceholder ? null : canSort ? (
                            <button
                              type="button"
                              onClick={header.column.getToggleSortingHandler()}
                              className="inline-flex items-center gap-1.5 hover:text-[#234638]"
                            >
                              {flexRender(header.column.columnDef.header, header.getContext())}
                              <AppIcon name="ArrowUpDown" className="h-3 w-3 opacity-65" />
                            </button>
                          ) : (
                            flexRender(header.column.columnDef.header, header.getContext())
                          )}
                        </th>
                      );
                    })}
                  </tr>
                ))}
              </thead>
              <tbody className="divide-y divide-[#DDDCD5]/70">
                {rows.map((row) => (
                  <tr key={row.id} className="transition-colors hover:bg-[#F8F5EF]/60">
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="px-4 py-3.5 align-middle font-body text-[13.5px] text-[#262724]"
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {table.getPageCount() > 1 ? (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="font-body text-[12.5px] text-[#6B7069]">
                Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()} ·{" "}
                {table.getFilteredRowModel().rows.length} item(s)
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                  className="btn-luxury btn-luxury-outline px-4 text-[11px] disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                  className="btn-luxury btn-luxury-outline px-4 text-[11px] disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

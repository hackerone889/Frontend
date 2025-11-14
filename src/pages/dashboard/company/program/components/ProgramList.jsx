"use client";

import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Loader, MoreHorizontal, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IconShield, IconTargetArrow } from "@tabler/icons-react";
import { useState } from "react";
import { Separator } from "@/components/ui/separator";

const getStatusColor = (status) => {
  const colors = {
    draft: "bg-gray-100 text-gray-800",
    pending_approval: "bg-yellow-100 text-yellow-800",
    active: "bg-green-100 text-green-800",
    paused: "bg-orange-100 text-orange-800",
    closed: "bg-red-100 text-red-800",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
};

const columns = ({
  setIsEditMood,
  setIsOpenModel,
  setSelectedProgram,
  pauseOrResumeAction,
}) => {
  return [
    {
      accessorKey: "name",
      header: () => <div className="p-3">Name</div>,
      cell: ({ row }) => (
        <div className="capitalize p-3">{row.getValue("name")}</div>
      ),
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }) => {
        const type = row.getValue("type");
        return (
          <Badge variant="outline" className="flex items-center gap-1">
            {type === "bbp" ? (
              <>
                <IconTargetArrow stroke={1.75} height={16} width={16} />
                <span>Bug Bounty</span>
              </>
            ) : (
              <>
                <IconShield stroke={2} height={16} width={16} />
                <span>VDP</span>
              </>
            )}
          </Badge>
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status");
        return (
          <Badge className={`capitalize ${getStatusColor(status)}`}>
            {status?.replace("_", " ")}
          </Badge>
        );
      },
    },
    {
      accessorKey: "visibility",
      header: "Visibility",
      cell: ({ row }) => {
        const visibility = row.getValue("visibility");
        return (
          <Badge variant="secondary">
            {visibility === "public" ? "Public" : "Private"}
          </Badge>
        );
      },
    },
    {
      accessorKey: "minReward",
      header: "Reward Range",
      cell: ({ row }) => {
        const min = row.original.minReward || 0;
        const max = row.original.maxReward || "∞";
        return (
          <div className="text-sm">
            ${min} - ${max}
          </div>
        );
      },
    },
    {
      id: "actions",
      enableHiding: false,
      cell: ({ row }) => {
        const program = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => pauseOrResumeAction(true, program._id)}>
                Pause
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => pauseOrResumeAction(false, program._id)}>
                Resume
              </DropdownMenuItem>
              <Separator />
              <DropdownMenuItem
                onClick={() => {
                  setIsEditMood(true),
                    setIsOpenModel(true),
                    setSelectedProgram({ ...program });
                }}
              >
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => window.deleteProgram?.(program._id)}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
};

export default function ProgramList({
  program,
  isLoading = false,
  setIsOpenModel = false,
  setIsEditMood = false,
  setSelectedProgram,
  pagination,
  onPageChange,
  search,
  setSearch,
  pauseOrResumeAction,
}) {
  const [sorting, setSorting] = useState([]);
  const [columnFilters, setColumnFilters] = useState([]);
  const [columnVisibility, setColumnVisibility] = useState({});
  const [rowSelection, setRowSelection] = useState({});

  const table = useReactTable({
    data: program,
    columns: columns({
      setIsEditMood,
      setIsOpenModel,
      setSelectedProgram,
      pauseOrResumeAction,
    }),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  return (
    <Card className="m-3 gap-1 border-0 shadow-none bg-transparent">
      <CardHeader>
        <CardTitle className="text-2xl">Program</CardTitle>
        <CardDescription>List of programs</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="w-full">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-4">
            <Input
              placeholder="Filter name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && onPageChange(1)}
              className="w-full sm:max-w-sm"
              disabled={isLoading}
            />
            <Button
              className="w-full sm:w-auto"
              onClick={() => setIsOpenModel(true)}
              isDisable={isLoading}
            >
              <Plus className="w-4 h-4 mr-2" />
              New Program
            </Button>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center w-full py-8">
              <Loader className="animate-spin w-6 h-6" />
            </div>
          ) : (
            <>
              <div className="overflow-x-auto rounded-md border">
                <Table className="min-w-[600px]">
                  <TableHeader>
                    {table.getHeaderGroups().map((headerGroup) => (
                      <TableRow key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                          <TableHead key={header.id}>
                            {header.isPlaceholder
                              ? null
                              : flexRender(
                                  header.column.columnDef.header,
                                  header.getContext()
                                )}
                          </TableHead>
                        ))}
                      </TableRow>
                    ))}
                  </TableHeader>
                  <TableBody>
                    {table.getRowModel().rows?.length ? (
                      table.getRowModel().rows.map((row) => (
                        <TableRow
                          key={row.id}
                          data-state={row.getIsSelected() && "selected"}
                        >
                          {row.getVisibleCells().map((cell) => (
                            <TableCell key={cell.id}>
                              {flexRender(
                                cell.column.columnDef.cell,
                                cell.getContext()
                              )}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell
                          colSpan={columns.length}
                          className="h-24 text-center"
                        >
                          No results.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-4">
                <div className="text-sm text-muted-foreground">
                  Page {pagination.page} of {pagination.totalPages} — Total{" "}
                  {pagination.totalEntries} entries
                </div>
                <div className="flex justify-center sm:justify-end gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(pagination.page - 1)}
                    disabled={pagination.page <= 1 || isLoading}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(pagination.page + 1)}
                    disabled={
                      pagination.page >= pagination.totalPages || isLoading
                    }
                  >
                    Next
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

import React, { useMemo } from "react";
import { MaterialReactTable, useMaterialReactTable, type MRT_ColumnDef } from "material-react-table";
import { useTheme } from "next-themes";

interface Column {
  key: string;
  label: string;
  headerAlign?: string;
  cellAlign?: string;
}

interface DataTableProps {
  data: any[];
  columns: Column[];
  onRowClick?: (row: any) => void;
  maxHeight?: string;
}

export function DataTable({
  data,
  columns,
  onRowClick,
  maxHeight = "400px",
}: DataTableProps) {
  const { theme } = useTheme();

  // Convert columns to MRT format
  const mrtColumns = useMemo<MRT_ColumnDef<any>[]>(
    () =>
      columns.map((column) => ({
        accessorKey: column.key,
        header: column.label,
        size: 200, // Default size
        Cell: ({ cell }) => (
          <div className={column.cellAlign || "text-left"}>
            {cell.getValue<string>()}
          </div>
        ),
        muiTableHeadCellProps: {
          align: (column.headerAlign?.includes('center') ? 'center' : 
                  column.headerAlign?.includes('right') ? 'right' : 'left') as 'left' | 'center' | 'right',
        },
        muiTableBodyCellProps: {
          align: (column.cellAlign?.includes('center') ? 'center' : 
                  column.cellAlign?.includes('right') ? 'right' : 'left') as 'left' | 'center' | 'right',
        },
      })),
    [columns]
  );

  const table = useMaterialReactTable({
    columns: mrtColumns,
    data,
    enableTopToolbar: false,
    enableBottomToolbar: false,
    enableStickyHeader: true,
    enableStickyFooter: false,
    enablePagination: false,
    enableColumnResizing: false,
    enableColumnActions: false,
    enableSorting: true,
    layoutMode: 'grid',
    muiTableContainerProps: {
      sx: {
        maxHeight,
        width: "100%",
        overflowX: "hidden",
      },
    },
    muiTableBodyCellProps: {
      sx: {
        backgroundColor: theme === "dark" ? "hsl(var(--background))" : "hsl(var(--background))",
        color: theme === "dark" ? "hsl(var(--foreground))" : "hsl(var(--foreground))",
        fontWeight: "normal",
        fontSize: "0.75rem", // text-xs equivalent
        fontFamily: "var(--font-sans)",
        padding: "12px",
        borderBottom: "1px solid hsl(var(--border))",
      },
    },
    muiTableHeadCellProps: {
      sx: {
        color: theme === "dark" ? "hsl(var(--muted-foreground))" : "hsl(var(--muted-foreground))",
        fontWeight: "bold",
        fontSize: "0.75rem", // text-xs equivalent
        fontFamily: "var(--font-sans)",
        padding: "12px",
        backgroundColor: theme === "dark" ? "hsl(var(--muted))" : "hsl(var(--muted))",
        borderBottom: "1px solid hsl(var(--border))",
      },
    },
    muiTableProps: {
      sx: {
        fontFamily: "var(--font-sans)",
        backgroundColor: theme === "dark" ? "hsl(var(--background))" : "hsl(var(--background))",
        width: "100%",
        tableLayout: "auto",
      },
    },
    muiTableBodyRowProps: {
      sx: {
        cursor: onRowClick ? 'pointer' : 'default',
        '&:hover': {
          backgroundColor: theme === "dark" ? "hsl(var(--muted))" : "hsl(var(--muted))",
        },
      },
      onClick: (event) => {
        if (onRowClick) {
          const rowIndex = event.currentTarget.getAttribute('data-index');
          if (rowIndex !== null) {
            const rowData = data[parseInt(rowIndex)];
            onRowClick(rowData);
          }
        }
      },
    },
    renderEmptyRowsFallback: () => (
      <div className="h-24 text-center flex items-center justify-center">
        No results.
      </div>
    ),
  });

  return (
    <div className="rounded-md border overflow-hidden">
      <MaterialReactTable table={table} />
    </div>
  );
}

import React, { useMemo } from 'react';
import { MaterialReactTable, useMaterialReactTable, type MRT_ColumnDef } from 'material-react-table';
import { useTheme } from 'next-themes';

interface Column<T> {
  header: string;
  accessor: keyof T | ((item: T) => React.ReactNode);
  className?: string;
}

interface ExhibitTableProps<T extends Record<string, any>> {
  title: string;
  data: T[];
  columns: Column<T>[];
}

export function ExhibitTable<T extends Record<string, any>>({ title, data, columns }: ExhibitTableProps<T>) {
  const { theme } = useTheme();

  // Convert columns to MRT format
  const mrtColumns = useMemo<MRT_ColumnDef<T>[]>(
    () =>
      columns.map((column, index) => ({
        accessorKey: `column_${index}`,
        header: column.header,
        size: 200, // Default size
        Cell: ({ row }) => {
          const item = row.original;
          return (
            <div className={column.className || "text-left"}>
              {typeof column.accessor === 'function' 
                ? column.accessor(item)
                : String(item[column.accessor as keyof T])}
            </div>
          );
        },
        muiTableHeadCellProps: {
          align: 'left' as const,
        },
        muiTableBodyCellProps: {
          align: 'left' as const,
        },
      })),
    [columns]
  );

  const table = useMaterialReactTable({
    columns: mrtColumns,
    data: data || [],
    enableTopToolbar: false,
    enableBottomToolbar: false,
    enableStickyHeader: true,
    enableStickyFooter: false,
    enablePagination: false,
    enableColumnResizing: false,
    enableColumnActions: false,
    enableSorting: false,
    layoutMode: 'grid',
    muiTableContainerProps: {
      sx: {
        maxHeight: "400px",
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
        padding: "8px",
        borderBottom: "1px solid hsl(var(--border))",
      },
    },
    muiTableHeadCellProps: {
      sx: {
        color: theme === "dark" ? "hsl(var(--muted-foreground))" : "hsl(var(--muted-foreground))",
        fontWeight: "bold",
        fontSize: "0.75rem", // text-xs equivalent
        fontFamily: "var(--font-sans)",
        padding: "8px",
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
        '&:hover': {
          backgroundColor: theme === "dark" ? "hsl(var(--muted))" : "hsl(var(--muted))",
        },
      },
    },
  });

  if (!data || data.length === 0) return null;

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <div className="rounded-md border overflow-hidden">
        <MaterialReactTable table={table} />
      </div>
    </div>
  );
} 
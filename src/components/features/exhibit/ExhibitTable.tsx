import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

interface Column<T> {
  header: string;
  accessor: keyof T | ((item: T) => React.ReactNode);
  className?: string;
}

interface ExhibitTableProps<T> {
  title: string;
  data: T[];
  columns: Column<T>[];
}

export function ExhibitTable<T>({ title, data, columns }: ExhibitTableProps<T>) {
  if (!data || data.length === 0) return null;

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <TableContainer component={Paper} className="[&_.MuiTableCell-root]:!p-2 [&_.MuiTableCell-root]:!font-sans [&_.MuiTableCell-root]:!text-sm">
        <Table size="small">
          <TableHead>
            <TableRow>
              {columns.map((column, index) => (
                <TableCell key={index}>{column.header}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((item, rowIndex) => (
              <TableRow key={rowIndex}>
                {columns.map((column, colIndex) => (
                  <TableCell 
                    key={colIndex}
                    className={column.className}
                  >
                    {typeof column.accessor === 'function' 
                      ? column.accessor(item)
                      : String(item[column.accessor])}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
} 
import React from 'react';
import { ExhibitTable } from '../ExhibitTable';
import { ExhibitDocument } from '@prisma/client';

interface DocumentsTableProps {
  documents: ExhibitDocument[];
}

export function DocumentsTable({ documents }: DocumentsTableProps) {
  const columns = [
    { 
      header: 'File Description', 
      accessor: (item: ExhibitDocument) => item.FileName || ''
    },
  ];

  return (
    <ExhibitTable
      title="Documents"
      data={documents}
      columns={columns}
    />
  );
} 
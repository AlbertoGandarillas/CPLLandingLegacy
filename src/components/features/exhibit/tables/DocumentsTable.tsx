import React from 'react';
import { ExhibitTable } from '../ExhibitTable';
import { CPLExhibitDocuments } from '@prisma/client';

interface DocumentsTableProps {
  documents: CPLExhibitDocuments[];
}

export function DocumentsTable({ documents }: DocumentsTableProps) {
  const columns = [
    { 
      header: 'File Description', 
      accessor: (item: CPLExhibitDocuments) => item.FileDescription || item.FileName || ''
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
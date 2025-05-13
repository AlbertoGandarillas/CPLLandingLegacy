import React from 'react';
import { ExhibitTable } from '../ExhibitTable';
import { CPLRubric } from '@prisma/client';

interface RubricsTableProps {
  rubrics: CPLRubric[];
}

export function RubricsTable({ rubrics }: RubricsTableProps) {
  const columns = [
    { header: 'Rubric Item', accessor: 'Rubric' as const },
    { header: 'Score Range', accessor: 'ScoreRange' as const },
    { header: 'Min Score', accessor: 'MinScore' as const },
  ];

  return (
    <ExhibitTable
      title="Rubrics"
      data={rubrics}
      columns={columns}
    />
  );
} 
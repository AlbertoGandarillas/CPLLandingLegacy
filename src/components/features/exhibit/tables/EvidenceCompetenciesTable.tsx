import React from 'react';
import { ExhibitTable } from '../ExhibitTable';
import { CPLEvidenceCompetency } from '@prisma/client';

interface EvidenceCompetencyWithType extends CPLEvidenceCompetency {
  CompetencyType: { Description: string | null } | null;
}

interface EvidenceCompetenciesTableProps {
  evidence: EvidenceCompetencyWithType[];
}

export function EvidenceCompetenciesTable({ evidence }: EvidenceCompetenciesTableProps) {
  const columns = [
    { 
      header: 'Evidence of Competency', 
      accessor: (item: EvidenceCompetencyWithType) => item.CompetencyType?.Description || ''
    },
    { 
      header: 'Public Notes', 
      accessor: (item: EvidenceCompetencyWithType) => item.Notes || ''
    },
    { 
      header: 'Current/Active', 
      accessor: (item: EvidenceCompetencyWithType) => item.ActiveCurrent ? 'Yes' : 'No'
    },
  ];

  return (
    <ExhibitTable
      title="Evidence Competencies"
      data={evidence}
      columns={columns}
    />
  );
} 
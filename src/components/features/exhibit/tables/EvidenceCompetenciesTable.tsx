import React from 'react';
import { ExhibitTable } from '../ExhibitTable';
import { ExhibitEvidence } from '@prisma/client';

interface EvidenceCompetencyWithType extends ExhibitEvidence {
  CompetencyType: { Description: string | null } | null;
}

interface EvidenceCompetenciesTableProps {
  evidence: EvidenceCompetencyWithType[];
}

export function EvidenceCompetenciesTable({ evidence }: EvidenceCompetenciesTableProps) {
  const columns = [
    { 
      header: 'Required Evidence Type', 
      accessor: (item: EvidenceCompetencyWithType) => item.CompetencyType?.Description || ''
    },
    { 
      header: 'Public Notes', 
      accessor: (item: EvidenceCompetencyWithType) => item.SubmissionGuidelines || ''
    },
    { 
      header: 'Current/Active', 
      accessor: (item: EvidenceCompetencyWithType) => item.Active ? 'Yes' : 'No'
    },
  ];

  return (
    <ExhibitTable
      title="Required Evidence"
      data={evidence}
      columns={columns}
    />
  );
} 
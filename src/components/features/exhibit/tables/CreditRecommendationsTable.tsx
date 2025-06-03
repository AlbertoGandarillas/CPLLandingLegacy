import React from 'react';
import { ExhibitTable } from '../ExhibitTable';
import { ACEExhibitCriteria } from '@prisma/client';

interface CreditRecommendationWithCourse extends ACEExhibitCriteria {
  Course: { CIDNumber: string | null } | null;
}

interface CreditRecommendationsTableProps {
  recommendations: CreditRecommendationWithCourse[];
}

export function CreditRecommendationsTable({ recommendations }: CreditRecommendationsTableProps) {
  const columns = [
    { header: 'Credit Recommendation', accessor: 'Criteria' as const },
    { header: 'CID Number', accessor: (item: CreditRecommendationWithCourse) => item.Course?.CIDNumber || '' },
    { 
      header: 'Public Notes', 
      accessor: (item: CreditRecommendationWithCourse) => (
        <div className="text-xs" dangerouslySetInnerHTML={{ __html: item.Notes || '' }} />
      ),
    },
  ];

  return (
    <ExhibitTable
      title="Credit Recommendations"
      data={recommendations}
      columns={columns}
    />
  );
} 
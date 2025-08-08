"use client";
import React, { Suspense } from 'react';
import { useExhibits, ExhibitWithRelations } from '@/hooks/useExhibits';
import { ExhibitHeader } from './ExhibitHeader';
import { CreditRecommendationsTable } from './tables/CreditRecommendationsTable';
import { RubricsTable } from './tables/RubricsTable';
import { EvidenceCompetenciesTable } from '@/components/shared/EvidenceCompetenciesTable';
import { DocumentsTable } from './tables/DocumentsTable';
import SkeletonWrapper from '@/components/shared/SkeletonWrapper';

interface ExhibitInfoProps {
    exhibitId: string;
}

function ExhibitContent({ exhibit }: { exhibit: ExhibitWithRelations }) {
    return (
        <div className="space-y-6 text-sm">
            <ExhibitHeader exhibit={exhibit} />

            {exhibit.AceType === 4 && (
                <>
                    {exhibit.CreditRecommendations && exhibit.CreditRecommendations.length > 0 && (
                        <CreditRecommendationsTable recommendations={exhibit.CreditRecommendations} />
                    )}

                    {exhibit.Rubrics && exhibit.Rubrics.length > 0 && (
                        <RubricsTable rubrics={exhibit.Rubrics} />
                    )}

                    <EvidenceCompetenciesTable exhibitId={exhibit.ID.toString()} />

                    {exhibit.CPLDocuments && exhibit.CPLDocuments.length > 0 && (
                        <DocumentsTable documents={exhibit.CPLDocuments} />
                    )}
                </>
            )}
        </div>
    );
}

export default function ExhibitInfo({ exhibitId }: ExhibitInfoProps) {
    const { data, isLoading } = useExhibits({ exhibitId });

    if (isLoading) {
        return <SkeletonWrapper isLoading={true} fullWidth={true} variant="loading" />;
    }

    if (!data || 'metadata' in data) {
        return null;
    }

    const exhibit = data as ExhibitWithRelations;

    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ExhibitContent exhibit={exhibit} />
        </Suspense>
    );
}

import React from 'react';
import { ACEExhibit } from '@prisma/client';

interface ExhibitHeaderProps {
  exhibit: ACEExhibit;
}

export function ExhibitHeader({ exhibit }: ExhibitHeaderProps) {
  if (exhibit.AceType === 4) {
    return (
      <>
        <h2 className="text-lg font-bold">{exhibit.Title}</h2>
        <div className='flex gap-2'>
          <span className="font-bold">ID:</span> {exhibit.AceID}
          <span className="font-bold">Version Number:</span> {exhibit.VersionNumber}
          <span className="font-bold">Exhibit Dates:</span> {exhibit.StartDate ? `${new Date(exhibit.StartDate).toLocaleDateString('en-US', {month: '2-digit', year: '2-digit'})} - ${exhibit.EndDate ? new Date(exhibit.EndDate).toLocaleDateString('en-US', {month: '2-digit', year: '2-digit'}) : 'Pres'}` : ''}
          <span className="font-bold">Team Review Date:</span> {exhibit.TeamRevd ? new Date(exhibit.TeamRevd).toLocaleDateString('en-US', {month: '2-digit', day: '2-digit', year: 'numeric'}) : ''}
          {exhibit.EstimatedUnits && (
            <>
              <span className="font-bold">Estimated Hours:</span>
              {exhibit.EstimatedUnits}
            </>
          )}
        </div>
      </>
    );
  }

  return (
    <div 
      className="prose max-w-none text-sm [&_li]:list-disc [&_li]:ml-4 [&_h1]:font-bold [&_.data-label]:font-bold [&_.data-label]:px-2 [&_.page-title]:hidden [&_.title]:text-lg [&_.title]:font-bold"
      dangerouslySetInnerHTML={{ __html: (exhibit.ExhibitDisplay || '').replace(/Ace Id/g, 'ID') }}
    />
  );
} 
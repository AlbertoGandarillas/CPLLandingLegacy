"use client";
import { useQuery } from "@tanstack/react-query";
import { ExhibitEvidence, EvidenceType } from "@prisma/client";

interface EvidenceCompetencyWithType extends ExhibitEvidence {
  CompetencyType: {
    ID: number;
    Description: string | null;
    CreatedBy: number | null;
    CreatedOn: Date | null;
    Active: boolean | null;
    SortOrder: number | null;
  } | null;
}

export function useEvidenceCompetency(exhibitId: string) {
  return useQuery({
    queryKey: ["evidenceCompetency", exhibitId],
    queryFn: async () => {
      const response = await fetch(`/api/evidence-competencies/${exhibitId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch evidence competency");
      }
      return response.json() as Promise<EvidenceCompetencyWithType[]>;
    },
  });
}

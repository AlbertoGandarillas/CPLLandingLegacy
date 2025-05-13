"use client";
import { useQuery } from "@tanstack/react-query";
import { ACEExhibit, CPLRubric, CPLEvidenceCompetency, CPLExhibitDocuments, ACEExhibitCriteria } from "@prisma/client";

export interface ExhibitWithRelations extends ACEExhibit {
  Rubrics: CPLRubric[];
  Evidence: (CPLEvidenceCompetency & {
    CompetencyType: {
      ID: number;
      Description: string | null;
      CreatedBy: number | null;
      CreatedOn: Date | null;
      Active: boolean | null;
      SortOrder: number | null;
    } | null;
  })[];
  CPLDocuments: CPLExhibitDocuments[];
  CreditRecommendations: (ACEExhibitCriteria & {
    Course: {
      CIDNumber: string | null;
      course_title: string | null;
      course_number: string | null;
      Units: string | null;
    } | null;
  })[];
}

interface ExhibitsResponse {
  data: ExhibitWithRelations[];
  metadata: {
    totalCount: number;
    currentPage: number;
    pageSize: number;
    totalPages: number;
    hasMore: boolean;
  };
}

interface UseExhibitsOptions {
  exhibitId?: string | null;
  page?: number;
  limit?: number;
  searchTerm?: string;
  cplType?: number;
  learningMode?: number;
  collegeId?: number;
}

export function useExhibits({
  exhibitId = null,
  page = 1,
  limit = 10,
  searchTerm,
  cplType,
  learningMode,
  collegeId,
}: UseExhibitsOptions = {}) {
  // Build query parameters
  const queryParams = new URLSearchParams();
  if (exhibitId) queryParams.set("id", exhibitId);
  if (page) queryParams.set("page", page.toString());
  if (limit) queryParams.set("limit", limit.toString());
  if (searchTerm) queryParams.set("searchTerm", searchTerm);
  if (cplType) queryParams.set("cplType", cplType.toString());
  if (learningMode) queryParams.set("learningMode", learningMode.toString());
  if (collegeId) queryParams.set("collegeId", collegeId.toString());

  return useQuery({
    queryKey: ["exhibits", exhibitId, page, limit, searchTerm, cplType, learningMode, collegeId],
    queryFn: async () => {
      const response = await fetch(`/api/exhibits?${queryParams.toString()}`);
      if (!response.ok) {
        throw new Error("Failed to fetch exhibits");
      }
      
      // If fetching a single exhibit, return it directly
      if (exhibitId) {
        return response.json() as Promise<ExhibitWithRelations>;
      }
      
      // Otherwise return the paginated response
      return response.json() as Promise<ExhibitsResponse>;
    },
  });
}
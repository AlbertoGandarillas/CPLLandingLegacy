import { ViewCPLCourses, ViewCPLCreditRecommendations, ViewCPLEvidenceCompetency, ViewCPLIndustryCertifications, StudentLearningOutcome } from "@prisma/client";

export interface ExtendedViewCPLCourses extends ViewCPLCourses {
  IndustryCertifications?: (ViewCPLIndustryCertifications & {
    evidenceCompetencies?: ViewCPLEvidenceCompetency[];
  })[];
  StudentLearningOutcomes?: StudentLearningOutcome[];
}

"use client";
import React, { useMemo } from "react";
import { useEvidenceCompetency } from "@/hooks/useEvidenceCompetency";
import { ExhibitEvidence } from "@prisma/client";
import {
  MaterialReactTable,
  useMaterialReactTable,
  type MRT_ColumnDef,
} from "material-react-table";
import { useTheme } from "next-themes";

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

interface EvidenceCompetenciesTableProps {
  exhibitId: string;
}

export function EvidenceCompetenciesTable({ exhibitId }: EvidenceCompetenciesTableProps) {
  const { data, isLoading } = useEvidenceCompetency(exhibitId);
  const { theme } = useTheme();
  console.log('EvidenceCompetenciesTable - data:', data);

  // Transform the data to flatten the nested structure
  const transformedData = data?.map((item: EvidenceCompetencyWithType) => ({
    ...item,
    evidenceDescription: item.CompetencyType?.Description || 'No description available',
    submissionGuidelines: item.SubmissionGuidelines || 'No guidelines available',
    activeStatus: item.Active === true ? 'Yes' : 'No',
  })) || [];

  console.log('EvidenceCompetenciesTable - transformedData:', transformedData);

  const columns = useMemo<MRT_ColumnDef<typeof transformedData[0]>[]>(
    () => [
      {
        accessorKey: "evidenceDescription",
        header: "Required Evidence Type",
        size: 180,
        Cell: ({ cell }) => (
          <div className="text-left">{cell.getValue<string>()}</div>
        ),
      },
      {
        accessorKey: "submissionGuidelines",
        header: "Public Notes",
        size: 400,
        Cell: ({ cell }) => (
          <div className="text-left">{cell.getValue<string>()}</div>
        ),
      },
      {
        accessorKey: "activeStatus",
        header: "Current/Active",
        size: 150,
        Cell: ({ cell }) => (
          <div className="text-right">{cell.getValue<string>()}</div>
        ),
      },
    ],
    []
  );

  const table = useMaterialReactTable({
    columns,
    data: transformedData,
    enableTopToolbar: false,
    enableBottomToolbar: false,
    enableStickyHeader: true,
    enableStickyFooter: false,
    enablePagination: false,
    enableColumnResizing: false,
    enableColumnActions: false,
    layoutMode: 'grid',
    muiTableContainerProps: { 
      sx: { 
        maxHeight: "300px",
        width: "100%",
        overflowX: "hidden"
      } 
    },
    muiTableBodyCellProps: {
      sx: {
        backgroundColor: theme === "dark" ? "hsl(var(--background))" : "hsl(var(--background))",
        color: theme === "dark" ? "hsl(var(--foreground))" : "hsl(var(--foreground))",
        fontWeight: "normal",
        fontSize: "12px",
        fontFamily: "var(--font-sans)",
        padding: "10px",
      },
    },
    muiTableHeadCellProps: {
      sx: {
        color: theme === "dark" ? "hsl(var(--muted-foreground))" : "hsl(var(--muted-foreground))",
        fontWeight: "bold",
        fontSize: "12px",
        fontFamily: "var(--font-sans)",
        padding: "10px",
      },
    },
    muiTableProps: {
      sx: {
        fontFamily: "var(--font-sans)",
        backgroundColor: theme === "dark" ? "hsl(var(--background))" : "hsl(var(--background))",
        width: "100%",
        tableLayout: "auto"
      }
    },
    muiTableBodyRowProps: {
      sx: {
        cursor: 'pointer',
        '&:hover': {
          backgroundColor: theme === "dark" ? "hsl(var(--muted))" : "hsl(var(--muted))",
        },
      },
    },
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <div className="mt-4 w-full">
      <h3 className="text-lg font-semibold mb-2">Required Evidence</h3>
      <div className="rounded-md border w-full overflow-hidden">
        <MaterialReactTable table={table} />
      </div>
    </div>
  );
}

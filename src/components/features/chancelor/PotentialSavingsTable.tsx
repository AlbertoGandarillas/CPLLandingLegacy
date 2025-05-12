import React, { useState, useEffect } from "react";
import SkeletonWrapper from "@/components/shared/SkeletonWrapper";
import { Input } from "@/components/ui/input";
import { usePotentialSavings } from "@/hooks/usePotentialSavings";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import * as XLSX from "xlsx";
import { Button } from "@/components/ui/button";
import { FileSpreadsheet } from "lucide-react";
import { SummaryStats } from "./SummaryStats";
import CPLChart from "./CPLChart";
import { DropdownCatalogYear } from "@/components/shared/DropdownCatalogYear";
import PotentialSavings from "@/components/shared/PotentialSavings";
import { formatCurrency } from "@/lib/utils";
interface PotentialSavingsTableProps {
  setSelectedCollege?: (CollegeID: string | null) => void;
  hideCPLImpactChart?: boolean;
  onCatalogYearSelect?: (catalogYear: string | null) => void;
  selectedCatalogYear?: string | null;
}

export const PotentialSavingsTable = ({
  setSelectedCollege,
  hideCPLImpactChart = false,
  onCatalogYearSelect,
  selectedCatalogYear: externalSelectedCatalogYear,
}: PotentialSavingsTableProps) => {
  const [filterValue, setFilterValue] = useState("");
  const [selectedType, setSelectedType] = useState<string>("0");
  const [selectedCatalogYear, setSelectedCatalogYear] = useState<string | null>(
    null
  );
  const { data, isLoading, error } = usePotentialSavings(
    selectedType,
    selectedCatalogYear
  );
  useEffect(() => {
    if (externalSelectedCatalogYear !== undefined) {
      setSelectedCatalogYear(externalSelectedCatalogYear);
    }
  }, [externalSelectedCatalogYear]);

  const handleCatalogYearSelect = (yearId: string | null) => {
    console.log("PotentialSavingsTable - Selected Year:", yearId);
    setSelectedCatalogYear(yearId);
    if (onCatalogYearSelect) {
      onCatalogYearSelect(yearId);
    }
  };

  const getSummaryStatsData = React.useMemo(() => {
    if (!data) return [];
    return data
      .filter((item) => item.CollegeID === 0)
      .map((item) => ({
        College: item.College,
        Savings: item.Savings,
        YearImpact: item.YearImpact,
        Combined: item.Combined,
        Students: item.Students,
        AvgUnits: item.AverageUnits,
        Units: item.Units,
        MilitaryCredits: item.MilitaryCredits,
        NonMilitaryCredits: item.NonMilitaryCredits,
        ApprenticeshipCredits: item.ApprenticeshipCredits,
        MilitaryStudents: item.MilitaryStudents,
        NonMilitaryStudents: item.NonMilitaryStudents,
        AprenticeStudents: item.AprenticeStudents,
      }));
  }, [data]);

  const getCPLImpactData = React.useMemo(() => {
    if (!data) return [];
    return data
      .filter((item) => item.CollegeID !== 0)
      .map((item) => ({
        College: item.College,
        Savings: item.Savings,
        YearImpact: item.YearImpact,
        Combined: item.Combined,
        Students: item.Students,
        AvgUnits: item.AverageUnits,
        Units: item.Units,
        ElectiveCredits: item.ElectiveCredits,
        AreaCredits: item.AreaCredits,
        CourseCredits: item.CourseCredits,

      }));
  }, [data]);

  const exportToExcel = (data: any[], fileName: string) => {
    let formattedData = data.map((row) => {
      const baseColumns = {
        College: row.College,
        "Savings & PoF": formatCurrency(row.Savings),
        "20-Year Impact": formatCurrency(row.YearImpact), 
        Combined: formatCurrency(row.Combined),
        Students: Math.round(row.Students).toLocaleString(),
        "Eligible CPL *": Math.round(row.Units).toLocaleString(),
        Avg: Number(row.AverageUnits).toFixed(1),
      };

      if (selectedType === "0") {
        return {
          ...baseColumns,
          "Military Credits": Math.round(row.MilitaryCredits).toLocaleString(),
          "Non-Military Credits": Math.round(row.NonMilitaryCredits).toLocaleString(),
          "Apprenticeship Credits": Math.round(row.ApprenticeshipCredits).toLocaleString(),
          "Military Students": Math.round(row.MilitaryStudents).toLocaleString(),
          "Non-Military Students": Math.round(row.NonMilitaryStudents).toLocaleString(),
          "Apprentice Students": Math.round(row.AprenticeStudents).toLocaleString(),
        };
      } else if (selectedType === "1") {
        return {
          ...baseColumns,
          "Military Credits": Math.round(row.MilitaryCredits).toLocaleString(),
          "Military Students": Math.round(row.MilitaryStudents).toLocaleString(),
        };
      } else if (selectedType === "2") {
        return {
          ...baseColumns,
          "Non-Military Credits": Math.round(row.NonMilitaryCredits).toLocaleString(),
          "Non-Military Students": Math.round(row.NonMilitaryStudents).toLocaleString(),
        };
      } else if (selectedType === "3") {
        return {
          ...baseColumns,
          "Apprentice Credits": Math.round(row.ApprenticeshipCredits).toLocaleString(),
          "Apprentice Students": Math.round(row.AprenticeStudents).toLocaleString(),
        };
      } else {
        return baseColumns;
      }
    });

    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    
    // Adjust column widths based on visible columns
    let colWidths = [
      { wch: 30 }, // College
      { wch: 15 }, // Savings & PoF
      { wch: 15 }, // 20-Year Impact
      { wch: 15 }, // Combined
      { wch: 12 }, // Students
      { wch: 15 }, // Eligible CPL
      { wch: 8 },  // Avg
    ];

    if (selectedType === "0") {
      colWidths = [...colWidths,
        { wch: 15 }, // Military Credits
        { wch: 15 }, // Non-Military Credits
        { wch: 15 }, // Apprenticeship Credits
        { wch: 15 }, // Military Students
        { wch: 15 }, // Non-Military Students
        { wch: 15 }, // Apprentice Students
      ];
    } else if (selectedType === "1") {
      colWidths = [...colWidths,
        { wch: 15 }, // Military Credits
        { wch: 15 }, // Military Students
      ];
    } else if (selectedType === "2") {
      colWidths = [...colWidths,
        { wch: 15 }, // Non-Military Credits
        { wch: 15 }, // Non-Military Students
      ];
    }

    worksheet["!cols"] = colWidths;

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    XLSX.writeFile(workbook, `${fileName}.xlsx`);
  };

  const filteredData = React.useMemo(
    () =>
      data?.filter(
        (item) =>
          item.College &&
          item.College.toLowerCase().includes(filterValue.toLowerCase())
      ) || [],
    [data, filterValue]
  );

  const handleTypeChange = (value: string) => {
    setSelectedType(value || "0");
  };

  const handleRowClick = (CollegeID: string) => {
    if (CollegeID !== "0" && setSelectedCollege) {
      setSelectedCollege(CollegeID === "0" ? null : CollegeID);
    }
  };

  if (isLoading) {
    return (
      <SkeletonWrapper isLoading={true} fullWidth={true} variant="table" />
    );
  }

  if (error) {
    console.error("Error loading Potential Savings:", error);
    return <div>Error loading Potential Savings</div>;
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row items-center sm:justify-between "></div>
      <div className="flex flex-col xl:flex-row gap-4">
        <div
          className={`w-full ${
            hideCPLImpactChart ? "xl:w-full 2xl:w-full" : "xl:w-1/2 2xl:w-3/4"
          }`}
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-1 xl:grid-cols-3 xxl:grid-cols-3 mb-4">
            <div className="lg:col-span-1 md:col-span-1 flex justify-center items-center xl:justify-start">
              <ToggleGroup
                type="single"
                value={selectedType}
                onValueChange={handleTypeChange}
                className="p-1 rounded-lg w-96 bg-muted"
                aria-label="Filter type"
              >
                <ToggleGroupItem
                  value="0"
                  aria-label="Show all data"
                  className="data-[state=on]:bg-white data-[state=on]:text-black"
                >
                  All
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="1"
                  aria-label="Show military data only"
                  className="data-[state=on]:bg-white data-[state=on]:text-black"
                >
                  Military
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="2"
                  aria-label="Show working adult data only"
                  className="data-[state=on]:bg-white data-[state=on]:text-black"
                >
                  Working Adult
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="3"
                  aria-label="Apprentice"
                  className="data-[state=on]:bg-white data-[state=on]:text-black"
                >
                  Apprentice  
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
            <div className="lg:col-span-1 md:col-span-1 text-center">
              <label htmlFor="catalog-year" className="text-xs font-bold pr-2">Academic Year</label>
              <DropdownCatalogYear
                selectedCatalogYear={selectedCatalogYear}
                onCatalogYearSelect={handleCatalogYearSelect}
                className="w-full"
              />
            </div>
            <div className="lg:col-span-1 md:col-span-1 text-center xxl:text-right">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => exportToExcel(filteredData, "PotentialSavings")}
                className="w-40"
                aria-label="Export data to Excel"
              >
                <FileSpreadsheet className="h-4 w-4 mr-2" />
                Export to Excel
              </Button>
            </div>
          </div>
          <div className="w-full mb-4">
            <label htmlFor="college-filter" className="sr-only">Filter Colleges</label>
            <Input
              id="college-filter"
              placeholder="Filter Colleges..."
              value={filterValue}
              onChange={(event) => setFilterValue(event.target.value)}
              className="w-full"
              aria-label="Filter colleges"
            />
          </div>          
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-4 mb-4">
            <SummaryStats
              data={getSummaryStatsData}
              formatCurrency={formatCurrency}
              selectedType={selectedType}
            />
          </div>
          <div>
            <div className="rounded-md border">
              <PotentialSavings setSelectedCollege={handleRowClick} potentialSavingsData={filteredData ?? []} />
            </div>
          </div>
        </div>
        {!hideCPLImpactChart && (
          <div className="w-full xl:w-1/2 2xl:w-1/3">
            <CPLChart data={getCPLImpactData} />
          </div>
        )}
      </div>
    </>
  );
};

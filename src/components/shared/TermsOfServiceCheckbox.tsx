import React, { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { TermsOfServiceDialog } from "./TermsOfServiceDialog";

interface TermsOfServiceCheckboxProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  required?: boolean;
}

export function TermsOfServiceCheckbox({
  checked,
  onCheckedChange,
  required = true,
}: TermsOfServiceCheckboxProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="flex items-start space-x-2">
      <Checkbox
        id="terms"
        checked={checked}
        onCheckedChange={onCheckedChange}
        required={required}
        aria-required={required}
      />
      <div className="grid gap-1.5 leading-none">
        <Label
          htmlFor="terms"
          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          I agree to the{" "}
          <button
            type="button"
            onClick={() => setIsDialogOpen(true)}
            className="text-primary underline hover:text-primary/80"
          >
            Terms of Service
          </button>
          {required && <span className="text-destructive">*</span>}
        </Label>
      </div>
      <TermsOfServiceDialog isOpen={isDialogOpen} onClose={() => setIsDialogOpen(false)} />
    </div>
  );
} 
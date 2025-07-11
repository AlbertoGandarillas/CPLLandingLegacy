import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Loader2, Trash2 } from "lucide-react";
import { FileAttachments } from "./FileAttachments";
import { catalogYearApi } from "@/services/catalogYear";
import { veteranApi } from "@/services/veterans";
import { jstDocumentService } from '@/services/jstDocumentService';
import { useCheckJst } from '@/hooks/useCheckJst';
import { TermsOfServiceCheckbox } from "./TermsOfServiceCheckbox";
import { applicationLogsApi } from "@/services/applicationLogs";

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
  CPLAssistantEmail: string;
  CollegeID?: string;
}

// Helper to convert base64 to Blob
function base64ToBlob(base64: string, mime: string) {
  const byteChars = atob(base64);
  const byteNumbers = new Array(byteChars.length);
  for (let i = 0; i < byteChars.length; i++) {
    byteNumbers[i] = byteChars.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  return new Blob([byteArray], { type: mime });
}

export function ContactForm({
  isOpen,
  onClose,
  CPLAssistantEmail,
  CollegeID,
}: ContactFormProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const { toast } = useToast();
  const checkJst = useCheckJst();
  const resetForm = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setMessage("");
    setFiles([]);
    setTermsAccepted(false);
  };
  useEffect(() => {
    if (!isOpen) {
      resetForm();
    }
  }, [isOpen]);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles((prevFiles) => [...prevFiles, ...Array.from(e.target.files!)]);
    }
  };
  const removeFile = (index: number) => {
    setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!termsAccepted) {
      toast({
        title: "Terms of Service Required",
        description: "Please accept the Terms of Service to continue.",
        variant: "destructive",
      });
      return;
    }
    setIsSubmitting(true);
    try {
      // Process files first to check for JST validation
      const processedFiles = await Promise.all(
        files.map(async (file) => {
          if (file.type === 'application/pdf') {
            try {
              // First check if it's a JST using the new endpoint
              const checkJstResult = await checkJst.mutateAsync(file);
              
              if (checkJstResult.isJST) {
                // If it's a JST, proceed with the existing JST validation and redaction
                console.log(`Checking if ${file.name} is a valid JST...`);
                const checkResult = await jstDocumentService.checkValidJst(file);

                // Only attempt redaction if PDF is valid and readable
                if (checkResult.validPdfFormat && checkResult.readablePDF) {
                  console.log(`${file.name} is a valid JST, attempting to redact...`);
                  const redactResult = await jstDocumentService.redactJstPii(file);
                  
                  if (!redactResult.redactable || redactResult.errorMessage) {
                    console.log(`Failed to redact ${file.name}:`, redactResult);
                    return file; // Return original file if redaction fails
                  }

                  // If redaction was successful, create a new file with the redacted content
                  if (redactResult.redactedJST) {
                    console.log(`Successfully redacted ${file.name}`);
                    const base64Data = redactResult.redactedJST.replace(/^data:application\/pdf;base64,/, '');
                    const redactedBlob = base64ToBlob(base64Data, 'application/pdf');
                    return new File([redactedBlob], file.name, { type: 'application/pdf' });
                  }
                }
                
                // Return original file if PDF validation fails or redaction wasn't attempted
                return file;
              } else {
                // If it's not a JST, include it as a regular PDF
                console.log(`${file.name} is not a JST document. Including as regular PDF.`);
                return file;
              }
            } catch (error: any) {
              console.error('File processing error:', error);
              toast({
                title: "Notice",
                description: `Unable to process "${file.name}". It will not be included in your submission.`,
                variant: "default",
              });
              return null; // Return null to exclude the file
            }
          }
          return file;
        })
      );

      // Filter out null values (excluded files)
      const validFiles = processedFiles.filter((file): file is File => file !== null);

      // Step 1: Submit CPL request
      let cplRequest;
      try {
        const response = await fetch("/api/cpl-request", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstName,
            lastName,
            email,
            hasCCCApplyId: null,
            cccApplyId: null,
            selectedCourses: "[]",
            CollegeID: CollegeID ? parseInt(CollegeID) : undefined,
            unlistedQualifications: message,
          }),
        });

        if (!response.ok) {
          throw new Error(`CPL request failed: ${response.statusText}`);
        }
        cplRequest = await response.json();
      } catch (error: any) {
        throw new Error(
          "Unable to submit your CPL request. Please try again or contact support if the problem persists."
        );
      }

      // Step 2: Get current catalog year
      let currentCatalogYear;
      try {
        currentCatalogYear = await catalogYearApi.getCurrentCatalogYear();
        if (!currentCatalogYear) {
          throw new Error("No active catalog year found");
        }
      } catch (error: any) {
        throw new Error(
          "System configuration error: Unable to determine current catalog year. Please contact support."
        );
      }

      // Step 3: Check if veteran exists and create record if needed
      let veteran;
      try {
        // Check if veteran already exists
        const { exists, veteran: existingVeteran } =
          await veteranApi.checkExisting({
            firstName,
            lastName,
            collegeId: CollegeID ? parseInt(CollegeID) : undefined,
            email,
          });

        if (exists && existingVeteran) {
          // Make sure we have a valid veteran ID and required flags are set
          if (!existingVeteran.id) {
            console.error("Invalid veteran record:", existingVeteran);
            throw new Error(
              "Invalid veteran record structure received from server"
            );
          }
          // Only upload documents if veteran has PotentialStudent and CPLLandingPage flags set
          if (existingVeteran.PotentialStudent && existingVeteran.CPLLandingPage) {
            if (validFiles.length > 0) {
              try {
                await veteranApi.uploadDocuments(
                  existingVeteran.id,
                  await Promise.all(
                    validFiles.map(async (file) => ({
                      VeteranID: existingVeteran.id,
                      Filename: file.name,
                      BinaryData: await convertToBase64(file),
                      FileDescription: file.name,
                      DocumentTypeID: 10,
                      user_id: 1,
                      Field: "student_joint_services",
                    }))
                  )
                );
              } catch (error: any) {
                console.error("Failed to upload documents:", error);
                throw new Error(error.message || "Failed to upload documents. Please try again.");
              }
            }
          }

          veteran = existingVeteran; // Store the veteran for later use
        } else {
          // Create new veteran record with standard notes format
          const currentDate = new Date().toLocaleDateString("en-US", {
            month: "2-digit",
            day: "2-digit",
            year: "numeric",
          });
          const studentPlanNotes = message;

          veteran = await veteranApi.createWithDocuments(
            {
              FirstName: firstName,
              LastName: lastName,
              Email: email,
              CollegeID: CollegeID ? parseInt(CollegeID) : undefined,
              StudentID: null,
              IsValidPdfFormat: null,
              CatalogYear: currentCatalogYear?.ID,
              StudentPlanNotes: studentPlanNotes,
              PotentialStudent: true,
              CPLSearchUpload: false,
              CPLLandingPage: true,
            },
            validFiles
          );
        }

        // Make sure we have a valid veteran object
        if (!veteran) {
          throw new Error("Failed to create or retrieve veteran record");
        }

        let logMessage ="Veteran=" + firstName + " " +  lastName + ", Email= " + email;

        let applicationlog = await applicationLogsApi.create(
         {
           Thread:"0",
           Level:"INFO",
           Logger:"Landing Page Log Api",
           Message: logMessage,
           Exception: "",
           Type:16,
           MenuID:0,
           UserID:0,
           UserName:"",
           UserEmail:"",
           CollegeID:CollegeID ? parseInt(CollegeID) : undefined,
           ActionTaken:"Landing Page CPL Request"
         },

       );
      } catch (error: any) {
        console.error("Veteran processing error:", error);
        throw new Error(
          "Unable to process veteran information. Please try again or contact support."
        );
      }

      const fileData = await Promise.all(
        validFiles.map(async (file) => {
          const base64 = await convertToBase64(file);
          return { name: file.name, type: file.type, data: base64 };
        })
      );
      const payload = {
        firstName,
        lastName,
        email,
        message,
        CPLAssistantEmail,
        files: fileData,
      };

      const response = await fetch("/api/send-cpl-inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        console.error("Failed to send inquiry", response);
        throw new Error("Failed to send inquiry");
      }

      toast({
        title: "Inquiry Sent",
        description: "Your CPL inquiry has been sent successfully.",
        variant: "success",
      });

      onClose();
    } catch (error: any) {
      console.error("Error in form submission:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to process your request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose} aria-labelledby="contact-dialog-title" aria-describedby="contact-dialog-description">
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle id="contact-dialog-title">Contact CPL Assistant</DialogTitle>
          <DialogDescription id="contact-dialog-description">
            Fill out this form to contact the CPL Assistant with your questions or concerns.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4" aria-label="Contact Form">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                placeholder="Enter your first name"
                aria-required="true"
                aria-label="First Name"
              />
            </div>
            <div className="grid gap-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
                placeholder="Enter your last name"
                aria-required="true"
                aria-label="Last Name"
              />
            </div>
          </div>
          <div className="grid gap-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email address"
              aria-required="true"
              aria-label="Email Address"
            />
          </div>
          <div className="grid gap-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              placeholder="Enter your message"
              aria-required="true"
              aria-label="Message"
            />
          </div>
          <FileAttachments
            files={files}
            onFileChange={handleFileChange}
            onRemoveFile={removeFile}
            aria-label="File Attachments"
          />
          <TermsOfServiceCheckbox
            checked={termsAccepted}
            onCheckedChange={setTermsAccepted}
            required
          />
          <div className="flex justify-end">
            <Button 
              type="submit" 
              disabled={isSubmitting || !termsAccepted}
              aria-label={isSubmitting ? "Sending inquiry..." : "Send inquiry"}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                "Send Inquiry"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

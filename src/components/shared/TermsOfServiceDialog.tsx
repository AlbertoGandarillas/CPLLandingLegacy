import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

interface TermsOfServiceDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TermsOfServiceDialog({ isOpen, onClose }: TermsOfServiceDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>MAP Platform – Terms of Service</DialogTitle>
          <DialogDescription>Effective Date: 6/1/2025</DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-[60vh] pr-4">
          <div className="space-y-4 text-sm">
            <p>
              Welcome to the Mapping Articulated Pathways (MAP) Platform, a system developed and administered to support Credit for Prior Learning (CPL) across the California Community Colleges. By accessing or using the MAP Platform, you agree to be bound by the following Terms of Service. If you do not agree with any part of these terms, you may not access or use the platform.
            </p>

            <section>
              <h3 className="font-bold">1. Purpose</h3>
              <p>
                The MAP Platform facilitates the evaluation and documentation of prior learning for the purpose of awarding college credit. It enables faculty, staff, and authorized administrators to manage CPL articulations, student submissions, and approval workflows in a secure, compliant environment.
              </p>
            </section>

            <section>
              <h3 className="font-bold">2. Authorized Use</h3>
              <p>Use of the MAP Platform is restricted to:</p>
              <ul className="list-disc pl-6">
                <li>Authorized personnel from participating California Community Colleges</li>
                <li>Individuals with legitimate educational interests as defined by FERPA</li>
                <li>Platform administrators and contracted service providers supporting MAP operations</li>
              </ul>
              <p>Users agree to access only data and features relevant to their institutional roles and responsibilities.</p>
            </section>

            <section>
              <h3 className="font-bold">3. Data Collection and Use</h3>
              <p>MAP collects or receives from users the following categories of information, including but not limited to:</p>
              <ul className="list-disc pl-6">
                <li>Student Data: Name, date of birth, email, phone number, student ID, academic history, CPL requests, Credit by Exam/Portfolio Review scores, supporting documentation (e.g., military transcripts, certificates), etc.</li>
                <li>System Data: Log activity, approval records, audit trails</li>
              </ul>
              <p>All data is used solely for CPL-related purposes by you and your institution&apos;s authorized users. In the case of Student Data, it is provided either by you, your institutional users, or by the students themselves. Data may not be used for any commercial, unrelated academic, or non-authorized research activities. Data will never be shared or changed by the MAP team or contracted service providers supporting MAP operations without express consent from your institution&apos;s authorized user(s).</p>
              <p>MAP document parsing routines make every effort to redact personally identifiable information (PII) from uploaded documents but cannot guarantee complete redaction. Institutions and their users are solely responsible for managing user access and ensuring appropriate handling of PII in accordance with FERPA and applicable privacy regulations. By uploading documents to MAP, institutions acknowledge their responsibility for securing and managing any sensitive information contained within those documents.</p>
              <p>MAP implements administrative, technical, and physical safeguards designed to protect data from unauthorized access, disclosure, or misuse. Data retention and deletion policies are governed by institutional agreements and applicable law.</p>
            </section>

            <section>
              <h3 className="font-bold">4. Privacy and FERPA Compliance</h3>
              <p>The MAP Platform complies with the Family Educational Rights and Privacy Act (FERPA) and applicable California law. Key privacy provisions include:</p>
              <ul className="list-disc pl-6">
                <li>Role-based access limited to authorized users</li>
                <li>Encryption of all personally identifiable information (PII) in transit and at rest</li>
                <li>Student rights to review, correct, or withdraw their data via their home institution</li>
                <li>Consent verification for student-submitted materials</li>
                <li>No redisclosure of student data without explicit authorization</li>
              </ul>
            </section>

            <section>
              <h3 className="font-bold">5. Access Controls and Confidentiality</h3>
              <p>Data access is restricted to:</p>
              <ul className="list-disc pl-6">
                <li>Authorized MAP team members and designated service providers</li>
                <li>Authorized personnel at participating colleges, with access limited to their own students&apos; data</li>
              </ul>
              <p>All users agree to maintain strict confidentiality and follow institutional and system-level policies for safeguarding student records. Accessing or disclosing any data without proper authorization is strictly prohibited.</p>
            </section>

            <section>
              <h3 className="font-bold">6. Security Practices</h3>
              <p>MAP&apos;s technical infrastructure and policies align with leading industry frameworks, including the Center for Internet Security (CIS) Controls v8.1 and Microsoft Azure Cloud Security Framework.</p>
              <p>Security features include:</p>
              <ul className="list-disc pl-6">
                <li>Real-time threat monitoring</li>
                <li>Secure coding practices</li>
                <li>Regular vulnerability scans and penetration testing</li>
                <li>Multi-factor authentication (2FA)</li>
                <li>Enforced separation between MAP data and unrelated systems</li>
              </ul>
            </section>

            <section>
              <h3 className="font-bold">7. Data Retention and Disposal</h3>
              <p>Student data is retained only for as long as necessary to support CPL processing, compliance, and reporting. Secure data disposal practices are followed when data is no longer needed, in accordance with regulatory and institutional retention schedules. Your institution&apos;s data is solely yours and can be updated or removed by you and your institution&apos;s authorized users at any time.</p>
            </section>

            <section>
              <h3 className="font-bold">8. Incident Response and Breach Notification</h3>
              <p>In the event of a suspected data breach, MAP administrators will:</p>
              <ul className="list-disc pl-6">
                <li>Notify affected parties within 24 hours</li>
                <li>Cooperate fully with institutional and system-level incident response teams</li>
                <li>Take immediate action to mitigate risk and prevent recurrence</li>
              </ul>
            </section>

            <section>
              <h3 className="font-bold">9. Audit and Oversight</h3>
              <p>The MAP Platform maintains detailed audit logs of access and activity to ensure accountability. Participating institutions and system administrators may review these logs for compliance purposes. Platform usage is subject to periodic reviews and quality assurance evaluations.</p>
            </section>

            <section>
              <h3 className="font-bold">10. Termination of Use</h3>
              <p>Accounts may be suspended or terminated if a user is found in violation of these Terms, misuses student data, or attempts unauthorized access.</p>
            </section>

            <section>
              <h3 className="font-bold">11. Limitation of Liability</h3>
              <p>The MAP Platform is provided &quot;as is.&quot; Neither the platform administrators nor affiliated service providers will be held liable for indirect, incidental, or consequential damages arising from use or inability to use the platform, except where required by law.</p>
            </section>

            <section>
              <h3 className="font-bold">12. Modifications</h3>
              <p>These Terms may be updated periodically to reflect changes in law, policy, or platform capabilities. Continued use of the platform after an update constitutes acceptance of the revised terms.</p>
            </section>

            <section>
              <h3 className="font-bold">13. Contact</h3>
              <p>For questions or concerns about these Terms or your access to the MAP Platform, contact: map@rccd.edu, www.map.rccd.edu</p>
            </section>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
} 
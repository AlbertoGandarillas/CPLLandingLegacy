"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronUp, ChevronDown, Upload, LogIn } from "lucide-react";

interface ActionItem {
  name: string;
  iconName: string;
  href: string;
  primary: boolean;
  customColor: string;
}

interface FooterProps {
  actionItems: ActionItem[];
}

const iconMap = {
  upload: Upload,
  logIn: LogIn,
};

export default function Footer({ actionItems }: FooterProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <>
      <div className={`h-${isExpanded ? '28' : '8'} transition-all duration-300`}></div>
      <footer className="fixed bottom-0 left-0 right-0 border-t md:py-0 bg-muted z-50">
        <div className="flex justify-center">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="absolute -top-8 bg-muted p-2 rounded-t-lg border-t border-x"
            aria-label={isExpanded ? "Collapse footer" : "Expand footer"}
          >
            {isExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronUp className="h-4 w-4" />
            )}
          </button>
        </div>
        <div className={`container mx-auto p-2 overflow-hidden transition-all duration-300 ${
          isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-lg font-semibold mb-1">About MAP</h3>
              <p className="text-xs">
                MAP provides approved credit for prior learning opportunities,
                helping students accelerate their educational journey.
              </p>
              <div className="pt-2 text-xs">
                <p>&copy; {new Date().getFullYear()} MAP. All rights reserved.</p>
              </div>
            </div>
            <div className="text-center lg:text-left">
              <h3 className="text-lg font-semibold mb-1">Quick Actions</h3>
              <ul className="space-y-2 text-xs">
                {actionItems.map((item) => {
                  const Icon = iconMap[item.iconName as keyof typeof iconMap];
                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        target="_blank"
                        className="hover:text-primary font-semibold flex items-center justify-center lg:justify-start"
                      >
                        {item.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="text-center lg:text-left">
              <h3 className="text-lg font-semibold mb-1">Contact Us</h3>
              <address className="text-xs not-italic">
                <p>Calvin Gloria, MAP Project Manager</p>
                <p>Riverside Community College District</p>
                <p>3801 Market St, Riverside, CA 92501</p>
                <p>
                  Email:{" "}
                  <a href="mailto:Calvin.Gloria@norcocollege.edu" className="font-semibold" rel="noopener noreferrer">
                    Calvin.Gloria@norcocollege.edu
                  </a>
                </p>
              </address>
            </div>
            <div className="text-center lg:text-left">
              <h3 className="text-lg font-semibold mb-1">Additional Help</h3>
              <p className="text-xs">For additional help, join <a href="https://rccd-edu.zoom.us/j/82983617644?pwd=Z8Z3eCPGCZmE7mcEZq88AXXrGKx3hN.1" target="_blank" className="font-semibold" rel="noopener noreferrer">MAP Office Hours!</a></p>
              <p className="text-xs">For meeting dates and times check our our <a href="https://map.rccd.edu/get-involved/" target="_blank" className="font-semibold" rel="noopener noreferrer">Get Involved page</a>.</p>
            </div>
          </div>
        </div>
        <div className={`flex justify-center p-2 ${isExpanded ? 'hidden' : 'block'}`}>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs hover:text-primary font-semibold flex items-center gap-1"
            aria-label={isExpanded ? "Collapse footer" : "Expand footer"}
          >
            {isExpanded ? "Click to collapse" : "Click to expand"}
          </button>
        </div>
      </footer>
    </>
  );
}

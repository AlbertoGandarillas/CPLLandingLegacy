import React from "react";
import Link from "next/link";

interface ActionItem {
  name: string;
  href: string;
  icon: React.ElementType;
}

interface FooterProps {
  actionItems: ActionItem[];
}

export default function Footer({ actionItems }: FooterProps) {
  return (
    <>
    <div className="h-28"></div>
    <footer className="fixed bottom-0 left-0 right-0 border-t md:py-0 bg-muted z-50">
      <div className="container mx-auto p-2">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-1">About MAP</h3>
            <p className="text-sm">
              MAP provides approved credit for prior learning opportunities,
              helping students accelerate their educational journey.
            </p>
            <div className="mt-8 pt-2 text-sm">
              <p>&copy; {new Date().getFullYear()} MAP. All rights reserved.</p>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-1">Quick Actions</h3>
            <ul className="space-y-2 text-sm">
              {actionItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    target="_blank"
                    className="hover:text-primary flex items-center"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-1">Contact Us</h3>
            <address className="text-sm not-italic">
              <p>Calvin Gloria, MAP Project Manager</p>
              <p>Veterans Resource Center</p>
              <p>2001 Third Street</p>
              <p>Norco, CA 92860</p>
              <p>
                Email:{" "}
                <a href="mailto:Calvin.Gloria@norcocollege.edu">
                  Calvin.Gloria@norcocollege.edu
                </a>
              </p>
            </address>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}

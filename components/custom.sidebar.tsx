"use client";

import {
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { CircleUserRound, Moon, LogOut } from "lucide-react";

// interface FooterSidebarItem {
//   label: string;
//   icon: React.ElementType;
// }

export default function CustomSidebar() {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  // const footerItems: FooterSidebarItem[] = [
  //   {
  //     label: "Profile",
  //     icon: CircleUserRound,
  //   },
  //   {
  //     label: "Dark Mode",
  //     icon: Moon,
  //   },
  // ];

  return (
    <>
      <SidebarHeader className="border-b text-sm">
        <div
          className={`flex items-center ${
            isCollapsed ? "justify-center" : "gap-2 px-2"
          }`}
        >
          <CircleUserRound size={30} strokeWidth={1} className="shrink-0" />

          {!isCollapsed && (
            <div className="p-2">
              <h1 className="font-bold">User Profile</h1>
              <p className="text-[12px] text-[#a0a0b4]">Management System</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup />
        <SidebarGroup />
      </SidebarContent>

      <SidebarFooter>
        <SidebarGroup className="border-t">
          <div
            className={`flex items-center ${isCollapsed ? "justify-center" : "gap-2 px-2"}`}
          >
            <Moon size={18} strokeWidth={2} />
            {!isCollapsed && (
              <h3 className="px-2 font-medium text-sm">Dark Mode</h3>
            )}
          </div>
        </SidebarGroup>

        <SidebarGroup className="border-t text-red-600">
          <div
            className={`flex items-center ${isCollapsed ? "justify-center" : "gap-2 px-2"}`}
          >
            <LogOut size={18} strokeWidth={2} />
            {!isCollapsed && (
              <h3 className="px-2 font-medium text-sm">Logout</h3>
            )}
          </div>
        </SidebarGroup>

        <SidebarGroup className={`border-t ${isCollapsed ? "py-auto" : "p-6"}`}>
          <div
            className={`flex items-center ${isCollapsed ? "justify-center" : "gap-1 px-2"}`}
          >
            <CircleUserRound
              size={38}
              strokeWidth={2}
              className={`bg-gray-200 rounded-full shrink-0 p-2`}
            />

            {!isCollapsed && (
              <div className="p-2">
                <h1 className="font-bold">John Doe</h1>
                <p className="text-[8px] text-[#a0a0b4]">johndoe123@mail.com</p>
              </div>
            )}
          </div>
        </SidebarGroup>
      </SidebarFooter>
    </>
  );
}

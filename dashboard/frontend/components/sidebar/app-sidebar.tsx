"use client";

import * as React from "react";
import Link from "next/link";
import { IconUpload, IconUsers } from "@tabler/icons-react";
import { NavMain } from "@/components/sidebar/nav-main";
import { NavUser } from "@/components/sidebar/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/logo";
import { authClient } from "@/lib/auth-client";

const allNavItems = [
  {
    title: "Cargar",
    url: "/dashboard",
    icon: IconUpload,
  },
  {
    title: "Usuarios",
    url: "/dashboard/users",
    icon: IconUsers,
    adminOnly: true,
  },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { data: session } = authClient.useSession();

  const navItems = React.useMemo(() => {
    return allNavItems.filter((item) => {
      if (item.adminOnly) {
        return session?.user?.role === "admin";
      }
      return true;
    });
  }, [session?.user?.role]);

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-8"
            >
              <Link href="/">
                <Logo />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navItems} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}

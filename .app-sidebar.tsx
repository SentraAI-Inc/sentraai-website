"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  LayoutDashboard,
  ShieldAlert,
  PackageSearch,
  Store,
  Cpu,
  Building2,
  Bell,
  Settings,
  User,
  Shield,
  Layers,
  UserPlus,
  Coins,
} from "lucide-react"
import { useAuth } from "@/lib/auth/authContext"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { activeOrganization, isPlatformAdmin } = useAuth()

  const navHome = [
    { title: "Dashboard", url: "/dashboard", icon: <LayoutDashboard className="size-4" /> },
  ]

  const navEvents = [
    { title: "Security Events", url: "/events", icon: <ShieldAlert className="size-4" /> },
    { title: "Product Watchlist", url: "/watchlist", icon: <PackageSearch className="size-4" /> },
    { title: "Canlı Kurlar", url: "/rates", icon: <Coins className="size-4" /> },
  ]

  const navManagement = [
    { title: "Stores", url: "/stores", icon: <Store className="size-4" /> },
    { title: "Devices", url: "/devices", icon: <Cpu className="size-4" /> },
    { title: "Organizations", url: "/organizations", icon: <Building2 className="size-4" /> },
    { title: "Audit Logs", url: activeOrganization?.organizationId ? `/organizations/${activeOrganization.organizationId}/audit-logs` : "/organizations", icon: <Layers className="size-4" /> },
  ]

  const navPlatform = [
    { title: "Customer Onboarding", url: "/platform/onboarding", icon: <UserPlus className="size-4" /> },
    { title: "Platform Devices", url: "/platform/devices", icon: <Cpu className="size-4" /> },
    { title: "Tenant Management", url: "/platform/management", icon: <Shield className="size-4" /> },
  ]

  const navSecondary = [
    { title: "Notifications", url: "/notifications", icon: <Bell className="size-4" /> },
    { title: "Profile", url: "/profile", icon: <User className="size-4" /> },
    { title: "Settings", url: "/settings", icon: <Settings className="size-4" /> },
  ]

  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/dashboard" />}>
              <Image src="/sentraai-logo.png" alt="" width={32} height={32} className="size-8 shrink-0" />
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-bold tracking-tight">SentraAI</span>
                <span className="truncate text-xs text-muted-foreground">
                  {activeOrganization?.organizationName || "Security Monitoring"}
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navHome} />
        <NavMain items={navEvents} label="Events & Monitoring" />
        <NavMain items={navManagement} label="Management" />
        {isPlatformAdmin && <NavMain items={navPlatform} label="Platform Admin" />}
        <NavSecondary items={navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  )
}

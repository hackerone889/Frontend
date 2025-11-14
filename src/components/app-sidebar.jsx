"use client";

import * as React from "react";
import {
  AudioWaveform,
  Banknote,
  Bell,
  Bug,
  Building2,
  CalendarClock,
  ChartLine,
  Command,
  GalleryVerticalEnd,
  LayoutDashboard,
  MessageSquare,
  Settings,
  ShieldCheck,
  Trophy,
  Users,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { useSelector } from "react-redux";
import { USER_ROLE } from "@/utils/constants/constants";

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutDashboard,
      isActive: true,
      role: [USER_ROLE.COMPANY, USER_ROLE.ADMIN],
    },
    {
      title: "My company",
      url: "/dashboard/my-company",
      icon: Building2,
      role: [USER_ROLE.COMPANY],
    },
    {
      title: "Companies",
      url: "/dashboard/companies",
      icon: Building2,
      role: [USER_ROLE.ADMIN],
    },
    {
      title: "Researchers",
      url: "#",
      icon: Users,
      role: [],
    },
    {
      title: "Programs",
      url: "/dashboard/program",
      icon: ShieldCheck,
      role: [USER_ROLE.COMPANY, USER_ROLE.ADMIN],
    },
    {
      title: "Bug Reports",
      url: "#",
      icon: Bug,
      role: [],
    },
    {
      title: "Payouts",
      url: "#",
      icon: Banknote,
      role: [],
    },
    {
      title: "Trials & Subscriptions",
      url: "#",
      icon: CalendarClock,
      role: [],
    },
    {
      title: "Hall of Fame",
      url: "#",
      icon: Trophy,
      role: [],
    },
    {
      title: "Notification",
      url: "#",
      icon: Bell,
      role: [],
    },
    {
      title: "Support Request",
      url: "#",
      icon: MessageSquare,
      role: [],
    },
    {
      title: "Engagement Analytics",
      url: "#",
      icon: ChartLine,
      role: [],
    },
    {
      title: "Platform Settings",
      url: "#",
      icon: Settings,
      role: [],
    },
  ],
};

export function AppSidebar({ ...props }) {
  const user = useSelector((state) => state.user.data);

  const filteredNavItems = React.useMemo(() => {
    return data.navMain.filter(
      (item) => !item.role || item.role.includes(user?.role)
    );
  }, [user]);

  React.useEffect(() => {
  }, [user, filteredNavItems]);

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={filteredNavItems} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

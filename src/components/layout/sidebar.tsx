"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Award, BarChart3, Bot, LogOut, Settings } from 'lucide-react';
import { COURSES } from "@/lib/data";
import { Icons } from "../icons";

const mainNav = [
  { href: "/progress", label: "Progress", icon: BarChart3 },
  { href: "/quiz", label: "Certification", icon: Award },
  { href: "/personalized-path", label: "AI Path", icon: Bot },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
         <Link href="/" className="hidden items-center gap-2 md:flex">
           <Icons.logo className="h-7 w-7 text-primary" />
           <span className="font-headline text-xl font-bold text-primary">Code Conqueror</span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {mainNav.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <Separator className="my-4" />
        <p className="px-2 pb-2 text-xs font-medium text-muted-foreground">Courses</p>
        <SidebarMenu>
          {COURSES.map((course) => (
            <SidebarMenuItem key={course.id}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(`/courses/${course.id}`)}
                tooltip={{ children: course.title }}
              >
                <Link href={`/courses/${course.id}`}>
                  <course.Icon />
                  <span>{course.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         <Separator className="my-2" />
          <SidebarMenu>
             <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip={{children: 'Settings'}}>
                <Link href="#">
                  <Settings />
                  <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip={{children: 'Logout'}}>
                 <Link href="#">
                  <LogOut />
                  <span>Logout</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
      </SidebarFooter>
    </>
  );
}

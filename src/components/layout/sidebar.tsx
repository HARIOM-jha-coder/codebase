
"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Home, Compass, User, Settings, LogOut, Search, BrainCircuit, CheckSquare, Award } from 'lucide-react';
import { Icons } from "../icons";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { SidebarInput } from "../ui/sidebar";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";

const mainNav = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/progress", label: "My Progress", icon: CheckSquare },
  { href: "/personalized-path", label: "AI Path", icon: BrainCircuit },
  { href: "/quiz", label: "Quiz", icon: Award },
];

const secondaryNav = [
    { href: "/discover", label: "Discover", icon: Compass },
    { href: "/profile", label: "Profile", icon: User },
];

type User = {
    username: string;
};

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const { state } = useSidebar();

  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
        const userData = localStorage.getItem("user");
        if(userData) {
            setUser(JSON.parse(userData));
        }
    } catch(e) {
        console.error("Failed to parse user data", e);
    }
  }, []);


  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    try {
        localStorage.removeItem("user");
        toast({title: "Logged Out", description: "You have been successfully logged out."});
        router.push("/login");
    } catch(e) {
         toast({title: "Error", description: "Failed to log out. Please try again.", variant: 'destructive'});
    }
  };

  return (
    <>
      <SidebarHeader className="p-4">
        {state === 'expanded' ? (
           <Link href="/home" className="flex items-center gap-2">
            <Icons.logo className="h-7 w-7 text-primary" />
            <span className="font-headline text-xl font-bold text-primary">Codebase</span>
          </Link>
        ) : (
          <Icons.logo className="h-7 w-7 text-primary" />
        )}
      </SidebarHeader>

      <SidebarContent className="p-4">
        <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
            <SidebarInput placeholder="Search..." className="pl-9"/>
        </div>
        <SidebarMenu>
          {mainNav.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label, side: 'right' }}
                className="justify-start"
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
         <SidebarMenu>
          {secondaryNav.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label, side: 'right' }}
                className="justify-start"
              >
                <Link href="#">
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-4">
          <Separator className="my-2" />
          <SidebarMenu>
             <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip={{children: 'Settings', side: 'right'}}>
                <Link href="#">
                  <Settings />
                  <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip={{children: 'Logout', side: 'right'}} onClick={handleLogout}>
                 <Link href="#">
                  <LogOut />
                  <span>Logout</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <Separator className="my-2" />
           <div className="flex items-center gap-3 p-2">
                <Avatar className="h-10 w-10">
                    <AvatarImage src="https://picsum.photos/100/100" alt="User" data-ai-hint="person avatar"/>
                    <AvatarFallback>{user?.username?.[0]?.toUpperCase() ?? 'U'}</AvatarFallback>
                </Avatar>
                <div className="overflow-hidden group-data-[collapsible=icon]:hidden">
                    <p className="font-semibold truncate">{user?.username ?? 'User'}</p>
                    <p className="text-xs text-muted-foreground truncate">hjha6656@gmail.com</p>
                </div>
            </div>
      </SidebarFooter>
    </>
  );
}

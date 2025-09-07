"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Menu, Search } from "lucide-react";
import { Button } from "../ui/button";


export function AppHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background px-4 md:px-6">
       <SidebarTrigger className="md:hidden" />
      <div/>
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon">
          <Search className="h-5 w-5"/>
        </Button>
        <Button variant="ghost" size="icon">
          <Menu className="h-5 w-5"/>
        </Button>
      </div>
    </header>
  );
}

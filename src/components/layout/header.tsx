"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Icons } from "@/components/icons";
import Link from 'next/link';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex w-full items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
           <Icons.logo className="h-6 w-6 text-primary" />
           <span className="font-headline text-xl font-bold text-primary">Code Conqueror</span>
        </Link>
        <Avatar>
          <AvatarImage src="https://picsum.photos/100/100" width={100} height={100} alt="User" data-ai-hint="person avatar" />
          <AvatarFallback>CC</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}


'use client';

import { AppSidebar } from '@/components/layout/sidebar';
import { AppHeader } from '@/components/layout/header';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LoadingOverlay } from '@/components/loading-overlay';


export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
        const user = localStorage.getItem('user');
        if (user) {
            setIsAuth(true);
        } else {
            router.replace('/login');
        }
    } catch (e) {
        console.error("Could not verify user", e);
        router.replace('/login');
    } finally {
        setLoading(false);
    }
  }, [router]);

  if (loading) {
    return <LoadingOverlay />;
  }
  
  if (!isAuth) {
    return null;
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <AppSidebar />
      </Sidebar>
      <SidebarInset>
        <AppHeader />
        <main className="min-h-[calc(100vh-4rem)] p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

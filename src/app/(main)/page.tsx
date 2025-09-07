
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LoadingOverlay } from '@/components/loading-overlay';

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      router.replace('/home');
    } else {
      router.replace('/login');
    }
  }, [router]);

  return <LoadingOverlay />;
}

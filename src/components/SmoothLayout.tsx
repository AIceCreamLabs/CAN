'use client';
import { useEffect } from 'react';

export function SmoothLayout({ children }: React.PropsWithChildren<{}>) {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    document.documentElement.style.scrollPaddingTop = '6rem';
  }, []);

  return <>{children}</>;
}

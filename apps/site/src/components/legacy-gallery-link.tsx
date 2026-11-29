'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// The gallery used to live on the home page (/?s=glass#designs, /?c=panels#designs). Links like
// that, in posts and older READMEs, now open the designs page with the same filters.
export function LegacyGalleryLink() {
  const router = useRouter();
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (!['s', 'c', 'view'].some((key) => params.has(key))) return;
    router.replace(`/designs/?${params.toString()}`);
  }, [router]);
  return null;
}

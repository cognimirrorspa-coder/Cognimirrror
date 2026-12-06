'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import AnexoTecnicoPIE_A4 from '@/components/reports/AnexoTecnicoPIE_A4';

export default function AnexoTecnicoPiePage() {
  const router = useRouter();

  return (
    <AnexoTecnicoPIE_A4
      onBack={() => router.push('/dashboard?tab=informes')}
    />
  );
}

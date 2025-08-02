'use client'

import Link from "next/link";
import { useTranslation } from 'react-i18next';
import ClientOnly from './ClientOnly';
import LanguageSwitcher from './LanguageSwitcher';

export default function Sidebar() {
  const { t } = useTranslation();
  return (
    <aside className="flex h-full w-64 flex-col border-r bg-white p-4">
      <div className="mb-8 text-2xl font-bold">AML-Trust</div>
      <nav className="flex flex-col space-y-2 flex-grow">
        <Link href="/dashboard" className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100">
          <ClientOnly>{t('Dashboard')}</ClientOnly>
        </Link>
        <Link href="/checks" className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100">
          <ClientOnly>{t('Checks')}</ClientOnly>
        </Link>
        <Link href="/history" className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100">
          <ClientOnly>{t('Report History')}</ClientOnly>
        </Link>
        <Link href="/promocodes" className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100">
          <ClientOnly>{t('Promocodes')}</ClientOnly>
        </Link>
      </nav>
      <div className="mt-auto">
        <Link href="/top-up" className="block rounded-lg border-2 border-primary p-3 text-center text-sm font-medium text-primary hover:bg-primary/10">
          <ClientOnly>{t('Top Up')}</ClientOnly>
        </Link>
        <LanguageSwitcher />
      </div>
    </aside>
  );
}

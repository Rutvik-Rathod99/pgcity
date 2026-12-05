'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
} from '@heroui/react';
import {
  ArrowUpRight,
  Compass,
  Languages,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import {
  APP_URLS,
  AppearanceQuickControls,
  BrandLogo,
  ThemeToggle,
  useLanguage,
} from '@pgcity/shared';

export function LandingNavbar() {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = React.useState(false);

  const langLabel = language === 'hi' ? 'हिंदी' : language === 'gu' ? 'ગુજરાતી' : 'EN';

  const navItems = [
    { label: 'Overview', href: '/' },
    { label: 'Verified Spaces', href: '/spaces' },
    { label: 'List Your PG', href: '/#partner' },
    { label: 'Appearance', href: '/appearance' },
  ];

  return (
    <Navbar
      isMenuOpen={menuOpen}
      onMenuOpenChange={setMenuOpen}
      maxWidth="xl"
      height="4rem"
      className="app-glass-navbar sticky top-0 z-50 border-b border-[var(--app-glass-border)]"
      classNames={{
        wrapper: 'px-4 sm:px-6',
      }}
    >
      <NavbarContent justify="start" className="gap-3">
        <NavbarMenuToggle
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          className="md:hidden text-slate-700 dark:text-slate-200"
        />
        <NavbarBrand>
          <BrandLogo size="md" badge="SHOWCASE" href="/" subtitle="Verified Ahmedabad Stays" />
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent justify="center" className="hidden md:flex gap-2">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <NavbarItem key={item.href}>
              <Link
                href={item.href}
                className={`px-3 py-1.5 rounded-[var(--app-radius-control)] text-sm font-medium transition-colors ${
                  active
                    ? 'theme-soft-badge border font-semibold'
                    : 'text-slate-600 dark:text-[#B4C2B8] hover:text-slate-900 dark:hover:text-[#F4F7F5] hover:bg-[var(--app-surface-subtle)]'
                }`}
              >
                {item.label}
              </Link>
            </NavbarItem>
          );
        })}
      </NavbarContent>

      <NavbarContent justify="end" className="gap-1.5">
        <NavbarItem>
          <AppearanceQuickControls showExtendedOptions settingsHref="/appearance" />
        </NavbarItem>
        <NavbarItem>
          <ThemeToggle compact />
        </NavbarItem>
        <NavbarItem className="hidden sm:flex">
          <Dropdown placement="bottom-end" className="app-glass-popover">
            <DropdownTrigger>
              <Button
                size="sm"
                variant="light"
                className="h-8 min-w-0 px-2.5 gap-1 rounded-[var(--app-radius-control)] text-xs font-medium text-slate-600 dark:text-[#B4C2B8]"
                startContent={<Languages className="w-3.5 h-3.5" />}
              >
                {langLabel}
              </Button>
            </DropdownTrigger>
            <DropdownMenu
              aria-label="Language"
              selectedKeys={new Set([language])}
              selectionMode="single"
              onSelectionChange={(keys) => {
                const selected = Array.from(keys)[0] as 'en' | 'hi' | 'gu' | undefined;
                if (selected) setLanguage(selected);
              }}
            >
              <DropdownItem key="en">English (India)</DropdownItem>
              <DropdownItem key="hi">हिंदी (Hindi)</DropdownItem>
              <DropdownItem key="gu">ગુજરાતી (Gujarati)</DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </NavbarItem>

        <NavbarItem className="hidden lg:flex">
          <a
            href={APP_URLS.admin}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[var(--app-radius-control)] text-xs font-semibold border border-[var(--app-glass-border)] bg-[var(--app-surface-subtle)] text-slate-700 dark:text-[#D5DDD8] hover:border-[rgba(var(--theme-primary-rgb),0.4)] transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--theme-text)]" />
            Admin Portal
          </a>
        </NavbarItem>

        <NavbarItem>
          <a
            href={APP_URLS.portal}
            className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-[var(--app-radius-control)] text-xs font-bold text-white shadow-sm transition-transform hover:scale-[1.02]"
            style={{
              background: 'var(--theme-gradient)',
              boxShadow: '0 6px 16px -4px rgba(var(--theme-primary-rgb), 0.45)',
            }}
          >
            <Compass className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Launch WebPortal</span>
            <span className="sm:hidden">Portal</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </NavbarItem>
      </NavbarContent>

      <NavbarMenu className="app-glass-panel pt-4 gap-2">
        {navItems.map((item) => (
          <NavbarMenuItem key={item.href}>
            <Link
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2 rounded-[var(--app-radius-control)] text-base font-medium text-slate-800 dark:text-[#F4F7F5] hover:bg-[var(--app-surface-subtle)]"
            >
              {item.label}
            </Link>
          </NavbarMenuItem>
        ))}
        <NavbarMenuItem className="pt-2 border-t border-[var(--app-glass-border)] flex flex-col gap-2">
          <Link
            href="/appearance"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-[var(--app-radius-control)] text-sm font-medium text-[var(--theme-text)]"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Appearance Studio
          </Link>
          <a
            href={APP_URLS.portal}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[var(--app-radius-control)] text-sm font-bold text-white"
            style={{ background: 'var(--theme-gradient)' }}
          >
            Open Student WebPortal (:4001)
          </a>
          <a
            href={APP_URLS.admin}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[var(--app-radius-control)] text-sm font-semibold border border-[var(--app-glass-border)] text-slate-800 dark:text-[#F4F7F5]"
          >
            Open Admin Portal (:4002)
          </a>
        </NavbarMenuItem>
      </NavbarMenu>
    </Navbar>
  );
}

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
} from '@heroui/react';
import {
  ArrowUpRight,
  Compass,
  Languages,
  Menu,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  APP_URLS,
  BrandLogo,
  ThemeToggle,
  useLanguage,
} from '@pgcity/shared';

export function LandingNavbar() {
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const langLabel = language === 'hi' ? 'हिंदी' : language === 'gu' ? 'ગુજરાતી' : 'EN';

  const navItems = [
    { label: 'Overview', href: '/' },
    { label: 'Verified Spaces', href: '/spaces' },
    { label: 'List Your PG', href: '/#partner' },
  ];

  return (
    <Navbar
      isBlurred={false}
      isMenuOpen={menuOpen}
      onMenuOpenChange={setMenuOpen}
      maxWidth="full"
      height="4rem"
      className="app-glass-navbar sticky top-0 z-50 border-b border-[var(--app-glass-border)]"
      classNames={{
        base: 'w-full max-w-full overflow-x-hidden !bg-transparent backdrop-filter-none',
        wrapper: 'px-3 sm:px-6 max-w-7xl mx-auto w-full min-w-0 gap-1.5 sm:gap-2',
      }}
    >
      <NavbarContent justify="start" className="gap-2 min-w-0 shrink-0 !grow-0">
        <Button
          isIconOnly
          size="sm"
          variant="light"
          onPress={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          className="md:hidden min-w-8 w-8 h-8 rounded-full text-slate-700 dark:text-slate-200"
        >
          {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>
        <NavbarBrand className="min-w-0">
          <BrandLogo size="sm" badge="SHOWCASE" href="/" />
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent justify="center" className="hidden md:flex gap-1.5 shrink-0">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <NavbarItem key={item.href}>
              <Link
                href={item.href}
                className={`px-3 py-1.5 rounded-[var(--app-radius-control)] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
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

      <NavbarContent justify="end" className="gap-1.5 shrink-0 !grow-0 flex-nowrap">
        {/* Display Mode (Light / Dark only) */}
        <NavbarItem>
          <ThemeToggle compact />
        </NavbarItem>

        {/* Language Switcher */}
        <NavbarItem>
          <Dropdown placement="bottom-end" disableAnimation className="app-popover-surface">
            <DropdownTrigger>
              <Button
                size="sm"
                variant="bordered"
                aria-label={t('language')}
                className="app-glass-control h-8 min-w-0 shrink-0 whitespace-nowrap px-2.5 gap-1 rounded-full border border-[var(--glass-border-strong)] dark:border-[var(--glass-border)] text-xs leading-normal font-medium text-slate-800 dark:text-[#E2EAE6]"
                startContent={<Languages className="w-3.5 h-3.5 text-[var(--theme-text)] shrink-0" />}
              >
                <span className="hidden sm:inline whitespace-nowrap leading-normal">{langLabel}</span>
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

        <NavbarItem className="hidden sm:flex">
          <a
            href={`${APP_URLS.admin}/login`}
            title="Admin Portal Login (:4002)"
            className="app-glass-control inline-flex items-center gap-1 h-8 px-2.5 rounded-full text-xs font-semibold border border-[var(--glass-border-strong)] dark:border-[var(--glass-border)] text-slate-700 dark:text-[#D5DDD8] hover:border-[rgba(var(--theme-primary-rgb),0.4)] transition-colors whitespace-nowrap"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--theme-text)]" />
            Admin
          </a>
        </NavbarItem>

        <NavbarItem>
          <a
            href={`${APP_URLS.portal}/login`}
            title="Sign In / Open Student WebPortal (:4001)"
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-xs font-bold text-white shadow-sm transition-transform hover:scale-[1.02] whitespace-nowrap"
            style={{
              background: 'var(--theme-gradient)',
              boxShadow: '0 6px 16px -4px rgba(var(--theme-primary-rgb), 0.45)',
            }}
          >
            <Compass className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">WebPortal</span>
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
        <NavbarMenuItem className="pt-2 border-t border-[var(--app-glass-border)] flex flex-col gap-3">
          <a
            href={`${APP_URLS.portal}/login`}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[var(--app-radius-control)] text-sm font-bold text-white"
            style={{ background: 'var(--theme-gradient)' }}
          >
            Sign In to WebPortal (:4001)
          </a>
          <a
            href={`${APP_URLS.portal}/signup`}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[var(--app-radius-control)] text-sm font-semibold border border-[var(--app-glass-border)] text-slate-800 dark:text-[#F4F7F5]"
          >
            Create Resident / Owner Account
          </a>
          <a
            href={`${APP_URLS.admin}/login`}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[var(--app-radius-control)] text-sm font-semibold border border-[var(--app-glass-border)] text-slate-800 dark:text-[#F4F7F5]"
          >
            Admin Console Login (:4002)
          </a>
        </NavbarMenuItem>
      </NavbarMenu>
    </Navbar>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Avatar,
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Tooltip,
} from '@heroui/react';
import {
  ChevronLeft,
  ExternalLink,
  Languages,
  LogOut,
  Menu,
  Settings,
  User as UserIcon,
  X,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSidebar } from '../../context/SidebarContext';
import { BrandLogo } from '../shared/BrandLogo';
import { ThemeToggle } from '../shared/ThemeToggle';
import { AppButton } from '../ui/AppButton';

export interface ShellNavItem {
  key: string;
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
}

export interface ShellNavSection {
  title: string;
  items: ShellNavItem[];
}

export interface ShellQuickLink {
  label: string;
  href: string;
  external?: boolean;
}

interface AppShellProps {
  children: React.ReactNode;
  portalLabel: string;
  portalBadge?: string;
  sections: ShellNavSection[];
  settingsHref?: string;
  profileHref?: string;
  userName?: string;
  userEmail?: string;
  userRoleLabel?: string;
  onLogout?: () => void;
  navbarExtra?: React.ReactNode;
  quickLinks?: ShellQuickLink[];
}

export function AppShell({
  children,
  portalLabel,
  portalBadge,
  sections,
  settingsHref = '/settings',
  profileHref = '/profile',
  userName = 'Guest',
  userEmail,
  userRoleLabel,
  onLogout,
  navbarExtra,
  quickLinks = [],
}: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();
  const { collapsed, toggleSidebar, mobileOpen, toggleMobileSidebar, closeMobileSidebar } = useSidebar();

  React.useEffect(() => {
    closeMobileSidebar();
  }, [pathname, closeMobileSidebar]);

  const langLabel = language === 'hi' ? 'हिंदी' : language === 'gu' ? 'ગુજરાતી' : 'English';

  const activeKey = React.useMemo(() => {
    const allItems = sections.flatMap((s) => s.items);
    const exact = allItems.find((i) => i.href === pathname);
    if (exact) return exact.key;
    const prefix = allItems
      .filter((i) => i.href !== '/')
      .find((i) => pathname.startsWith(i.href));
    return prefix?.key ?? allItems[0]?.key ?? '';
  }, [sections, pathname]);

  return (
    <div className="h-screen h-[100dvh] max-h-[100dvh] overflow-hidden w-full max-w-full pt-[env(safe-area-inset-top)] app-shell-canvas text-[var(--foreground)] flex flex-col transition-colors duration-200 relative">
      {/* Top Navbar */}
      <Navbar
        isBlurred={false}
        maxWidth="full"
        className="app-glass-navbar sticky top-0 z-30 px-2.5 sm:px-4 transition-colors"
        classNames={{
          base: 'w-full max-w-full overflow-x-hidden !bg-transparent backdrop-filter-none',
          wrapper: 'px-0 max-w-full w-full min-w-0 gap-1.5 sm:gap-2.5',
        }}
      >
        <NavbarBrand className="gap-2 min-w-0 flex-1 overflow-hidden">
          <Button
            isIconOnly
            size="sm"
            variant="light"
            onPress={toggleMobileSidebar}
            aria-label={mobileOpen ? t('closeNavMenu') : t('openNavMenu')}
            aria-expanded={mobileOpen}
            className="md:hidden shrink-0 text-slate-700 dark:text-[#DCE5E0] min-w-8 w-8 h-8 rounded-full hover:bg-black/[0.05] dark:hover:bg-white/[0.08]"
          >
            <Menu className="w-5 h-5" strokeWidth={1.75} />
          </Button>
          <div className="app-glass-control flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--glass-border-strong)] dark:border-[var(--glass-border)] min-w-0 max-w-full">
            <span className="w-2 h-2 rounded-full bg-[var(--theme-solid-bg)] shrink-0" />
            <span className="text-xs leading-normal font-semibold truncate min-w-0">{portalLabel}</span>
            {portalBadge && (
              <span className="hidden sm:inline whitespace-nowrap text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full theme-soft-badge border shrink-0">
                {portalBadge}
              </span>
            )}
          </div>
          {quickLinks.length > 0 && (
            <div className="hidden xl:flex items-center gap-1 ml-1 shrink-0">
              {quickLinks.map((lnk) =>
                lnk.external ? (
                  <a
                    key={lnk.href}
                    href={lnk.href}
                    target="_blank"
                    rel="noreferrer"
                    className="app-glass-control inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] leading-normal whitespace-nowrap font-medium text-slate-700 dark:text-[#C5D1CB] hover:text-slate-950 dark:hover:text-white border border-[var(--glass-border)]"
                  >
                    <span>{lnk.label}</span>
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                ) : (
                  <Link
                    key={lnk.href}
                    href={lnk.href}
                    className="app-glass-control inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] leading-normal whitespace-nowrap font-medium text-slate-700 dark:text-[#C5D1CB] border border-[var(--glass-border)]"
                  >
                    {lnk.label}
                  </Link>
                )
              )}
            </div>
          )}
        </NavbarBrand>

        <NavbarContent justify="end" className="gap-1.5 shrink-0 !grow-0 flex-nowrap">
          {navbarExtra}

          {/* Display Mode (Light / Dark) */}
          <NavbarItem>
            <ThemeToggle compact />
          </NavbarItem>

          {/* Language Switcher */}
          <NavbarItem>
            <Dropdown placement="bottom-end" disableAnimation>
              <DropdownTrigger>
                <Button
                  size="sm"
                  variant="bordered"
                  className="app-glass-control text-slate-800 dark:text-[#E2EAE6] font-medium whitespace-nowrap shrink-0 h-8 px-2.5 rounded-full border border-[var(--glass-border-strong)] dark:border-[var(--glass-border)] min-w-0 gap-1"
                  aria-label={t('language')}
                >
                  <Languages className="w-3.5 h-3.5 text-[var(--theme-text)] shrink-0" />
                  <span className="hidden md:inline text-xs leading-normal whitespace-nowrap">{langLabel}</span>
                </Button>
              </DropdownTrigger>
              <DropdownMenu
                aria-label={t('language')}
                selectedKeys={[language]}
                selectionMode="single"
                onAction={(key) => setLanguage(String(key) as 'en' | 'hi' | 'gu')}
              >
                <DropdownItem key="en">English (Global)</DropdownItem>
                <DropdownItem key="hi">हिंदी (Hindi)</DropdownItem>
                <DropdownItem key="gu">ગુજરાતી (Gujarati)</DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarItem>

          <NavbarItem>
            <Dropdown placement="bottom-end" disableAnimation>
              <DropdownTrigger>
                <AppButton
                  type="button"
                  variant="unstyled"
                  size="unstyled"
                  aria-label="Account menu"
                  className="app-glass-control shrink-0 flex items-center gap-2 p-1 lg:pl-1 lg:pr-2.5 lg:py-1 rounded-full border border-[var(--glass-border-strong)] dark:border-[var(--glass-border)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-solid-bg)]"
                >
                  <Avatar name={userName} size="sm" className="w-6 h-6 text-[10px] font-bold bg-[var(--theme-solid-bg)] text-[var(--theme-solid-text)]" />
                  <span className="hidden lg:inline-flex flex-col text-left leading-[1.35]">
                    <span className="text-[11px] font-bold text-slate-900 dark:text-[#F4F7F5]">{userName}</span>
                    {userRoleLabel && (
                      <span className="text-[9px] font-medium text-slate-500 dark:text-[#A1B0A9]">
                        {userRoleLabel}
                      </span>
                    )}
                  </span>
                </AppButton>
              </DropdownTrigger>
              <DropdownMenu aria-label="Account actions" variant="flat" className="w-60 max-w-[calc(100vw-1.5rem)] p-1">
                <DropdownItem key="account_header" isReadOnly textValue={userName} className="pointer-events-none gap-1 py-2">
                  <p className="text-xs font-bold text-slate-900 dark:text-[#F4F7F5] truncate">{userName}</p>
                  {userEmail && <p className="text-[11px] text-slate-500 dark:text-[#A1B0A9] truncate">{userEmail}</p>}
                  {userRoleLabel && (
                    <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider text-[var(--theme-text)]">
                      {userRoleLabel}
                    </span>
                  )}
                </DropdownItem>
                <DropdownItem
                  key="profile"
                  startContent={<UserIcon className="w-4 h-4 text-slate-500 dark:text-[#A1B0A9]" />}
                  onPress={() => router.push(profileHref)}
                >
                  {t('myProfile')}
                </DropdownItem>
                <DropdownItem
                  key="settings"
                  startContent={<Settings className="w-4 h-4 text-slate-500 dark:text-[#A1B0A9]" />}
                  onPress={() => router.push(settingsHref)}
                >
                  {t('settings')}
                </DropdownItem>
                <DropdownItem
                  key="logout"
                  color="danger"
                  className={onLogout ? 'text-rose-700 dark:text-rose-300 font-medium' : 'hidden'}
                  startContent={<LogOut className="w-4 h-4 text-rose-700 dark:text-rose-300" />}
                  onPress={() => onLogout?.()}
                >
                  {t('signOut')}
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarItem>
        </NavbarContent>
      </Navbar>

      {/* Main Container */}
      <div className="flex-1 flex overflow-hidden w-full min-h-0 relative">
        {/* Mobile Backdrop */}
        {mobileOpen && (
          <div
            className="fixed inset-0 bg-slate-950/35 dark:bg-black/60 backdrop-blur-sm z-40 md:hidden"
            onClick={closeMobileSidebar}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`app-glass-sidebar fixed md:static inset-y-0 left-0 z-50 h-[100dvh] max-h-[100dvh] md:h-full md:max-h-full overflow-hidden pt-[env(safe-area-inset-top)] pb-[max(0.25rem,env(safe-area-inset-bottom))] md:pt-0 md:pb-0 flex flex-col shrink-0 transition-[transform,width,visibility] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] w-[min(17.5rem,85vw)] ${
            collapsed ? 'md:w-[70px]' : 'md:w-[252px]'
          } ${
            mobileOpen
              ? 'translate-x-0 visible'
              : '-translate-x-full md:translate-x-0 pointer-events-none md:pointer-events-auto invisible md:visible'
          }`}
        >
          {/* Sidebar Brand Header */}
          <div className="h-14 px-3 flex items-center justify-between border-b border-[var(--glass-hairline)] shrink-0">
            <div className={`min-w-0 overflow-hidden transition-all ${collapsed ? 'md:hidden' : ''}`}>
              <BrandLogo size="sm" badge={portalBadge} href="/" />
            </div>
            {collapsed && (
              <div className="hidden md:flex mx-auto">
                <BrandLogo size="sm" href="/" />
              </div>
            )}
            <AppButton
              type="button"
              variant="unstyled"
              size="unstyled"
              onClick={closeMobileSidebar}
              aria-label={t('closeNavMenu')}
              className="md:hidden p-1.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </AppButton>
            <AppButton
              type="button"
              variant="unstyled"
              size="unstyled"
              onClick={toggleSidebar}
              aria-label="Toggle sidebar"
              className="hidden md:inline-flex p-1.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <ChevronLeft
                strokeWidth={1.75}
                className={`w-4 h-4 transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`}
              />
            </AppButton>
          </div>

          {/* Nav Sections */}
          <div className="flex-1 min-h-0 overflow-y-auto py-4 px-2.5 space-y-5 scrollbar-none">
            {sections.map((section, sidx) => (
              <div key={sidx} className="space-y-1">
                <div
                  className={`px-3 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#7D8F87] truncate ${
                    collapsed ? 'md:hidden' : ''
                  }`}
                >
                  {section.title}
                </div>
                <div className="space-y-1">
                  {section.items.map((item) => {
                    const isActive = item.key === activeKey;
                    const Icon = item.icon;
                    return (
                      <Tooltip
                        key={item.key}
                        content={item.label}
                        placement="right"
                        isDisabled={!collapsed || mobileOpen}
                        delay={200}
                      >
                        <Link
                          href={item.href}
                          onClick={closeMobileSidebar}
                          className={`group relative flex items-center h-10 rounded-full border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-solid-bg)] ${
                            collapsed
                              ? 'w-full justify-start px-3.5 gap-3 md:w-10 md:mx-auto md:justify-center md:px-0 md:gap-0'
                              : 'w-full justify-start px-3.5 gap-3'
                          } ${
                            isActive
                              ? 'app-glass-pill-active text-slate-950 dark:text-[#F4F7F5] font-semibold'
                              : 'border-transparent text-slate-700 dark:text-[#C5D1CB] hover:bg-black/[0.045] dark:hover:bg-white/[0.06] hover:text-slate-950 dark:hover:text-[#F4F7F5]'
                          }`}
                        >
                          <Icon
                            strokeWidth={1.75}
                            className={`shrink-0 w-4 h-4 ${
                              isActive
                                ? 'text-[var(--theme-text)]'
                                : 'text-slate-500 dark:text-[#8FA098] group-hover:text-slate-800 dark:group-hover:text-[#F4F7F5]'
                            }`}
                          />
                          <div className={`flex-1 flex items-center justify-between min-w-0 ${collapsed ? 'md:hidden' : ''}`}>
                            <span className="truncate text-xs">{item.label}</span>
                            {item.badge && (
                              <span
                                className={`ml-2 text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full font-semibold whitespace-nowrap shrink-0 border ${
                                  isActive
                                    ? 'bg-[var(--theme-soft-bg)] border-[var(--theme-soft-border)] text-[var(--theme-text)]'
                                    : 'app-glass-well text-slate-600 dark:text-[#A1B0A9]'
                                }`}
                              >
                                {item.badge}
                              </span>
                            )}
                          </div>
                        </Link>
                      </Tooltip>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Footer */}
          <div className="p-2.5 md:p-3 border-t border-[var(--glass-hairline)] shrink-0">
            <div className="md:hidden flex items-center justify-between gap-2 app-glass-control px-2.5 py-2 rounded-[var(--app-radius-control)] border border-[var(--glass-border-strong)] dark:border-[var(--glass-border)]">
              <Link
                href={profileHref}
                onClick={closeMobileSidebar}
                className="flex items-center gap-2.5 min-w-0 flex-1"
              >
                <Avatar
                  name={userName}
                  size="sm"
                  className="w-8 h-8 shrink-0 text-[11px] font-bold bg-[var(--theme-solid-bg)] text-[var(--theme-solid-text)]"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold leading-normal text-slate-900 dark:text-[#F4F7F5] truncate">
                    {userName}
                  </p>
                  <p className="text-[11px] leading-normal text-slate-500 dark:text-[#A1B0A9] truncate">
                    {userEmail || userRoleLabel || t('myProfile')}
                  </p>
                </div>
              </Link>
              {onLogout && (
                <AppButton
                  type="button"
                  variant="unstyled"
                  size="unstyled"
                  onClick={() => {
                    closeMobileSidebar();
                    onLogout();
                  }}
                  title={t('signOut')}
                  aria-label={t('signOut')}
                  className="p-1.5 rounded-full text-slate-500 hover:text-rose-600 hover:bg-rose-500/10 shrink-0 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </AppButton>
              )}
            </div>
            <div className={`hidden md:flex items-center gap-2 text-[11px] text-slate-600 dark:text-[#A1B0A9] w-full ${collapsed ? 'md:justify-center' : ''}`}>
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block shrink-0" />
              <span className={`truncate font-medium ${collapsed ? 'md:hidden' : ''}`}>{t('cityTagline')}</span>
            </div>
          </div>
        </aside>

        {/* Main Content Viewport */}
        <main className="flex-1 min-w-0 h-full overflow-y-auto overflow-x-hidden px-3.5 sm:px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] transition-all duration-300">
          <div className="w-full min-w-0 max-w-full space-y-5 app-main-container">{children}</div>
        </main>
      </div>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  MessageSquare,
  Database,
  ShoppingCart,
  Sparkles,
  Target,
  PanelLeft,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Chatbot', icon: MessageSquare },
  { href: '/database', label: 'Database', icon: Database },
  { href: '/marketplace', label: 'Marketplace', icon: ShoppingCart },
  { href: '/recommendations', label: 'Rekomendasi', icon: Sparkles },
];

const NavLink = ({ href, label, icon: Icon, pathname }: { href: string; label: string; icon: React.ElementType; pathname: string }) => (
  <Link
    href={href}
    className={cn(
      "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
      pathname === href && "bg-muted text-primary"
    )}
  >
    <Icon className="h-4 w-4" />
    {label}
  </Link>
);

const AppNav = ({ isSheet = false }: { isSheet?: boolean }) => {
  const pathname = usePathname();
  const LinkComponent = isSheet ? 'div' : 'nav';
  return (
    <LinkComponent className="grid items-start gap-2 px-2 text-sm font-medium">
      {navItems.map((item) => (
        <NavLink key={item.href} {...item} pathname={pathname} />
      ))}
    </LinkComponent>
  );
};

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <>
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <Target className="h-6 w-6 text-primary" />
              <span className="font-headline">EnjiAi</span>
            </Link>
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              {navItems.map((item) => (
                <NavLink key={item.href} {...item} pathname={pathname} />
              ))}
            </nav>
          </div>
        </div>
      </div>
      <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="shrink-0">
              <PanelLeft className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="flex flex-col">
            <nav className="grid gap-2 text-lg font-medium">
              <Link
                href="/"
                className="flex items-center gap-2 text-lg font-semibold mb-4"
              >
                <Target className="h-6 w-6 text-primary" />
                <span className="font-headline sr-only">EnjiAi</span>
              </Link>
              {navItems.map((item) => (
                <NavLink key={item.href} {...item} pathname={pathname} />
              ))}
            </nav>
          </SheetContent>
        </Sheet>
        <div className="flex items-center gap-2 font-semibold">
          <Target className="h-6 w-6 text-primary" />
          <span className="font-headline">EnjiAi</span>
        </div>
      </header>
    </>
  );
}

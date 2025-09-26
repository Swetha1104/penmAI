'use client';

import { type PropsWithChildren } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldCheck, Home, BookHeart, History, LogOut, PanelLeft, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const navItems = [
  { href: '/home', label: 'Home', icon: Home },
  { href: '/first-aid', label: 'First Aid', icon: BookHeart },
  { href: '/history', label: 'History', icon: History },
];

function SidebarContent() {
  const pathname = usePathname();
  return (
    <div className="flex h-full flex-col p-4">
      <div className="pt-4 pb-2">
        <Link href="/home" className="flex items-center gap-3 px-4">
          <ShieldCheck className="h-10 w-10 text-primary" />
          <span className="font-headline text-3xl font-bold text-primary">HelpMate</span>
        </Link>
      </div>

      <nav className="mt-8 flex flex-col gap-2">
        {navItems.map((item) => (
          <Button
            key={item.href}
            asChild
            variant={pathname.startsWith(item.href) ? 'secondary' : 'ghost'}
            className="w-full justify-start h-14 text-lg"
          >
            <Link href={item.href}>
              <item.icon className="mr-4 h-6 w-6" />
              {item.label}
            </Link>
          </Button>
        ))}
      </nav>

      <div className="mt-auto">
        <Button asChild variant="ghost" className="w-full justify-start h-14 text-lg">
          <Link href="/">
            <LogOut className="mr-4 h-6 w-6" />
            Logout
          </Link>
        </Button>
      </div>
    </div>
  );
}

export default function AppLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex min-h-screen w-full">
      <aside className="hidden md:block md:w-72 md:flex-shrink-0 md:border-r">
        <SidebarContent />
      </aside>
      <div className="flex w-full flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:justify-end">
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline" className="md:hidden">
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0">
              <SidebarContent />
            </SheetContent>
          </Sheet>
          <div className="flex items-center gap-4">
            <span className="hidden font-semibold sm:inline">John Doe</span>
            <Avatar>
              <AvatarImage src="https://picsum.photos/seed/user/40/40" data-ai-hint="person" />
              <AvatarFallback>
                <User />
              </AvatarFallback>
            </Avatar>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

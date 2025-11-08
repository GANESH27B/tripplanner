'use client';

import { Pill, Zap, ChevronDown, User, Tag, ShoppingCart, Menu } from 'lucide-react';
import { Button } from './ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';

const NavLink = ({ href, children, hasDropdown = false }: { href: string; children: React.ReactNode, hasDropdown?: boolean }) => (
    <a href={href} className="flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-primary">
        {children}
        {hasDropdown && <ChevronDown className="h-4 w-4" />}
    </a>
);


export default function AppHeader() {
  const renderNavLinks = () => (
    <>
      <NavLink href="#" hasDropdown>Medicine</NavLink>
      <NavLink href="#" hasDropdown>Healthcare</NavLink>
      <NavLink href="#">Doctor Consult</NavLink>
      <NavLink href="#" hasDropdown>Lab Tests</NavLink>
      <NavLink href="#">PLUS</NavLink>
      <NavLink href="#" hasDropdown>Health Insights</NavLink>
      <NavLink href="#">Offers</NavLink>
    </>
  );

  return (
    <header className="border-b bg-background sticky top-0 z-50">
        <div className="container mx-auto px-4">
            <div className="flex h-16 items-center justify-between">
                <div className="flex items-center gap-8">
                    <a href="#" className="flex items-center gap-2">
                        <Pill className="h-8 w-8 text-primary" />
                        <span className="text-xl font-bold text-foreground">
                            PharmEasy
                        </span>
                    </a>
                    <div className="hidden md:flex items-center text-sm font-medium text-muted-foreground">
                        <Zap className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="ml-2">Express delivery to</span>
                        <a href="#" className="ml-1 font-bold text-foreground flex items-center">
                            400001 Mumbai
                            <ChevronDown className="h-4 w-4" />
                        </a>
                    </div>
                </div>

                <div className="hidden lg:flex items-center gap-4">
                    <Button variant="ghost" className="flex items-center gap-2">
                        <User className="h-5 w-5" />
                        <span className="text-sm font-medium">Hello, Log in</span>
                    </Button>
                    <Button variant="ghost" className="flex items-center gap-2">
                        <Tag className="h-5 w-5" />
                        <span className="text-sm font-medium">Offers</span>
                    </Button>
                    <Button variant="ghost" className="flex items-center gap-2">
                        <ShoppingCart className="h-5 w-5" />
                        <span className="text-sm font-medium">Cart</span>
                    </Button>
                </div>
                 <div className="lg:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Menu />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right">
                           <div className="flex flex-col gap-6 p-6">
                            {renderNavLinks()}
                            <hr />
                             <Button variant="ghost" className="flex items-center gap-2 justify-start">
                                <User className="h-5 w-5" />
                                <span className="text-sm font-medium">Hello, Log in</span>
                            </Button>
                            <Button variant="ghost" className="flex items-center gap-2 justify-start">
                                <Tag className="h-5 w-5" />
                                <span className="text-sm font-medium">Offers</span>
                            </Button>
                            <Button variant="ghost" className="flex items-center gap-2 justify-start">
                                <ShoppingCart className="h-5 w-5" />
                                <span className="text-sm font-medium">Cart</span>
                            </Button>
                           </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
            <nav className="hidden lg:flex h-12 items-center justify-center gap-6">
              {renderNavLinks()}
            </nav>
        </div>
    </header>
  );
}

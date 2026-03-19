"use client";

import Link from "next/link";

import { routes } from "@/shared/constants/routes";
import { useUiStore } from "@/shared/store/ui-store";
import { Button } from "@/shared/ui/button";
import { Drawer, DrawerContent, DrawerTrigger } from "@/shared/ui/drawer";

const nav = [
  { label: "Shop", href: routes.catalog },
  { label: "Lookbook", href: routes.lookbook },
  { label: "About", href: routes.about },
  { label: "Cart", href: routes.cart }
];

export const MobileNav = () => {
  const open = useUiStore((state) => state.mobileNavOpen);
  const setOpen = useUiStore((state) => state.setMobileNavOpen);

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button variant="ghost" size="sm" className="md:hidden">
          Menu
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="space-y-4 pb-4">
          {nav.map((item) => (
            <Button
              asChild
              key={item.href}
              variant="ghost"
              className="w-full justify-start text-lg"
              onClick={() => setOpen(false)}
            >
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </div>
      </DrawerContent>
    </Drawer>
  );
};
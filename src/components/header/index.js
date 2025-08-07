"use client";
import { AlignJustify } from "lucide-react";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

export default function Header({ user }) {
  const menuItems = [
    {
      id: "home",
      label: "Home",
      path: "/",
      show: true,
    },
    {
      id: "sign-in",
      label: "Login",
      path: "/sign-in",
      show: !user,
    },
    {
      id: "sign-up",
      label: "Register",
      path: "/sign-up",
      show: !user,
    },
    {
      id: "jobs",
      label: "Jobs",
      path: "/jobs",
      show: user,
    },
    {
      id: "activity",
      label: "Activity",
      path: "/activity",
      show: user,
    },
    {
      id: "membership",
      label: "Membership",
      path: "/membership",
      show: user,
    },
    {
      id: "account",
      label: "Account",
      path: "/account",
      show: user,
    },
  ];

  return (
    <div>
      <header className="flex h-16 w-full shrink-0 items-center">
        {/* For Small devices */}
        <Sheet>
          <SheetTrigger asChild>
            <Button className="lg:hidden">
              <AlignJustify className="h-6 w-6" />
              <span className="sr-only">Toggle Navigation Menu</span>
            </Button>
          </SheetTrigger>

          <SheetContent side="left">
            <Link className="mr-6 hidden lg:flex" href={"#"}>
              <h3>KARYAM</h3>
            </Link>

            <div className="grid gap-2 py-6 bg-red-400">
              {menuItems.map((menuItem) =>
                menuItem.show ? (
                  <Link
                    href={menuItem.path}
                    className="flex w-full items-center py-2 px-4 text-lg font-semibold"
                    key={""}
                  >
                    {menuItem.label}
                  </Link>
                ) : null
              )}
              <SignedIn>
                <UserButton />
              </SignedIn>
            </div>
          </SheetContent>
        </Sheet>

        {/* For larger devices */}

        <Link className="hidden lg:flex mr-6 font-bold" href={"/"}>
          KARYAM
        </Link>

        <nav className="ml-auto hidden lg:flex gap-6">
          {menuItems.map((menuItem) =>
            menuItem.show ? (
              <Link
                key={menuItem.id}
                href={menuItem.path}
                className="group inline-flex h-9 w-max items-center rounded-md bg-white px-4 py-2 text-sm font-medium"
              >
                {" "}
                {menuItem.label}{" "}
              </Link>
            ) : null
          )}

          <SignedIn>
            <UserButton />
          </SignedIn>
        </nav>
      </header>
    </div>
  );
}

"use client";

import { RiLoginBoxLine, RiLogoutBoxLine } from "@remixicon/react";
import { cva } from "class-variance-authority";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Avatar from "./Avatar";
import ButtonList from "./ButtonList";
import ButtonMain from "./ButtonMain";
import Logo from "./Logo";

const headerVariants = cva("h-16 w-full bg-white", {
  variants: {
    viewport: {
      mobile: "px-4",
      desktop: "px-14",
      responsive: "px-4 md:px-14",
    },
    showDivider: { true: "border-b border-[#e9e9ec]" },
  },
});

const headerLogo = cva("shrink-0 overflow-hidden", {
  variants: {
    viewport: {
      mobile: "w-8",
      desktop: "w-auto",
      responsive: "w-8 md:w-auto",
    },
  },
});

export default function Header({
  userLogged = true,
  initial,
  showDivider = true,
  viewport = "responsive",
  onLogin,
  onRegister,
  onLogout,
  className,
}) {
  const router = useRouter();

  return (
    <header className={headerVariants({ viewport, showDivider, className })}>
      <div className="mx-auto flex h-full max-w-332 items-center justify-between">
        <Link
          href="/"
          aria-label="SubTracker"
          className={headerLogo({ viewport })}
        >
          <Logo height={32} showText={viewport !== "mobile"} />
        </Link>
        <div className="flex items-center gap-4">
          {userLogged ? (
            <>
              <Avatar size="small" initial={initial} />
              <ButtonList
                breakpoint={viewport}
                leftIcon={RiLogoutBoxLine}
                onClick={onLogout}
              >
                Sair
              </ButtonList>
            </>
          ) : (
            <>
              <ButtonMain
                variant="outlined"
                breakpoint={viewport}
                className="h-10! rounded-sm!"
                onClick={onRegister}
              >
                Cadastre-se
              </ButtonMain>
              <ButtonMain
                breakpoint={viewport}
                className="h-10! rounded-sm!"
                rightIcon={RiLoginBoxLine}
                showRightIcon
                onClick={onLogin ?? (() => router.push("/login"))}
              >
                Entre
              </ButtonMain>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

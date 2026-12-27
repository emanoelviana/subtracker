"use client";
import Text from "../../../components/Text";
import ButtonMain from "../../../components/ButtonMain";
import { RiGoogleFill } from "@remixicon/react";
import Logo from "../../../components/Logo";
import Image from "next/image";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh w-full grid-cols-1 lg:grid-cols-2">
      <div className="hidden lg:relative lg:block lg:min-h-dvh">
        <Image
          src="/images/logo-3d-image.jpeg"
          alt=""
          fill
          className="object-cover"
        />
      </div>
      <section className="flex flex-col items-center justify-center bg-white px-6 py-8">
        <Logo
          className="absolute top-[6%] lg:h-12 lg:w-auto"
          variant="horizontal"
          height={40}
        />
        <div className="flex w-full max-w-100 flex-col gap-8">
          <Text as="h1" variant={"headline-small"} className={"text-center"}>
            Acesse sua conta
          </Text>

          <ButtonMain
            variant={"outlined"}
            showLeftIcon={true}
            leftIcon={RiGoogleFill}
            breakpoint={"responsive"}
            className={"w-full"}
            onClick={async () => {
              await signIn("google", { redirectTo: "/" });
            }}
          >
            Continuar com o Google
          </ButtonMain>
        </div>
      </section>
    </main>
  );
}

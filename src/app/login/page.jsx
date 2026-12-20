"use client";

import Text from "../../components/Text";
import FormField from "../../components/FormField";
import TextFormField from "../../components/TextFormField";
import PasswordFormField from "../../components/PasswordFormField";
import ButtonMain from "../../components/ButtonMain";
import Divider from "../../components/Divider";
import { RiGoogleFill } from "@remixicon/react";
import Logo from "../../components/Logo";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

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
          <form action="/" className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <FormField title={"Email"} component={TextFormField} />
              <FormField
                title="Senha"
                component={PasswordFormField}
                autoComplete="current-password"
              />
            </div>
            <ButtonMain
              breakpoint={"responsive"}
              className={"w-full"}
              onClick={() => router.push("/")}
            >
              Entrar
            </ButtonMain>
            <Divider label="ou" />
            <ButtonMain
              variant={"outlined"}
              showLeftIcon={true}
              leftIcon={RiGoogleFill}
              breakpoint={"responsive"}
              className={"w-full"}
            >
              Continuar com o Google
            </ButtonMain>
          </form>
        </div>
      </section>
    </main>
  );
}

"use client";

import { useRouter } from "next/navigation";
import ButtonMain from "../../../components/ButtonMain";
import FormField from "../../../components/FormField";
import Header from "../../../components/Header";
import PasswordFormField from "../../../components/PasswordFormField";
import Text from "../../../components/Text";
import TextFormField from "../../../components/TextFormField";

export default function SignUp() {
  const router = useRouter();

  return (
    <main className="lg:grid lg:grid-rows-[auto_1fr] min-h-dvh">
      <Header userLogged={false} />
      <section className="flex flex-col gap-6 pt-[16%] lg:pt-[4%] items-center mx-auto max-w-332 px-6 lg:px-0">
        <Text as="h1" variant={"headline-small"}>
          Crie sua conta
        </Text>
        <form action="/" className="flex flex-col gap-10 w-full">
          <div className="flex flex-col gap-6 lg:min-w-120">
            <FormField
              title={"E-mail"}
              name="email"
              placeholder="E-mail"
              component={TextFormField}
            />
            <FormField
              title={"Password"}
              name="password"
              placeholder="Senha"
              component={PasswordFormField}
            />
          </div>
          <ButtonMain type="submit">Criar conta</ButtonMain>
        </form>
        <ButtonMain
          variant={"outlined"}
          className={"w-full"}
          onClick={() => router.push("/login")}
        >
          Voltar
        </ButtonMain>
      </section>
    </main>
  );
}

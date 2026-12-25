import Text from "../../../components/Text";
import ButtonMain from "../../../components/ButtonMain";
import { RiGoogleFill, RiMailLine } from "@remixicon/react";
import Logo from "../../../components/Logo";
import Image from "next/image";
import { signIn } from "auth";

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
          <form
            action={async () => {
              "use server";
              await signIn("google", { redirectTo: "/" });
            }}
            className="flex flex-col gap-6"
          >
            <ButtonMain
              variant={"outlined"}
              showLeftIcon={true}
              leftIcon={RiGoogleFill}
              breakpoint={"responsive"}
              className={"w-full"}
              type="submit"
            >
              Continuar com o Google
            </ButtonMain>
          </form>
          <ButtonMain
            variant={"outlined"}
            showLeftIcon={true}
            leftIcon={RiMailLine}
            breakpoint={"responsive"}
            className={"w-full"}
            onClick={async () => {
              "use server";
              await signIn("email", {
                email: "emanoelvianads@gmail.com",
                callbackUrl: "/dashboard",
                redirect: false,
              });
            }}
          >
            Continuar com Email
          </ButtonMain>
        </div>
      </section>
    </main>
  );
}

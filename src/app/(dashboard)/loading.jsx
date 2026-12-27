import Text from "../../components/Text";

export default function Loading() {
  return (
    <main className="min-h-dvh flex flex-col items-center justify-center">
      <Text as="h1" variant={"title-large"}>
        Carregando...
      </Text>
    </main>
  );
}

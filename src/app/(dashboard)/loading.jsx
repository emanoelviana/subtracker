import Text from "../../components/Text";

export default function Loading() {
  return (
    <main className="flex flex-col items-center justify-center min-h-dvh">
      <Text as="h1" variant={"title-large"}>
        Carregando...
      </Text>
    </main>
  );
}

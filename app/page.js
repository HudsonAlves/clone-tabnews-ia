import Confete from "./confete";

const TABNEWS_URL = "https://www.tabnews.com.br";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${TABNEWS_URL}/api/v1/contents?page=1&per_page=1&strategy=new`,
      {
        next: { revalidate: 60 },
        // Se a API do TabNews demorar, desiste e mostra a mensagem de
        // fallback em vez de travar o build ou a revalidação.
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await buscarTotalDeConteudos();

  return (
    <main className="em-construcao" className="erro-proposital">
      <Confete />
      <h1>Em construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <p className="total">
        {total === null
          ? "Não foi possível carregar o total de conteúdos publicados no TabNews."
          : `${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews`}
      </p>
      <a
        className="botao"
        href={TABNEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Visite o TabNews oficial
      </a>
    </main>
  );
}

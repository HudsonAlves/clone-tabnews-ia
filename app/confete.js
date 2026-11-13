"use client";

import { useEffect, useState } from "react";

// Objeto estático fora do componente: não é recriado a cada renderização.
const ESTILO = { position: "fixed", inset: 0, pointerEvents: "none" };

export default function Confete() {
  const [Confetti, setConfetti] = useState(null);
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  // Carrega a biblioteca só quando o navegador fica ocioso, para não
  // competir com o carregamento e a hidratação da página.
  useEffect(() => {
    // Animação é decorativa: respeita quem pediu menos movimento.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelado = false;
    const agendar = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 1));
    const cancelar = window.cancelIdleCallback ?? clearTimeout;

    const id = agendar(() => {
      import("react-confetti").then((modulo) => {
        if (!cancelado) setConfetti(() => modulo.default);
      });
    });

    return () => {
      cancelado = true;
      cancelar(id);
    };
  }, []);

  // Só acompanha o tamanho da janela enquanto a animação está na tela.
  const animando = Confetti !== null && !terminou;

  useEffect(() => {
    if (!animando) return;

    function atualizarTamanho() {
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    }

    atualizarTamanho();
    window.addEventListener("resize", atualizarTamanho);
    return () => window.removeEventListener("resize", atualizarTamanho);
  }, [animando]);

  if (!animando || !tamanho) return null;

  return (
    <Confetti
      width={tamanho.width}
      height={tamanho.height}
      recycle={false}
      numberOfPieces={400}
      style={ESTILO}
      // Ao fim da animação, desmonta o canvas de tela cheia.
      onConfettiComplete={() => setTerminou(true)}
    />
  );
}

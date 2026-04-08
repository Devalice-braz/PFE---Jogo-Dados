"use client";

import { useState } from "react";
import Dado from "./Dado";

export default function JogoDados() {
  const [rodada, setRodada] = useState(1);
  const [dadosJogador1, setDadosJogador1] = useState([1, 1]);
  const [dadosJogador2, setDadosJogador2] = useState([1, 1]);
  const [vezJogador1, setVezJogador1] = useState(true);
  const [resultadoRodada, setResultadoRodada] = useState("");
  const [placar, setPlacar] = useState({ j1: 0, j2: 0 });
  const [fimJogo, setFimJogo] = useState(false);

  function rolarDado() {
    return Math.floor(Math.random() * 6) + 1;
  }

  function jogarJogador1() {
    const novosDados = [rolarDado(), rolarDado()];
    setDadosJogador1(novosDados);
    setVezJogador1(false);
  }

  function jogarJogador2() {
    const novosDados = [rolarDado(), rolarDado()];
    setDadosJogador2(novosDados);

    const soma1 = dadosJogador1[0] + dadosJogador1[1];
    const soma2 = novosDados[0] + novosDados[1];

    if (soma1 > soma2) {
      setResultadoRodada("Jogador 1 ganhou!");
      setPlacar({ ...placar, j1: placar.j1 + 1 });
    } else if (soma2 > soma1) {
      setResultadoRodada("Jogador 2 ganhou!");
      setPlacar({ ...placar, j2: placar.j2 + 1 });
    } else {
      setResultadoRodada("Empate!");
    }

    if (rodada === 5) {
      setFimJogo(true);
    } else {
      setRodada(rodada + 1);
      setVezJogador1(true);
    }
  }

  function reiniciar() {
    setRodada(1);
    setPlacar({ j1: 0, j2: 0 });
    setFimJogo(false);
    setResultadoRodada("");
    setDadosJogador1([1, 1]);
    setDadosJogador2([1, 1]);
    setVezJogador1(true);
  }

  function resultadoFinal() {
    if (placar.j1 > placar.j2) return "Jogador 1 venceu o jogo!";
    if (placar.j2 > placar.j1) return "Jogador 2 venceu o jogo!";
    return "Empate geral!";
  }

 return (
  <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">
    
    <h1 className="text-4xl font-bold mb-4">🎲 Jogo de Dados</h1>
    <h2 className="text-xl mb-6">Rodada: {rodada}</h2>

    <div className="flex gap-10">

      {/* Jogador 1 */}
      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg text-center">
        <h3 className="text-xl mb-4">Jogador 1</h3>

        <div className="flex justify-center gap-2 mb-4">
          <Dado valor={dadosJogador1[0]} />
          <Dado valor={dadosJogador1[1]} />
        </div>

        <button
          onClick={jogarJogador1}
          disabled={!vezJogador1 || fimJogo}
          className={`px-4 py-2 rounded-lg font-semibold transition 
          ${vezJogador1 && !fimJogo 
            ? "bg-blue-500 hover:bg-blue-600" 
            : "bg-gray-600 cursor-not-allowed"}`}
        >
          Jogar
        </button>
      </div>

      {/* Jogador 2 */}
      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg text-center">
        <h3 className="text-xl mb-4">Jogador 2</h3>

        <div className="flex justify-center gap-2 mb-4">
          <Dado valor={dadosJogador2[0]} />
          <Dado valor={dadosJogador2[1]} />
        </div>

        <button
          onClick={jogarJogador2}
          disabled={vezJogador1 || fimJogo}
          className={`px-4 py-2 rounded-lg font-semibold transition 
          ${!vezJogador1 && !fimJogo 
            ? "bg-green-500 hover:bg-green-600" 
            : "bg-gray-600 cursor-not-allowed"}`}
        >
          Jogar
        </button>
      </div>

    </div>

    <div className="mt-6 text-center">
      <h2 className="text-2xl mb-2">{resultadoRodada}</h2>
      <h3 className="text-lg">Placar: {placar.j1} x {placar.j2}</h3>
    </div>

    {fimJogo && (
      <div className="mt-6 text-center">
        <h2 className="text-2xl font-bold mb-4">{resultadoFinal()}</h2>
        <button
          onClick={reiniciar}
          className="bg-purple-500 hover:bg-purple-600 px-6 py-2 rounded-lg font-semibold transition"
        >
          Jogar Novamente
        </button>
      </div>
    )}
  </div>
);
}
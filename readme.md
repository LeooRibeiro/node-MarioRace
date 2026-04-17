# 🏎️ Mario Kart Race Simulator (Node.js)

---

## 🎮 Sobre o projeto

Este projeto consiste em um **simulador de corrida em terminal**, onde dois personagens são sorteados aleatoriamente e competem ao longo de 5 rodadas. Cada rodada possui um tipo de desafio diferente, exigindo habilidades específicas dos jogadores.

---

## ⚙️ Mecânicas do jogo

- Dois personagens são sorteados aleatoriamente (sem repetição)
- A corrida acontece em **5 rodadas**
- Cada rodada possui um tipo de bloco:
  - **RETA** → usa atributo de velocidade
  - **CURVA** → usa atributo de manobrabilidade
  - **CONFRONTO** → usa atributo de poder

---

## 🎲 Sistema de jogo

- A cada rodada:
  - Um tipo de bloco é sorteado
  - Cada jogador rola um dado (1 a 6)
  - O resultado do dado é somado ao atributo correspondente

- No bloco de confronto:
  - O jogador com maior poder faz o oponente perder 1 ponto (se tiver pontos)

- O vencedor da rodada ganha 1 ponto

---

## 🏆 Condição de vitória

Ao final das 5 rodadas:
- O jogador com mais pontos vence
- Em caso de empate, o jogo termina empatado

---

## 🧠 Conceitos aplicados

- Lógica de programação
- Estruturas condicionais (`if`, `switch`)
- Funções assíncronas (`async/await`)
- Manipulação de arrays e objetos
- Geração de números aleatórios
- Simulação de regras de jogo

---

## 🚀 Tecnologias utilizadas

- Node.js (sem frameworks)
- Typescript

---

## 📌 Objetivo

Praticar fundamentos de desenvolvimento backend com Node.js, criando uma aplicação simples, mas com regras bem definidas e fluxo de execução estruturado.

---

💡 Projeto ideal para treinar lógica, estruturação de código e simulação de sistemas baseados em regras.
  
  <table>
        <tr>
            <td>
                <img src="./docs/header.gif" alt="Mario Kart" width="200">
            </td>
            <td>
                <b>Objetivo:</b>
                <p>Mario Kart é uma série de jogos de corrida desenvolvida e publicada pela Nintendo. Nosso desafio será criar uma lógica de um jogo de vídeo game para simular corridas de Mario Kart, levando em consideração as regras e mecânicas abaixo.</p>
            </td>
        </tr>
    </table>

<h2>Players</h2>
      <table style="border-collapse: collapse; width: 800px; margin: 0 auto;">
        <tr>
            <td style="border: 1px solid black; text-align: center;">
                <p>Mario</p>
                <img src="./docs/mario.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Velocidade: 4</p>
                <p>Manobrabilidade: 3</p>
                <p>Poder: 3</p>
            </td>
             <td style="border: 1px solid black; text-align: center;">
                <p>Peach</p>
                <img src="./docs/peach.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Velocidade: 3</p>
                <p>Manobrabilidade: 4</p>
                <p>Poder: 2</p>
            </td>
              <td style="border: 1px solid black; text-align: center;">
                <p>Yoshi</p>
                <img src="./docs/yoshi.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Velocidade: 2</p>
                <p>Manobrabilidade: 4</p>
                <p>Poder: 3</p>
            </td>
        </tr>
        <tr>
            <td style="border: 1px solid black; text-align: center;">
                <p>Bowser</p>
                <img src="./docs/bowser.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Velocidade: 5</p>
                <p>Manobrabilidade: 2</p>
                <p>Poder: 5</p>
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Luigi</p>
                <img src="./docs/luigi.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Velocidade: 3</p>
                <p>Manobrabilidade: 4</p>
                <p>Poder: 4</p>
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Donkey Kong</p>
                <img src="./docs/dk.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Velocidade: 2</p>
                <p>Manobrabilidade: 2</p>
                <p>Poder: 5</p>
            </td>
        </tr>
    </table>

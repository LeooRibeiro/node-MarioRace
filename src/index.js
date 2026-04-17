const players = [
  {
    NOME: "Mario",
    VELOCIDADE: 4,
    MANOBRABILIDADE: 3,
    PODER: 3,
    PONTOS: 0,
  },
  {
    NOME: "Luigi",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 4,
    PONTOS: 0,
  },
  {
    NOME: "Peach",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 2,
    PONTOS: 0,
  },
  {
    NOME: "Bowser",
    VELOCIDADE: 5,
    MANOBRABILIDADE: 2,
    PODER: 5,
    PONTOS: 0,
  },
  {
    NOME: "Yoshi",
    VELOCIDADE: 2,
    MANOBRABILIDADE: 4,
    PODER: 3,
    PONTOS: 0,
  },
  {
    NOME: "Donkey Kong",
    VELOCIDADE: 4,
    MANOBRABILIDADE: 5,
    PODER: 1,
    PONTOS: 0,
  },
];

async function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

async function getRandomBlock() {
  let random = Math.random();
  let result;

  switch (true) {
    case random < 0.33:
      result = "RETA";
      break;
    case random < 0.66:
      result = "CURVA";
      break;
    default:
      result = "CONFRONTO";
  }
  return result;
}

async function logRollResult(characterName, block, diceResult, attribute) {
  console.log(
    `${characterName}: rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute}`,
  );
}

async function playRaceEngine(character1, character2) {
  for (let round = 1; round <= 5; round++) {
    console.log(`\n🏁 Rodada ${round} 🏁`);
    //sortear bloco
    let block = await getRandomBlock();
    console.log(`Bloco: ${block}`);

    //Rolar os dados
    let diceResult1 = await rollDice();
    let diceResult2 = await rollDice();

    //   Teste de habilidade
    let totalTestSkill1 = 0;
    let totalTestSkill2 = 0;

    if (block === "RETA") {
      totalTestSkill1 = diceResult1 + character1.VELOCIDADE;
      totalTestSkill2 = diceResult2 + character2.VELOCIDADE;

      await logRollResult(
        character1.NOME,
        "VELOCIDADE",
        diceResult1,
        character1.VELOCIDADE,
      );
      await logRollResult(
        character2.NOME,
        "VELOCIDADE",
        diceResult2,
        character2.VELOCIDADE,
      );
    }
    if (block === "CURVA") {
      totalTestSkill1 = diceResult1 + character1.MANOBRABILIDADE;
      totalTestSkill2 = diceResult2 + character2.MANOBRABILIDADE;

      await logRollResult(
        character1.NOME,
        "MANOBRABILIDADE",
        diceResult1,
        character1.MANOBRABILIDADE,
      );
      await logRollResult(
        character2.NOME,
        "MANOBRABILIDADE",
        diceResult2,
        character2.MANOBRABILIDADE,
      );
    }
    if (block === "CONFRONTO") {
      let powerResult1 = diceResult1 + character1.PODER;
      let powerResult2 = diceResult2 + character2.PODER;

      console.log(`${character1.NOME} confrontou com ${character2.NOME} 🥊`);

      await logRollResult(
        character1.NOME,
        "PODER",
        diceResult1,
        character1.PODER,
      );
      await logRollResult(
        character2.NOME,
        "PODER",
        diceResult2,
        character2.PODER,
      );

      if (powerResult1 > powerResult2) {
        console.log(`${character1.NOME} venceu o confronto! ${character2.NOME} perde 1 ponto 🐢`);
        if (character2.PONTOS > 0) character2.PONTOS--;
      }    

      if (powerResult2 > powerResult1) {
        console.log(`${character2.NOME} venceu o confronto! ${character1.NOME} perde 1 ponto 🐢`);
        if (character1.PONTOS > 0) character1.PONTOS--;
      }

      if (powerResult1 === powerResult2) {
        console.log("Empate no confronto! Ninguém perde pontos.");
      }
    }

    // Verificando o vencedor da rodada
    if (totalTestSkill1 > totalTestSkill2) {
      console.log(`${character1.NOME} marcou um ponto!`);
      character1.PONTOS++;
    } else if (totalTestSkill2 > totalTestSkill1) {
      console.log(`${character2.NOME} marcou um ponto!`);
      character2.PONTOS++;
    }

    console.log("---------------------------------------------");
  }
}

async function declareWinner(character1, character2) {
  console.log(`\n🏁 Resultado Final 🏁`);
  console.log(`${character1.NOME}: ${character1.PONTOS} pontos`);
  console.log(`${character2.NOME}: ${character2.PONTOS} pontos`);

  if (character1.PONTOS > character2.PONTOS) 
    console.log(`\n🎉 ${character1.NOME} é o vencedor! 🎉`);
   else if (character2.PONTOS > character1.PONTOS) 
    console.log(`\n🎉 ${character2.NOME} é o vencedor! 🎉`);
   else 
    console.log(`\n🤝 O jogo terminou empatado! 🤝`);
  
}

(async function main() {
  const index1 = Math.floor(Math.random() * players.length);
  let index2 = Math.floor(Math.random() * players.length);

  while (index2 === index1) {
    index2 = Math.floor(Math.random() * players.length);
  }

  const player1 = players[index1];
  const player2 = players[index2];

  console.log(
    `🏎️ 🏁 Bem-vindo ao jogo de corrida entre ${player1.NOME} e ${player2.NOME}...\n`,
  );
  await playRaceEngine(player1, player2);
  await declareWinner(player1, player2);
})();

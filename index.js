
function classificarHeroi(nome, xp) {
    let nivel;

   
    if (xp < 1000) {
        nivel = "Ferro";
    } else if (xp >= 1001 && xp <= 2000) {
        nivel = "Bronze";
    } else if (xp >= 2001 && xp <= 5000) {
        nivel = "Prata";
    } else if (xp >= 5001 && xp <= 7000) {
        nivel = "Ouro";
    } else if (xp >= 7001 && xp <= 8000) {
        nivel = "Platina";
    } else if (xp >= 8001 && xp <= 9000) {
        nivel = "Ascendente";
    } else if (xp >= 9001 && xp <= 10000) {
        nivel = "Imortal";
    } else { // XP maior ou igual a 10.001
        nivel = "Radiante";
    }

    console.log(`O Herói de nome **${nome}** está no nível de **${nivel}**`);
}



const listaDeHerois = [
    { nome: "Aragorn", xp: 500 },     // Esperado: Ferro
    { nome: "Legolas", xp: 1500 },    // Esperado: Bronze
    { nome: "Gimli", xp: 4500 },      // Esperado: Prata
    { nome: "Gandalf", xp: 7500 },    // Esperado: Platina
    { nome: "Frodo", xp: 9500 },      // Esperado: Imortal
    { nome: "Sauron", xp: 12000 },    // Esperado: Radiante
    { nome: "Elrond", xp: 5001 }      // Esperado: Ouro
];


for (let i = 0; i < listaDeHerois.length; i++) {
    const heroi = listaDeHerois[i];
    classificarHeroi(heroi.nome, heroi.xp);
}

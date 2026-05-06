const nomesMeninas = [
    "Helena",
    "Sophia",
    "Valentina",
    "Alice",
    "Laura",
    "Manuela",
    "Liz",
    "Cecília",
    "Isabella",
    "Aurora"
];

const nomesMeninos = [
    "Miguel",
    "Arthur",
    "Heitor",
    "Theo",
    "Davi",
    "Gabriel",
    "Samuel",
    "Bernardo",
    "Noah",
    "Pedro"
];

function nomeMenina() {
    const aleatorio = Math.floor(Math.random() * nomesMeninas.length);
    document.getElementById("resultado").innerText = nomesMeninas[aleatorio];
}

function nomeMenino() {
    const aleatorio = Math.floor(Math.random() * nomesMeninos.length);
    document.getElementById("resultado").innerText = nomesMeninos[aleatorio];
}
"use strict";
//Type Union |  => C’est un type qui accepte plusieurs types de valeurs possibles.
let samaVari;
samaVari = 3;
// console.log(samaVari);
samaVari = 'breukh';
const whoami = (role) => console.log(role);
// console.log(whoami("flower"));
const tab = [3, "lamine", "ali", 4, 5];
function parler(animal) {
    switch (animal.type) {
        case "chien":
            console.log("chien");
            break;
        case "chat":
            console.log("chat");
            break;
        default:
            break;
    }
}

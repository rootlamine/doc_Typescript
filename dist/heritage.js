"use strict";
//C’est repartir d’un type ou d’une structure existante, et le compléter ou le spécialiser.
const rectangle = {
    longuer: 10,
    largeur: 5,
    perimetre: 30
};
const a = {
    id: 1,
    connecter() {
        console.log("Connecté !");
    }
};
// heritage entre classe 
class AnimalHeritage {
    constructor(nom) {
        this.nom = nom;
    }
    parler() {
        console.log(`${this.nom} fait un bruit.`);
    }
}
class ChienHeritage extends AnimalHeritage {
    aboyer() {
        console.log(`${this.nom} aboie.`);
    }
}

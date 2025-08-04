"use strict";
// Constructor, méthode, this
var _a;
class Voiture {
    constructor(marque) {
        this.marque = marque;
    }
    afficher() {
        console.log(`Ceci est une ${this.marque}`);
    }
}
// const v = new Voiture("Toyota");
// v.afficher(); 
// Constructeur privé
class Singleton {
    constructor() { }
    static getInstance() {
        if (!Singleton.instance)
            Singleton.instance = new Singleton();
        return Singleton.instance;
    }
}
//  new Singleton() interdit
const obj = Singleton.getInstance();
// propriete public et privee
class User {
    constructor(nom, mdp) {
        this.nom = nom;
        this.motDePasse = mdp;
    }
    afficherNom() {
        console.log(this.nom);
    }
}
const u = new User("lamine", "pass123");
class Produit {
    constructor(id) {
        this.id = id;
    }
}
// initialisation courte dans le constructeur 
class Personne {
    constructor(nom, age) {
        this.nom = nom;
        this.age = age;
    }
}
// class generique
class Boîte {
    constructor(contenu) {
        this.contenu = contenu;
    }
}
const b = new Boîte("Coucou");
// Fill
const t = new Array(3).fill(0); // [0, 0, 0]
class Animals {
    dormir() {
        console.log("Zzzz");
    }
}
const conf = { version: "1.0" };
// conf.version = "2.0"; interdit
// chainage optionnel 
const user = { profil: { nom: "Lamine" } };
console.log((_a = user.profil) === null || _a === void 0 ? void 0 : _a.nom); // Lamine
// Override 
class AnimalOv {
    parler() {
        console.log("Animal");
    }
}
class Chienne extends AnimalOv {
    parler() {
        console.log("Ouaf");
    }
}
const x = { a: "oui", b: 2 };
// getters et setters 
class Carres {
    constructor(_cote) {
        this._cote = _cote;
    }
    get aire() {
        return Math.pow(this._cote, 2);
    }
    set cote(val) {
        if (val > 0)
            this._cote = val;
    }
}
const c = new Carres(4);
const add = (x, y) => x + y;
//tuple 
const point = [10, 20];
const r = "admin"; // OK

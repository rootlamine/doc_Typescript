// Constructor, méthode, this

class Voiture {
    marque: string;

    constructor(marque: string) {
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
    private static instance: Singleton;

    private constructor() {}

    static getInstance(): Singleton {
        if (!Singleton.instance) Singleton.instance = new Singleton();
        return Singleton.instance;
    }
}
//  new Singleton() interdit
const obj = Singleton.getInstance(); 


// propriete public et privee

class User {
    public nom: string;
    private motDePasse: string;

    constructor(nom: string, mdp: string) {
        this.nom = nom;
        this.motDePasse = mdp;
    }

    afficherNom() {
        console.log(this.nom);
    }
}

const u = new User("lamine", "pass123")

// u.motDePasse = "jsfkj" impossible 


// interface et class concrete

interface Identifiable {
    id: number;
}

class Produit implements Identifiable {
    constructor(public id: number) {}
}


// initialisation courte dans le constructeur 

class Personne {
    constructor(
        public nom: string, private age: number
    ){}


}

// class generique

class Boîte<T> {
    contenu: T;
        constructor(contenu: T) {
        this.contenu = contenu;
    }
}

const b = new Boîte<string>("Coucou");

// Fill

const t = new Array(3).fill(0); // [0, 0, 0]


// interface et class abstraite

interface Mangeur {
    manger(): void;
}

abstract class Animals {
    abstract crier(): void;

    dormir() {
        console.log("Zzzz");
    }
}


// attribut en lecture seul

interface Config {
    readonly version: string;
}

const conf: Config = { version: "1.0" };
// conf.version = "2.0"; interdit

// chainage optionnel 

const user = { profil: { nom: "Lamine" } };

console.log(user.profil?.nom);       // Lamine

// Override 

class AnimalOv {
    parler() {
        console.log("Animal");
    }
}

class Chienne extends AnimalOv {
    override parler() {
        console.log("Ouaf");
    }
}


// heritage entre interface 

interface A {
    a: string;
}

interface B extends A {
    b: number;
}

const x: B = { a: "oui", b: 2 };


// getters et setters 

class Carres {
    
    constructor(
        private _cote: number
    ){}

    get aire() {
        return this._cote ** 2;
    }

    set cote(val: number) {
        if (val > 0) this._cote = val;
    }
}

const c = new Carres(4)


// Interface comme type de fonction

interface Addition {
    (a: number, b: number): number;
}

const add: Addition = (x, y) => x + y;

//tuple 

const point: [number, number] = [10, 20];


//literals 

type role = "admin" | "user" | "invite";

const r: role = "admin"; // OK

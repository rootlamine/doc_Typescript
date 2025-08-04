//C’est repartir d’un type ou d’une structure existante, et le compléter ou le spécialiser.

// heriatge avec les interfaces 

interface FigureGeo {
    longuer: number,
    largeur: number,
}

interface Carre extends FigureGeo{
    perimetre: number
}

const rectangle: Carre = {
    longuer: 10,
    largeur: 5,
    perimetre: 30
}

//Heriatge de plusieur interface 

interface Identifiable {
    id: number;
}

interface Connectable {
    connecter(): void;
}

interface Appareil extends Identifiable, Connectable {}

const a: Appareil = {
    id: 1,
    connecter() {
    console.log("Connecté !");
    }
};

// heritage entre classe 

class AnimalHeritage {
    nom: string;
    constructor(nom: string) {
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




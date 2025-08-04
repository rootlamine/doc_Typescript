//C’est un objet à l’intérieur d’un autre objet

const objet: {
    nom: string,
    prenom: string,
    note:{
        pc: number,
        svt: number,
        math: number
    }
} = {
    nom: "thiam",
    prenom: "lamine",
    note:{
        pc: 18,
        svt: 15,
        math: 16
    }
}
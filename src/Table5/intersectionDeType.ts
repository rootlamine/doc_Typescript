// L’intersection permet de fusionner plusieurs types ensemble, en créant un nouveau type qui a toutes les propriétés de chaque type.

type personne = {
    nom: string,
    prenom: string, 
    age: number
    sexe: string
}

type Etudiant = {
    note: number[]
    statu: boolean
}

type apprenant = personne & Etudiant

const lamine: apprenant = {
    nom: "thiam",
    prenom: "lamine", 
    age: 18,
    sexe: "M",
    note: [15, 18, 17],
    statu: true
}
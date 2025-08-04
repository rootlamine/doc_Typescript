// c'est une methode qui permet de retouner le premier element qui remplit une condition defini dans le calback. il est une methode sur les tanleaux

const chaine: string[] = ["lamine", "breukh", "moless", "kheuuuu"]

let valeurTrouver: string | undefined  = chaine.find(element => element === "moless")
console.log(valeurTrouver);


type utilisateur = {
    nom: string,
    prenom: string
}

const tabobj: utilisateur[] = [
    {nom: "Tall", prenom: "Ali"},
    {nom: "Thiam", prenom: "lamine"},
    {nom: "Ngom", prenom: "Kouss"},
    {nom: "Fall", prenom: "Sidy"},
]

let result: utilisateur | undefined = tabobj.find(element => element.nom === "Tall")
console.log(result);



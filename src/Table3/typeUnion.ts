//Type Union |  => C’est un type qui accepte plusieurs types de valeurs possibles.

let samaVari: string | number ;

samaVari = 3

// console.log(samaVari);

samaVari = 'breukh'

// console.log(samaVari);

// samaVari = true // erreur type non autoriser

// console.log(samaVari);

// les types peuvent etre utiliser pour s"en passer des enums et aller plus vite  au niveau de la manipulation 

type Roles = "Admin" | "User" | "flower"

const whoami = (role: Roles) => console.log(role);

// console.log(whoami("flower"));

const tab: (string | number)[] = [3, "lamine", "ali", 4, 5]

// console.log(tab);

// discriminant de propriete
//C’est une clé spéciale (ex : type, kind, role, etc.) qu’on utilise pour que TypeScript devine automatiquement le type exact d’un objet dans une union de types.


type Chien = { type: "chien"; aboie: () => void };
type Chat = { type: "chat"; miaule: () => void };

type Animal = Chien | Chat;


function parler(animal: Animal): void{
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







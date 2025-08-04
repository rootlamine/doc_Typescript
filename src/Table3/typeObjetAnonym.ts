// les types d'objet anonyme c'est lorsqu'on defini le type et en l'affectant automatiquement des valeur
// ces types d'objets ne peut etre reutiliser
// on l'utilise souvant lorqu'on veut faire des tests rapide ou local ou bien dans des fonction a courte paramettre d'objet

const chat: {
    nom: string;
    couleur: string;
    nombre: number;
    show: (nom: string) => string
} = {
    nom: "chat",
    couleur: "noir",
    nombre: 4,
    show(nom){
        return nom
    }
}
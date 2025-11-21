let entreprise={
    adress :{
        rue:"Nahda",
        ville:"Boujdour",
        codepostal:"212",
    }
}
console.log(entreprise.adress.ville)
let produits=[{nom:"tid",prix:"10",quantite:"29"},{nom:"B1",prix:"23",quantite:"5"},{nom:"KJ",prix:"2",quantite:"3"}]
produits.map(p => {
    let total = p.prix * p.quantite;
    console.log(p.nom, "→", total);
});
class Animal {
    constructor(nom, type) {
        this.nom = nom;
        this.type = type;
    }

    parler() {
        console.log(this.nom + " sa couleur : noir ");
    }
}
let chien = new Animal("Rexa", "Chien");

chien.parler();

let employ= [
    { nom: "Amina", salaire: 4000 },
    { nom: "Youssef", salaire: 3500 },
    { nom: "Kamal", salaire: 2800 }
];
let salairesGrands = employ.map(e => e.salaire).filter(s => s > 3000);     
console.log(salairesGrands);

 function cloner(obj){
    let Nommage={
 nom:obj.nom,
 prenom:obj.prenom,
    }
    return Nommage
 }
 let personne = {
    nom: "kijj",
    prenom: "huh"
};
 let resultat=cloner(personne)
 console.log(resultat)
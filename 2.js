let etudiant ={
    nom:"kaoutar",
    age:"24",
    sePresenter: function() {
        console.log("Bonjour je m'appelle ",this.nom,"et j'ai ",this.age)
    }
}
etudiant.sePresenter()
let voiture ={
    marque:"Mercedes-Benz",
    modele:"S-Class",
    annee:"2023",
    pays:"france"
}
for(let key in voiture){
    console.log(voiture[key])
}
let classe={
    etudiants:["kaoutar","layla","rose"],
    afficherEtudiants:function(){
    
            for(let counter=0;counter<this.etudiants.length;counter++){
            console.log(this.etudiants[counter])
        }
    }
}
    classe.afficherEtudiants()

    let tableau=[{titre : "Tazmamart",auteur: "Mohamamed Rais",annee:"2013"},
    function trouveLivre(titre){
         for (let i = 0; i < tableau.length; i++) {
            if (typeof tableau[i] === "object" && tableau[i].titre === titre) {
                return tableau[i].titre;   
            }
        }
        return null;
    }

    ]
    for(let i=0;i<tableau.length;i++){
        console.log(tableau[i])
    }
    let resultat = tableau[1]("Tazmamart");
console.log(resultat); 
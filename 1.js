let voiture ={
    marque:"Mercedes-Benz",
    modele:"S-Class",
    annee:"2023",
}
console.log("lobj :",voiture)
console.log("sa marque:",voiture.marque)
    console.log("l'annee de obj:",voiture.annee)


voiture.annee="2024"
console.log("l'annee modifiee",voiture.annee)

voiture.colour="noir"
console.log("la couleur ajoutee ",voiture.colour)

delete voiture.modele
console.log("apre la supression: ",voiture)

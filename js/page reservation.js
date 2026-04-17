//Objectif: fonctions de la page reservation
//user: Jean de la chapelle, mathis voterro
//date:20/12/2024
var sejourName;
document.addEventListener("DOMContentLoaded", function () {
    let sejour_id = new URLSearchParams(window.location.search).get("id");
    console.log("ID récupéré :", sejour_id);

    // Charger les données JSON depuis un fichier externe
    fetch('../json/destinations.json')
    .then(response => response.json())
    .then(data => {
        if (sejour_id !== null) {
            // Chercher la destination dans les données
            let sejour = data.find(sejour => sejour.id === parseInt(sejour_id));
            if (sejour) {
                console.log("Séjour trouvé :", sejour);

                // Afficher le nom du séjour
                let elementNomSejour = document.getElementById("nom-sejour");
                if (elementNomSejour) {
                    elementNomSejour.textContent = sejour.name;
                    sejourName = sejour.name;
                    console.log("Titre mis à jour :", sejour.name);
                } else {
                    console.error("Élément HTML avec l'ID 'nom-sejour' introuvable.");
                }

                // Afficher l'image de la destination
                let destinationImage = document.querySelector(".destination-img");
                if (destinationImage) {
                    destinationImage.src = sejour.image;  // Récupère l'image depuis le JSON
                } else {
                    console.error("Élément HTML avec la classe 'destination-img' introuvable.");
                }

                // Ajuster les champs du formulaire en fonction des caractéristiques de la destination
                if (!sejour.childAllowed) {
                    document.getElementById("labelEnfants").style.display = "none";
                    document.getElementById("Nombre d'enfants (-12 ans)").style.display = "none";
                } else {
                    document.getElementById("labelEnfants").style.display = "block";
                    document.getElementById("Nombre d'enfants (-12 ans)").style.display = "block";
                }

                if (!sejour.breakfastIncluded) {
                    document.getElementById("labelPetitDejeuner").style.display = "none";
                } else {
                    document.getElementById("labelPetitDejeuner").style.display = "block";
                }
            } else {
                console.error("Séjour non trouvé dans les données.");
            }
        } else {
            console.error("Aucun identifiant de séjour trouvé dans l'URL.");
        }
    })
    .catch(error => {
        console.error("Erreur lors du chargement des données JSON :", error);
    });
});








    
document.getElementById('form').onchange = function(event) {
    event.preventDefault(); 

    // Récupère les valeurs des champs de date
    const dateDepartValue = document.getElementById('dateDepart').value;
    const dateArriveeValue = document.getElementById('dateRetour').value;
        


    // Création des objets Date à partir des valeurs des champs
    const dateDepart = new Date(dateDepartValue);
    const dateArrivee = new Date(dateArriveeValue);
    const today = new Date();
    today.setHours(0, 0, 0, 0);  // Réinitialise l'heure à 00:00:00

        
    if (dateDepart < today) {
        alert("La date de départ ne peut pas être antérieure à aujourd'hui.");
        return false;
    }

        
    if (dateDepart >= dateArrivee) {
        alert("La date d'arrivée doit être postérieure à la date de départ.");
        return false;
    }

        
    if (dateDepart.getTime() === dateArrivee.getTime()) {
        alert("La date d'arrivée ne peut pas être la même que la date de départ.");
        return false;
    }
    calculerPrix();
};



function calculerPrix() {
    
    const dateDepart = new Date(document.getElementById('dateDepart').value);
    const dateArrivee = new Date(document.getElementById('dateRetour').value);
    const duree = Math.ceil((dateArrivee - dateDepart) / (1000*24*3600));
    const adultes = parseInt(document.getElementById("Nombre d'adultes").value);
    const enfants = parseInt(document.getElementById("Nombre d'enfants (-12 ans)").value);
    const petitDejeuner = document.getElementById("pdj").checked;

    
   // Récupérer le prix de la destination depuis les données JSON
   fetch('../json/destinations.json')
   .then(response => response.json())
   .then(data => {
       const sejour = data.find(sejour => sejour.name === sejourName);
       if (!sejour) {
           alert("Destination non valide");
           return;
       }

       const prixBase = sejour.price; // Prix de base de la destination
       const prixParNuitAdulte = 50;
       const prixParNuitEnfant = 25;
       const prixPetitDejeuner = 15;

       let totalPrix = prixBase * duree;
       totalPrix += adultes * prixParNuitAdulte * duree;
       totalPrix += enfants * prixParNuitEnfant * duree;

       if (petitDejeuner) {
           totalPrix += (adultes + enfants) * prixPetitDejeuner * duree;
       }

       document.getElementById("prixTotal").textContent = totalPrix;
       
   })
   .catch(error => {
       console.error("Erreur lors du chargement des données JSON :", error);
   });
}





// Fonction pour récupérer les informations de réservation
function getReservation() {
    return {
        destination: document.getElementById('nom-sejour').textContent,
        nom: document.getElementById('nom').value,
        prenom: document.getElementById('prenom').value,
        email: document.getElementById('email').value,
        nombreAdultes: parseInt(document.getElementById('Nombre d\'adultes').value),
        nombreEnfants: parseInt(document.getElementById('Nombre d\'enfants (-12 ans)').value),
        petitDejeuner: document.getElementById('pdj').checked ? "Oui" : "Non",
        dateDepart: document.getElementById('dateDepart').value,
        dateRetour: document.getElementById('dateRetour').value,
        prixTotal: document.getElementById('prixTotal').textContent

    };
}

// Gère le bouton "Réserver et continuer mes achats"
document.getElementById('continuer').onclick = function() {
    // Effectue la validation avant de continuer
    if (validerFormulaire()) {
        const reservation = getReservation();
        
        // Sauvegarde la réservation dans le localStorage
        localStorage.setItem("reservation", JSON.stringify(reservation));

        // Redirige vers la page suivante
        window.location.href = "page main.html";  
    }
};


// Gère le bouton "Réserver et payer"
document.getElementById('payer').onclick = function() {
    // Effectue la validation avant de continuer
    if (validerFormulaire()) {
        const reservation = getReservation();
        
        // Sauvegarde la réservation dans le localStorage
        localStorage.setItem("reservation", JSON.stringify(reservation));

        // Redirige vers la page du panier
        window.location.href = "panier.html";
    }
};


function validerFormulaire() {
    // Récupère les valeurs des champs du formulaire
    const nom = document.getElementById('nom').value;
    const prenom = document.getElementById('prenom').value;
    const email = document.getElementById('email').value;
    const adultes = document.getElementById('Nombre d\'adultes').value;
    const dateDepart = document.getElementById('dateDepart').value;
    const dateRetour = document.getElementById('dateRetour').value;

    // Vérifie que tous les champs obligatoires sont remplis
    if (!nom || !prenom || !email || !adultes || !dateDepart || !dateRetour) {
        alert("Tous les champs doivent être remplis avant de réserver.");
        return false; // Empêche la sauvegarde et l'enregistrement
    }

    // Vérifie que les dates sont valides (si les dates sont antérieures à aujourd'hui, on montre une erreur)
    const dateDepartObj = new Date(dateDepart);
    const dateRetourObj = new Date(dateRetour);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (dateDepartObj < today) {
        alert("La date de départ ne peut pas être antérieure à aujourd'hui.");
        return false;
    }

    if (dateDepartObj >= dateRetourObj) {
        alert("La date de retour doit être postérieure à la date de départ.");
        return false;
    }

    // Si tout est valide
    return true;
}






    
    











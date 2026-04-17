//Objectif: fonctions de la page panier
//user: Jean de la chapelle, mathis voterro
//date:20/12/2024

document.addEventListener("DOMContentLoaded", function() {        
// Récupère les informations de réservation depuis le localStorage
const reservation = JSON.parse(localStorage.getItem("reservation"));
// Si une réservation existe dans le localStorage
if (reservation) {
    const reservationDetails = `
        <p><strong>Destination :</strong> ${reservation.destination}</p>
        <p><strong>Nom :</strong> ${reservation.nom} ${reservation.prenom}</p>
        <p><strong>Email :</strong> ${reservation.email}</p>
        <p><strong>Nombre d'adultes :</strong> ${reservation.nombreAdultes}</p>
        <p><strong>Nombre d'enfants (-12 ans) :</strong> ${reservation.nombreEnfants}</p>
        <p><strong>Petit déjeuner :</strong> ${reservation.petitDejeuner}</p>
        <p><strong>Date de départ :</strong> ${reservation.dateDepart}</p>
        <p><strong>Date de retour :</strong> ${reservation.dateRetour}</p>
        <p><strong>Prix total :</strong> ${reservation.prixTotal} €</p>`;

    document.getElementById("reservationDetails").innerHTML = reservationDetails;
} else {
    document.getElementById("reservationDetails").innerHTML = "<p>Aucune réservation trouvée.</p>";
}
});


function hideReservationDetails() {
     // Retirer la réservation du localStorage
     localStorage.removeItem("reservation");

     // Vider l'interface
     document.getElementById("reservationDetails").innerHTML = "<p>Aucune réservation trouvée.</p>";
 }
        
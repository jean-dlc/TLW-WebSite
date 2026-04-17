//Objectif: fonctions commune à toutes les pages
//user: Jean de la chapelle, mathis voterro
//date:20/12/2024


$(document).ready(function () {
    // Charger l'en-tête
    $('#header').load('../html/header.html', function (response, status, xhr) {
        if (status == "error") {
            console.log("Erreur de chargement de l'en-tête : " + xhr.status + " " + xhr.statusText);
        }
    });
     // Charger le pied de page
     $('#footer').load('../html/footer.html', function (response, status, xhr) {
        if (status == "error") {
            console.log("Erreur de chargement du pied de page : " + xhr.status + " " + xhr.statusText);
        }
    });

    // Gérer le rétrécissement du header lors du défilement
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 50) {
            $('header').addClass('shrink');
        } else {
            $('header').removeClass('shrink');
        }
    });

    // Fonction de défilement pour ajouter la classe shrink
    $(window).scroll(function () {
        if ($(this).scrollTop() > 55) {  // Seuil de 50px pour appliquer la classe
            $('header').addClass('shrink');  // Réduit le header
        } else {
            $('header').removeClass('shrink');  // Retourne à la taille initiale
        }
    });
});

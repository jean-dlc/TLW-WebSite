//Objectif: fonctions de la page main
//user: Jean de la chapelle, mathis voterro
//date:20/12/2024
$(document).ready(function () {
   

    // Charger et afficher les destinations depuis le fichier JSON
    let destinationsData = [];
    $.getJSON("../json/destinations.json", function (destinations) {
        destinationsData = destinations;
        displayDestinations(destinations);

        // Trouver les prix min et max dans les destinations
        let minPrice = Math.min(...destinationsData.map(dest => dest.price));
        let maxPrice = Math.max(...destinationsData.map(dest => dest.price));

        // Initialiser le curseur avec les prix min et max
        $('#priceRange').attr('min', minPrice);
        $('#priceRange').attr('max', maxPrice);
        $('#priceRange').val(maxPrice); // Valeur initiale du curseur

        // Afficher la valeur actuelle du curseur
        $('#priceValue').text(maxPrice + ' €');

        // Mettre à jour la valeur du prix lors du changement de la barre de filtre
        $('#priceRange').on('input', function () {
            $('#priceValue').text($(this).val() + ' €');
            applyFilters(); // Appliquer les filtres lors du changement du prix
        });
    }).fail(function () {
        console.log("Erreur lors du chargement des destinations.");
    });

    // Appliquer automatiquement les filtres en temps réel
    $('#searchInput, #petsAllowed, #breakfastIncluded, #childAllowed').on('input change', function () {
        applyFilters();
    });

    // Fonction pour appliquer les filtres
    function applyFilters() {
        const searchQuery = $('#searchInput').val().toLowerCase();
        const maxPrice = parseFloat($('#priceRange').val()) || Infinity; // Utiliser la valeur du curseur pour le prix
        const petsAllowed = $('#petsAllowed').is(':checked');
        const breakfastIncluded = $('#breakfastIncluded').is(':checked');
        const childAllowed = $('#childAllowed').is(':checked');

        const filteredDestinations = destinationsData.filter(dest => {
            // Recherche par nom
            const matchesSearch = dest.name.toLowerCase().includes(searchQuery);

            // Filtrer par prix
            const matchesPrice = dest.price <= maxPrice;

            // Filtrer par animaux acceptés
            const matchesPets = !petsAllowed || dest.petsAllowed;

            // Filtrer par petit déjeuner inclus
            const matchesBreakfast = !breakfastIncluded || dest.breakfastIncluded;
            // Filtre enfant
            const matcheschildAllowed = !childAllowed || dest.childAllowed;

            return matchesSearch && matchesPrice && matchesPets && matchesBreakfast && matcheschildAllowed;
        });

        displayDestinations(filteredDestinations);
    }

    // Chargement de la clé API depuis le fichier config.json
    async function loadApiKey() {
        try {
            const response = await fetch('../json/config.json');
            const config = await response.json();
            const apiKey = config.apiKey;
            return apiKey; // Retourner la clé API ici
        } catch (error) {
            console.error("Erreur de chargement de la clé API:", error);
            return null; // Retourner null en cas d'erreur
        }
    }

    // Fonction pour récupérer la température via l'API OpenWeatherMap
    async function getTemperature(city) {
        const apiKey = await loadApiKey(); // Attendre la récupération de la clé API
        if (!apiKey) {
            console.error("Clé API non récupérée");
            return;
        }
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
        try {
            const response = await fetch(url);
            const data = await response.json();
            console.log(data);  // Afficher la réponse dans la console pour vérifier
            if (data.main && data.main.temp) {
                return data.main.temp; // Température en °C
            } else {
                throw new Error('Température non disponible');
            }
        } catch (error) {
            console.error('Erreur lors de la récupération de la température:', error);
            return 'N/A'; // En cas d'erreur, retourner "N/A"
        }
    }

    // Fonction pour afficher les destinations avec la température
    function displayDestinations(destinations) {
        const container = $(".Images");
        container.empty(); // Vider le conteneur avant d'afficher les nouvelles destinations

        if (destinations.length === 0) {
            // Afficher un message si aucune destination ne correspond
            container.html('<p class="no-results">Aucune destination ne correspond à vos critères.</p>');
            return;
        }

        destinations.forEach(destination => {
            const city_api = destination.name_api; // Accéder correctement à name_api pour chaque destination
            const city = destination.city || destination.name; // Utilisez le nom de la ville ou celui de la destination
            const destinationHTML = `
                <figure class="destination-item" id="destination-${destination.id}">
                    <a href="page reservation.html?id=${destination.id}">
                        <img src="${destination.image}" alt="${destination.name}" width="300" height="200">
                        <div class="price-overlay">Prix journalié : ${destination.price} €</div>
                        <div class="temperature-overlay"></div> <!-- Ajout de l'overlay pour la température -->
                    </a>
                    <figcaption>${destination.name}</figcaption>
                </figure>
            `;
            container.append(destinationHTML);

            // Ajouter un événement de survol pour afficher la température
            const destinationElement = $(`#destination-${destination.id}`);
            const temperatureElement = destinationElement.find('.temperature-overlay');

            destinationElement.on('mouseenter', async function () {
                const temperature = await getTemperature(city_api); // Récupérer la température de la ville
                temperatureElement.text(`${temperature}°C`);
                temperatureElement.show(); // Afficher l'overlay de température
            });

            // Masquer la température lorsque le survol se termine
            destinationElement.on('mouseleave', function () {
                temperatureElement.hide(); // Cacher l'overlay de température
            });
        });
    }
});

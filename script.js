// 1. Coordenadas del centro de La Plata (Plaza Moreno, aprox)
        const centroLaPlata = [-34.9214, -57.9544];

        // 2. Creamos el mapa, indicando el div donde va a vivir,
        //    el centro inicial y el zoom inicial
        const map = L.map('mapa').setView(centroLaPlata, 14);

        // 3. Agregamos la capa base (los "azulejos" del mapa)
        //    OpenStreetMap es gratis y no necesita API key
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);
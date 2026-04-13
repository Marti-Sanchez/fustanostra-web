document.addEventListener("DOMContentLoaded", function() {
    const formulari = document.getElementById("formulariCandidatura");
    const divErrors = document.getElementById("errors");

    formulari.addEventListener("submit", function(event) {
        let llistaErrors = [];
        
        // Obtenció de valors
        const nom = document.getElementById("nom").value.trim();
        const email = document.getElementById("email").value.trim();
        const area = document.getElementById("area").value;
        const privacitat = document.getElementById("privacitat").checked;

        // Validació de Nom
        if (nom === "") {
            llistaErrors.push("El camp nom és obligatori.");
        }

        // Validació d'Email (format bàsic)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "") {
            llistaErrors.push("El correu electrònic és obligatori.");
        } else if (!emailRegex.test(email)) {
            llistaErrors.push("El format del correu no és vàlid.");
        }

        // Validació de selecció d'àrea
        if (area === "") {
            llistaErrors.push("Has de seleccionar una àrea d'interès.");
        }

        // Validació de privacitat
        if (!privacitat) {
            llistaErrors.push("Has d'acceptar la política de privacitat.");
        }

        // Gestió de l'enviament
        if (llistaErrors.length > 0) {
            event.preventDefault(); // Atura l'enviament
            divErrors.innerHTML = llistaErrors.join("<br>");
            divErrors.style.display = "block";
        } else {
            divErrors.style.display = "none";
            alert("Formulari enviat correctament!");
        }
    });
});
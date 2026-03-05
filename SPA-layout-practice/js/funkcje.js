function pokaz(id) {
    var tresc = "";
    
    switch (id) {
        case 2: 
            tresc += pokazGalerie();
            break;
        case 3: 
            tresc += pokazPost();
            break;
        case 4: 
            tresc += pokazKontakt();
            break;
        default: 
            tresc += pokazO();
    }
    
    document.getElementById('blok').innerHTML = tresc;
}

function pokazO() {
    var tresc = '<h2><br />Pierwsze kroki</h2>';
    
    tresc += '<p> W aplikacjach typu SPA ......</p>' +
             '<p class="srodek"><img src="images/baner.jpg" alt="Zdjęcie" /></p>' +
             '<article><h2>Wady SPA</h2><p>' +
             ' Czas wytworzenia oraz nakład pracy ... </p></article>';
    
    return tresc;
}

function pokazGalerie() {
    var tresc = '<h2><br />Moja galeria</h2>';
    tresc += '<div class="galeria">';
    
    for (var i = 1; i <= 10; i++) {
        tresc += '<div class="slajd"> <img src="images/obraz' + i + '.jpg" alt="Zdjęcie ' + i + '" /></div>';
    }
    
    return tresc + '</div>';
}

function pokazKontakt() {
    var tresc = '<h2><br />Kontakt</h2>';
    tresc += '<p>Skontaktuj się z nami pod adresem email: kontakt@firma.pl</p>';
    
    return tresc;
}

function pokazPost() {
    var tresc = '<h2><br />Dodaj post</h2>';
    tresc += '<article class="srodek"><form action="mailto:b.panczyk@pollub.pl" method="post" onsubmit="return pokazDane();">';
    tresc += 'Twój email:<br /> <input type="email" name="email" id="email" required /><br />';
    tresc += 'Nazwisko i Imię:<br /> <input type="text" name="name" id="name" required /><br />';
    tresc += 'Telefon:<br /> <input type="tel" name="telefon" id="telefon" required /><br />';
    tresc += 'Zainteresowania:<br />' +
             '<input type="checkbox" name="zainteresowania" value="Sport" /> Sport ' +
             '<input type="checkbox" name="zainteresowania" value="Muzyka" /> Muzyka ' +
             '<input type="checkbox" name="zainteresowania" value="Inne" /> Inne<br />';
    tresc += 'Wiek:<br />' +
             '<input type="radio" name="wiek" value="mniej_niz_12" /> Mniej niż 12 ' +
             '<input type="radio" name="wiek" value="12_18" /> 12 - 18 ' +
             '<input type="radio" name="wiek" value="wiecej_niz_18" /> Więcej niż 18<br />'; 
    tresc += 'Komentarz:<br /> <textarea rows="3" cols="20" id="wiadomosc" name="wiadomosc" required></textarea><br />';
    tresc += '<input type="submit" name="wyslij" value="Wyślij" />';
    tresc += '</form></article>';

    return tresc;
}

function pokazDane() {
    var dane = "Następujące dane zostaną wysłane:\n";
    dane += "Email: " + document.getElementById('email').value + "\n";
    dane += "Nazwisko i Imię: " + document.getElementById('name').value + "\n";
    dane += "Telefon: " + document.getElementById('telefon').value + "\n";
    dane += "Zainteresowania: " + Array.from(document.querySelectorAll('input[name="zainteresowania"]:checked')).map(i => i.value).join(', ') + "\n";
    dane += "Wiek: " + document.querySelector('input[name="wiek"]:checked')?.value + "\n";
    dane += "Komentarz: " + document.getElementById('wiadomosc').value + "\n";

    if (window.confirm(dane)) return true;
    else return false;
}

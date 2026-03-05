function sprawdzPole(pole_id,obiektRegex) {
    var obiektPole = document.getElementById(pole_id);
    if(!obiektRegex.test(obiektPole.value)) return (false);
    else return (true);
}

function sprawdz_radio(nazwa_radio) {
    var obiekt=document.getElementsByName(nazwa_radio);
    for (i=0;i<obiekt.length;i++)
    { wybrany=obiekt[i].checked;
    if (wybrany) return true; }
    return false;
}

function sprawdz_box(box_id) {
    var obiekt=document.getElementById(box_id);
    if (obiekt.checked) return true;
    else return false;
}

function pobierzWybranaRadio(nazwa_radio) {
    var obiekty = document.getElementsByName(nazwa_radio);
    for (var i = 0; i < obiekty.length; i++) {
        if (obiekty[i].checked) return obiekty[i].value;
    }
    return null;
}

function sprawdz() {
    var ok=true;
    
    obiektNazw = /^[a-zA-Z]{2,20}$/;
    obiektemail =/^([a-zA-Z0-9])+([.a-zA-Z0-9_-])*@([a-zA-Z0-9_-])+(.[a-zA-Z0-9_-]+)+/;
    obiektWiek=/^[1-9][0-9]{1,2}$/;

    if (!sprawdzPole("nazw", obiektNazw)) {
        ok = false;
        document.getElementById("nazw_error").innerHTML = "Wpisz poprawnie nazwisko!";
    } else {
        document.getElementById("nazw_error").innerHTML = "";
    }

    if (!sprawdzPole("wiek", obiektWiek)) {
        ok = false;
        document.getElementById("wiek_error").innerHTML = "Wpisz poprawny wiek!";
    } else {
        document.getElementById("wiek_error").innerHTML = "";
    }

    if (!sprawdzPole("email", obiektemail)) {
        ok = false;
        document.getElementById("email_error").innerHTML = "Wpisz poprawny email!";
    } else {
        document.getElementById("email_error").innerHTML = "";
    }

    if (!sprawdz_box("php") && !sprawdz_box("c") && !sprawdz_box("java")) {
        ok = false;
        document.getElementById("produkt_error").innerHTML = "Musisz wybrać produkt!";
    } else {
        document.getElementById("produkt_error").innerHTML = "";
    }

    if (!sprawdz_radio("zaplata")) {
        ok = false;
        document.getElementById("zaplata_error").innerHTML = "Musisz wskazać sposób płatności!";
    } else {
        document.getElementById("zaplata_error").innerHTML = "";
    }

    if (ok) {
        var nazw = document.getElementById("nazw").value;
        var wiek = document.getElementById("wiek").value;
        var kraj = document.getElementById("kraj").value;
        var email = document.getElementById("email").value;

        var jezyki = [];
        if (sprawdz_box("php")) jezyki.push("PHP");
        if (sprawdz_box("c")) jezyki.push("C/C++");
        if (sprawdz_box("java")) jezyki.push("Java");

        var zaplata = pobierzWybranaRadio("zaplata");

        alert(
            "Dane z wypełnionego przez Ciebie formularza:\n" +
            "Nazwisko: " + nazw + "\n" +
            "Wiek: " + wiek + "\n" +
            "Kraj: " + kraj + "\n" +
            "Email: " + email + "\n" +
            "Języki: " + jezyki.join(", ") + "\n" +
            "Sposób zapłaty: " + zaplata
        );
    }

    return ok;
}
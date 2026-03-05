/*
Skrypt odpowiada za animacje strony, obsługę menu typu "burger" oraz funkcjonalności związane z Session Storage na stronie frontendowej.

Funkcjonalności:
1. Animacja głównego tekstu w sekcji hero po załadowaniu strony.
2. Animacje bloków tekstowych podczas przewijania strony.
3. Obsługa menu typu "burger" – otwieranie i zamykanie nagłówka oraz zmiana wyglądu po przewinięciu.
4. Płynne przewijanie strony do sekcji Session Storage po kliknięciu przycisku.
5. Dodawanie par kolorów (kod HEX + nazwa) do Session Storage.
6. Wyświetlanie zapisanych par w formie tabeli z podglądem koloru.
7. Czyszczenie całej zawartości Session Storage.
*/


// anim main text

window.addEventListener("load", () => {
    document.querySelector(".hero-content").classList.add("show");
});

// header

const burger = document.getElementById("burger");
const header = document.getElementById("header");

burger.addEventListener("click", () => {
  header.classList.toggle("active");
});


window.addEventListener("scroll", () => {
  const heroHeight = document.querySelector(".hero").offsetHeight;

  if (window.scrollY > heroHeight - 80) {
    burger.classList.add("dark");
  } else {
    burger.classList.remove("dark");
  }
});

// scroll do session storage

function scrollToSession() {
    document.getElementById("result")
        .scrollIntoView({ behavior: "smooth" });
}

// Session Storage code

if (!window.sessionStorage) {
    alert("Twoja przeglądarka nie obsługuje sessionStorage!");
}

function savePair() {
    const hex = document.getElementById("hex").value.trim();
    const name = document.getElementById("name").value.trim();

    if (!hex || !name) {
        alert("Wprowadź oba pola!");
        return;
    }

    sessionStorage.setItem(hex, name);
    alert("Zapisano!");
}

function showPairs() {
    let output = "<ul>";
    for (let i = 0; i < sessionStorage.length; i++) {
        let key = sessionStorage.key(i);
        let value = sessionStorage.getItem(key);
        output += `<li>${key} : ${value}</li>`;
    }
    output += "</ul>";
    document.getElementById("result").innerHTML = output;
}

function clearPairs() {
    sessionStorage.clear();
    document.getElementById("result").innerHTML = "";
    alert("Wyczyszczono sessionStorage!");
}

function showPairs() {
    if (sessionStorage.length === 0) {
        document.getElementById("result").innerHTML =
            "<p>Brak zapisanych kolorów.</p>";
        return;
    }

    let html = `
        <table class="cart-table">
            <thead>
                <tr>
                    <th>Kod HEX</th>
                    <th>Nazwa</th>
                    <th>Podgląd</th>
                </tr>
            </thead>
            <tbody>
    `;

    for (let i = 0; i < sessionStorage.length; i++) {
        let key = sessionStorage.key(i);
        let value = sessionStorage.getItem(key);

        html += `
            <tr>
                <td>#${key}</td>
                <td>${value}</td>
                <td style="background:#${key}; width:80px;"></td>
            </tr>
        `;
    }

    html += `
            </tbody>
        </table>
    `;

    document.getElementById("result").innerHTML = html;
}
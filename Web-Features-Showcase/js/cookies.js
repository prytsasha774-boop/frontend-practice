/*
Skrypt odpowiada za animacje strony, obsługę menu typu "burger" oraz obsługę funkcjonalności związane z plikami cookies na stronie frontendowej.

Funkcjonalności:
1. Animacja głównego tekstu w sekcji hero po załadowaniu strony.
2. Animacje bloków tekstowych podczas przewijania strony.
3. Obsługa menu typu "burger" – otwieranie i zamykanie nagłówka oraz zmiana wyglądu po przewinięciu.
4. Płynne przewijanie strony do sekcji Cookies po kliknięciu przycisku.
5. Tworzenie cookies w przeglądarce.
6. Wyświetlanie zapisanych cookies w formie tabeli (nazwa i wartość).
7. Usuwanie wybranych cookies.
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

// scroll do cookies

function scrollToCookies() {
    document.getElementById("allCookies")
        .scrollIntoView({ behavior: "smooth" });
}

// cookies code

function createCookie() {
document.cookie = "username=Student; max-age=3600; path=/";
alert("Cookie utworzone!");
}


function showCookies() {
document.getElementById("allCookies").innerText = document.cookie || "Cookie niema";
}


function deleteCookie() {
document.cookie = "username=Student; max-age=0; path=/";
alert("Cookie usunięte!");
}

function showCookies() {
    const cookies = document.cookie;

    if (!cookies) {
        document.getElementById("allCookies").innerHTML =
            "<p>Brak zapisanych cookies.</p>";
        return;
    }

    const cookieArray = cookies.split("; ");

    let html = `
        <table class="cart-table">
            <thead>
                <tr>
                    <th>Nazwa</th>
                    <th>Wartość</th>
                </tr>
            </thead>
            <tbody>
    `;

    cookieArray.forEach(cookie => {
        const [name, value] = cookie.split("=");

        html += `
            <tr>
                <td>${name}</td>
                <td>${value}</td>
            </tr>
        `;
    });

    html += `
            </tbody>
        </table>
    `;

    document.getElementById("allCookies").innerHTML = html;
}

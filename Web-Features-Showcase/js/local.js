/*
Skrypt odpowiada za animacje strony, obsługę menu typu "burger" oraz obsługę funkcjonalności związane z Local Storage na stronie frontendowej.

Funkcjonalności:
1. Animacja głównego tekstu w sekcji hero po załadowaniu strony.
2. Animacje bloków tekstowych podczas przewijania strony.
3. Obsługa menu typu "burger" – otwieranie i zamykanie nagłówka oraz zmiana wyglądu po przewinięciu.
4. Płynne przewijanie strony do sekcji Local Storage po kliknięciu przycisku.
5. Dodawanie produktów do koszyka i zapisywanie ich w Local Storage.
6. Wyświetlanie zawartości koszyka w tabeli.
7. Edycja i usuwanie produktów z koszyka.
8. Wyszukiwanie produktów po nazwie.
9. Czyszczenie całego koszyka.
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

// scroll do local storage

function scrollToLocal() {
    document.getElementById("result")
        .scrollIntoView({ behavior: "smooth" });
}

// Local Storage code

function addProduct() {
    let item = {
        nazwa: document.getElementById("nazwa").value,
        cena: Number(document.getElementById("cena").value),
        kolor: document.getElementById("kolor").value,
        sztuk: Number(document.getElementById("sztuk").value)
    };

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(item);

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Produkt dodany!");
}

function showCart(filtered = null) {
    let cart = filtered || loadCart();

    if (cart.length === 0) {
        document.getElementById("result").innerHTML =
            "<p>Koszyk jest pusty.</p>";
        return;
    }

    let html = `
        <table class="cart-table">
            <thead>
                <tr>
                    <th>Nazwa</th>
                    <th>Cena</th>
                    <th>Kolor</th>
                    <th>Ilość</th>
                    <th>Akcje</th>
                </tr>
            </thead>
            <tbody>
    `;

    cart.forEach((p, i) => {
        html += `
            <tr>
                <td>${p.nazwa}</td>
                <td>${p.cena} zł</td>
                <td>${p.kolor}</td>
                <td>${p.sztuk}</td>
                <td>
                    <button class="btn-table edit" onclick="editProduct(${i})">Edytuj</button>
                    <button class="btn-table delete" onclick="deleteProduct(${i})">Usuń</button>
                </td>
            </tr>
        `;
    });


    html += `
            </tbody>
        </table>
    `;

    document.getElementById("result").innerHTML = html;
}

function loadCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}


function clearCart() {
    localStorage.removeItem("cart");
    document.getElementById("result").innerHTML = "";
    alert("Koszyk wyczyszczony!");
}

function searchProducts() {
    let q = document.getElementById("search").value.trim();
    let cart = loadCart();
    let filtered = cart.filter(p =>
        p.nazwa.toLowerCase().includes(q.toLowerCase())
    );
    showCart(filtered);
}

function deleteProduct(index) {
    let cart = loadCart();
    cart.splice(index, 1);
    saveCart(cart);
    showCart();
}

function editProduct(index) {
    let cart = loadCart();
    let item = cart[index];

    let newName = prompt("Nowa nazwa:", item.nazwa);
    let newPrice = prompt("Nowa cena:", item.cena);
    let newColor = prompt("Nowy kolor:", item.kolor);
    let newQty = prompt("Nowa ilość:", item.sztuk);

    if (newName === null) return;

    cart[index] = {
        nazwa: newName,
        cena: Number(newPrice),
        kolor: newColor,
        sztuk: Number(newQty)
    };

    saveCart(cart);
    showCart();
}



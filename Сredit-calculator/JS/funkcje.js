//dodawanie
function obliczsum() {
  let l1 = parseInt(document.getElementById('l1').value);
  let l2 = parseInt(document.getElementById('l2').value);
  
  if (isNaN(l1) || isNaN(l2)) {
    alert("Podaj poprawne liczby calkowite!");
    return;
  }

  document.getElementById('suma').value = l1 + l2;
}

//kalkulator
function oblicz() {
  let x = parseFloat(document.getElementById("x").value);
  let y = parseFloat(document.getElementById("y").value);
  let operator;
  let radioButtons = document.getElementsByName("operator");

  for (let i = 0; i < radioButtons.length; i++) {
    if (radioButtons[i].checked) {
      operator = radioButtons[i].value;
      break;
    }
  }

  if (isNaN(x) || isNaN(y) || !operator) {
    alert("Podaj poprawne liczby i wybierz działanie!");
    return;
  }

  let wynik;

  switch (operator) {
    case "dodaj":
      wynik = x + y;
      break;
    case "odejmij":
      wynik = x - y;
      break;
    case "mnoz":
      wynik = x * y;
      break;
    case "dziel":
      if (y === 0) {
        alert("Nie można dzielić przez zero!");
        return;
      }
      wynik = x / y;
      break;
  }

  if (!isFinite(wynik)) {
    alert("Błąd w obliczeniach!");
    return;
  }

  document.getElementById("wynik").value = wynik.toFixed(2);
}

//obliczenieraty
function obliczRate() {
    let kwota = parseFloat(document.getElementById('kwota').value);
    let liczbaRat = parseInt(document.getElementById('liczbaRat').value);
    let procent = parseFloat(document.getElementById('procent').value);

    if (isNaN(kwota) || kwota <= 0) {
        alert("Podaj poprawną kwotę pożyczki!");
        return;
    }
    if (isNaN(liczbaRat) || liczbaRat <= 0) {
        alert("Podaj poprawną liczbę rat!");
        return;
    }
    if (isNaN(procent) || procent < 0) {
        alert("Podaj poprawne oprocentowanie!");
        return;
    }

    let pr_mc = procent / 12 / 100;
    let rata;
    if (pr_mc === 0) {
        rata = kwota / liczbaRat;
    } else {
        rata = (kwota * pr_mc) / (1 - Math.pow(1 + pr_mc, -liczbaRat));
    }
    let kwotaZOdsetkami = rata * liczbaRat;

    rata = rata.toFixed(2);
    kwotaZOdsetkami = kwotaZOdsetkami.toFixed(2);

    document.getElementById('rataMiesieczna').value = rata;
    document.getElementById('kwotaZOdsetkami').value = kwotaZOdsetkami;
}


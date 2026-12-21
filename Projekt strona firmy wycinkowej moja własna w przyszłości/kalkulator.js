/* ══ KALKULATOR SHARMA WYCINKA ══ */

var aktualnyKrok = 1;
var maxKrok = 4;

var wybory = {
  rodzaj: null,
  wysokosc: null,
  ilosc: 1,
  odleglosc: null,
  teren: null,
  dostep: null,
  uslugi: [],
};

/* ── CENY BAZOWE ── */
function obliczCene() {
  /* Baza wg wysokości */
  var baza = { "0-5": 300, "5-10": 550, "10-15": 900, "15+": 1400 };
  var cena = baza[wybory.wysokosc] || 400;

  /* Mnożnik rodzaj */
  var mnRodzaj = { miekkie: 1.0, twarde: 1.25, iglaste: 1.1 };
  cena *= mnRodzaj[wybory.rodzaj] || 1.0;

  /* Mnożnik odległość */
  var mnOdl = { daleko: 1.0, blisko: 1.2, "bardzo-blisko": 1.5 };
  cena *= mnOdl[wybory.odleglosc] || 1.0;

  /* Mnożnik teren */
  var mnTeren = { plaski: 1.0, skarpa: 1.2, gorski: 1.4 };
  cena *= mnTeren[wybory.teren] || 1.0;

  /* Mnożnik dostęp */
  var mnDostep = { swobodny: 1.0, ograniczony: 1.15, brak: 1.35 };
  cena *= mnDostep[wybory.dostep] || 1.0;

  /* Ilość drzew */
  var ilosc = parseInt(document.getElementById("iloscWartosc").value) || 1;
  wybory.ilosc = ilosc;
  cena *= ilosc;

  /* Usługi dodatkowe */
  var dodatki = {
    frezowanie: 200 * ilosc,
    wywoz: 200,
    alpinistyka: 400,
    rebak: 150,
    karczowanie: 350,
    uprzatanie: 150,
  };
  for (var i = 0; i < wybory.uslugi.length; i++) {
    cena += dodatki[wybory.uslugi[i]] || 0;
  }

  return Math.round(cena / 50) * 50; /* Zaokrąglenie do 50 zł */
}

/* ── PRZEJŚCIE KROKÓW ── */
function pokazKrok(numer) {
  /* Ukryj wszystkie */
  var kroki = document.querySelectorAll(".krok");
  for (var i = 0; i < kroki.length; i++) kroki[i].classList.remove("aktywny");

  /* Pokaż aktualny */
  var aktywny = document.getElementById("krok" + numer);
  if (aktywny) aktywny.classList.add("aktywny");

  /* Progress bar */
  var steps = document.querySelectorAll(".progress-step");
  var linie = document.querySelectorAll(".progress-linia");
  for (var j = 0; j < steps.length; j++) {
    var n = parseInt(steps[j].getAttribute("data-step"));
    steps[j].classList.remove("aktywny", "zrobiony");
    if (n === numer) steps[j].classList.add("aktywny");
    if (n < numer) steps[j].classList.add("zrobiony");
  }
  for (var k = 0; k < linie.length; k++) {
    linie[k].classList.toggle("aktywna", k < numer - 1);
  }

  /* Przyciski */
  var wstecz = document.getElementById("przyciskWstecz");
  var dalej = document.getElementById("przyciskDalej");
  wstecz.style.display = numer > 1 ? "block" : "none";

  if (numer === maxKrok) {
    dalej.style.display = "none";
    /* Oblicz cenę */
    var cena = obliczCene();
    document.getElementById("wynikCena").textContent =
      cena.toLocaleString("pl-PL") + " zł";
  } else {
    dalej.style.display = "block";
    dalej.textContent = numer === maxKrok - 1 ? "Oblicz cenę →" : "Dalej →";
  }

  aktualnyKrok = numer;
}

/* ── WALIDACJA ── */
function walidujKrok(numer) {
  if (numer === 1) {
    if (!wybory.rodzaj) {
      alert("Wybierz rodzaj drzewa.");
      return false;
    }
    if (!wybory.wysokosc) {
      alert("Wybierz wysokość drzewa.");
      return false;
    }
    return true;
  }
  if (numer === 2) {
    if (!wybory.odleglosc) {
      alert("Wybierz odległość od budynku.");
      return false;
    }
    if (!wybory.teren) {
      alert("Wybierz rodzaj terenu.");
      return false;
    }
    if (!wybory.dostep) {
      alert("Wybierz dostęp sprzętu.");
      return false;
    }
    return true;
  }
  return true; /* Krok 3 — usługi opcjonalne */
}

/* ── OBSŁUGA KART ── */
document.querySelectorAll(".karta-opcja").forEach(function (karta) {
  karta.addEventListener("click", function () {
    var group = karta.getAttribute("data-group");
    var val = karta.getAttribute("data-value");
    var isMulti = karta.closest(".opcje-multi") !== null;

    if (isMulti) {
      /* Multi-select */
      karta.classList.toggle("wybrana");
      var idx = wybory.uslugi.indexOf(val);
      if (karta.classList.contains("wybrana")) {
        if (idx === -1) wybory.uslugi.push(val);
      } else {
        if (idx > -1) wybory.uslugi.splice(idx, 1);
      }
    } else {
      /* Single-select — odznacz inne w tej samej grupie */
      var siostry = document.querySelectorAll('[data-group="' + group + '"]');
      for (var i = 0; i < siostry.length; i++)
        siostry[i].classList.remove("wybrana");
      karta.classList.add("wybrana");
      wybory[group] = val;
    }
  });
});

/* ── ILOŚĆ DRZEW ── */
document.getElementById("minusBtn").addEventListener("click", function () {
  var inp = document.getElementById("iloscWartosc");
  var v = parseInt(inp.value) || 1;
  if (v > 1) inp.value = v - 1;
});
document.getElementById("plusBtn").addEventListener("click", function () {
  var inp = document.getElementById("iloscWartosc");
  var v = parseInt(inp.value) || 1;
  if (v < 99) inp.value = v + 1;
});

/* ── PRZYCISKI NAWIGACJI ── */
document.getElementById("przyciskDalej").addEventListener("click", function () {
  if (walidujKrok(aktualnyKrok)) {
    if (aktualnyKrok < maxKrok) pokazKrok(aktualnyKrok + 1);
  }
});
document
  .getElementById("przyciskWstecz")
  .addEventListener("click", function () {
    if (aktualnyKrok > 1) pokazKrok(aktualnyKrok - 1);
  });

/* ── WYŚLIJ FORMULARZ ── */
var kalkWyslij = document.getElementById("kalkWyslij");
if (kalkWyslij) {
  kalkWyslij.addEventListener("click", function () {
    var imie = document.getElementById("kalkImie").value.trim();
    var tel = document.getElementById("kalkTel").value.trim();
    if (!tel) {
      alert("Podaj numer telefonu.");
      return;
    }

    var cena = document.getElementById("wynikCena").textContent;
    var tresc =
      "Imię: " +
      imie +
      "\nTelefon: " +
      tel +
      "\nMiejscowość: " +
      document.getElementById("kalkMiasto").value +
      "\n\nWycena: " +
      cena +
      "\nRodzaj: " +
      wybory.rodzaj +
      ", Wysokość: " +
      wybory.wysokosc +
      ", Ilość: " +
      wybory.ilosc +
      "\nDodatki: " +
      (wybory.uslugi.join(", ") || "brak");

    /* Otwórz maila jako fallback — Formspree do dodania */
    window.location.href =
      "mailto:sharma.eric1@gmail.com?subject=Zapytanie o wycenę&body=" +
      encodeURIComponent(tresc);
  });
}

/* ── START ── */
pokazKrok(1);

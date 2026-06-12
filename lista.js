// Database finto ma coerente con la tua lista ligure
const databaseEsperienze = [
  { id: 1, titolo: "Tour dei Caruggi e dei Palazzi dei Rolli", localita: "Genova Città", prezzo: 20, desc: "Passeggiata guidata nel centro storico più grande d'Europa." },
  { id: 2, titolo: "Trekking guidato sui sentieri a picco sul mare", localita: "Parco delle Cinque Terre - I Sentieri del Parco", prezzo: 15, desc: "Camminata panoramica tra vigneti terrazzati." },
  { id: 3, titolo: "Gita in gommone all'Isola di Gallinara", localita: "Alassio", prezzo: 45, desc: "Escursione marina con sosta snorkeling vicino alla riserva naturale." },
  { id: 4, titolo: "Degustazione di Olio Extravergine", localita: "Badalucco", prezzo: 25, desc: "Visita a un antico frantoio con assaggi tipici." },
  { id: 5, titolo: "Visita al Castello Doria", localita: "Dolceacqua e Val Nervia", prezzo: 12, desc: "Esplorazione del borgo dipinto da Monet." },
  { id: 6, titolo: "Aperitivo in barca nel Golfo dei Poeti", localita: "PortoVenere", prezzo: 70, desc: "Navigazione romantica davanti alla Chiesa di San Pietro." },
  { id: 7, titolo: "Kayak nell'Area Marina Protetta", localita: "Bergeggi", prezzo: 30, desc: "Escursione guidata tra grotte marine." },
  { id: 8, titolo: "Passeggiata botanica nei Giardini Hanbury", localita: "Ventimiglia", prezzo: 18, desc: "Visita guidata tra piante esotiche affacciate sul mare." },
  { id: 9, titolo: "Lezione di Windsurf", localita: "Diano Marina", prezzo: 35, desc: "Un'ora con istruttore federale comprensiva di attrezzatura." },
  { id: 10, titolo: "Cena tipica con Pesto al Mortaio", localita: "Golfo Paradiso - Camogli", prezzo: 40, desc: "Esperienza gastronomica affacciati sul porticciolo." }
];

// Cambia la scheda visibile nel sito
function cambiaSezione(nomeSezione) {
  document.querySelectorAll('.sezione').forEach(s => s.classList.remove('attiva'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('attivo'));
  
  if(nomeSezione === 'localita') {
    document.getElementById('sezione-localita').classList.add('attiva');
    document.getElementById('link-localita').classList.add('attivo');
  } else {
    document.getElementById('sezione-esperienze').classList.add('attiva');
    document.getElementById('link-esperienze').classList.add('attivo');
    mostraEsperienze(databaseEsperienze); // Carica i dati
  }
}

// Genera i blocchi grafici delle esperienze
function mostraEsperienze(lista) {
  const contenitore = document.getElementById('contenitore-esperienze');
  contenitore.innerHTML = "";

  if(lista.length === 0) {
    contenitore.innerHTML = `<div class="nessun-risultato">Nessun risultato trovato. Prova a cambiare filtri!</div>`;
    return;
  }

  lista.forEach(esp => {
    contenitore.innerHTML += `
      <div class="scheda-esperienza">
        <div>
          <h3>${esp.titolo}</h3>
          <p>${esp.desc}</p>
          <span class="info-tag">📍 ${esp.localita}</span>
        </div>
        <div class="prezzo-tag">${esp.prezzo} €</div>
      </div>
    `;
  });
}

// Filtra i dati al click del bottone "Filtra"
function applicaFiltri() {
  const locSelezionata = document.getElementById('filtro-localita').value;
  const prezzoMassimo = parseFloat(document.getElementById('filtro-prezzo').value);

  const risultatiFiltrati = databaseEsperienze.filter(esp => {
    const matchLocalita = (locSelezionata === "tutte" || esp.localita === locSelezionata);
    const matchPrezzo = (isNaN(prezzoMassimo) || esp.prezzo <= prezzoMassimo);
    return matchLocalita && matchPrezzo;
  });

  mostraEsperienze(risultatiFiltrati);
}

// Logica per Smartphone (Fisarmonica)
document.addEventListener('DOMContentLoaded', () => {
  const bottoniLettere = document.querySelectorAll('.bottone-lettera');
  
  bottoniLettere.forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) { // Solo su schermi piccoli
        e.stopPropagation();
        const sottomenu = btn.nextElementSibling;
        const icona = btn.querySelector('.icona-stato');
        const giaAperto = sottomenu.style.display === 'block';
        
        // Chiudi gli altri aperti
        document.querySelectorAll('.menu-localita-accanto').forEach(m => m.style.display = 'none');
        document.querySelectorAll('.bottone-lettera').forEach(b => b.classList.remove('attivo'));
        document.querySelectorAll('.icona-stato').forEach(i => i.textContent = '▸');

        // Apri il cassetto corrente
        if (!giaAperto) {
          sottomenu.style.display = 'block';
          btn.classList.add('attivo');
          icona.textContent = '▾';
          btn.setAttribute('aria-expanded', 'true');
        } else {
          sottomenu.style.display = 'none';
          btn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });
});

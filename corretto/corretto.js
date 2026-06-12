// Database finto coerente con la lista ligure
const databaseEsperienze = [
  { id: 1, titolo: "Tour dei Caruggi e dei Palazzi dei Rolli", localita: "Genova Città", prezzo: 20, desc: "Passeggiata guidata nel centro storico più grande d'Europa." },
  { id: 2, titolo: "Trekking guidato sui sentieri a picco sul mare", localita: "Parco delle Cinque Terre", prezzo: 15, desc: "Camminata panoramica tra vigneti terrazzati." },
  { id: 3, titolo: "Gita in gommone all'Isola di Gallinara", localita: "Alassio", prezzo: 45, desc: "Escursione marina con sosta snorkeling vicino alla riserva naturale." },
  { id: 4, titolo: "Degustazione di Olio Extravergine", localita: "Badalucco", prezzo: 25, desc: "Visita a un antico frantoio con assaggi tipici." },
  { id: 5, titolo: "Visita al Castello Doria", localita: "Dolceacqua e Val Nervia", prezzo: 12, desc: "Esplorazione del borgo dipinto da Monet." },
  { id: 7, titolo: "Kayak nell'Area Marina Protetta", localita: "Bergeggi", prezzo: 30, desc: "Escursione guidata tra grotte marine." },
  { id: 9, titolo: "Lezione di Windsurf", localita: "Diano Marina", prezzo: 35, desc: "Un'ora con istruttore federale comprensiva di attrezzatura." }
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
  }
}

// Logica per Smartphone (Fisarmonica lettere) ed interazioni Dropdown
document.addEventListener('DOMContentLoaded', () => {
  const bottoniLettere = document.querySelectorAll('.bottone-lettera');
  
  bottoniLettere.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const sottomenu = btn.nextElementSibling;
      if (!sottomenu) return;
      
      const icona = btn.querySelector('.icona-stato');
      const giaAperto = sottomenu.style.display === 'block';
      
      // Chiudi gli altri sotto-menu della stessa lista
      const genitore = btn.closest('.lista-lettere-principale');
      genitore.querySelectorAll('.menu-localita-accanto').forEach(m => m.style.display = 'none');
      genitore.querySelectorAll('.bottone-lettera').forEach(b => b.classList.remove('attivo'));
      genitore.querySelectorAll('.icona-stato').forEach(i => i.textContent = '▸');

      if (!giaAperto) {
        sottomenu.style.display = 'block';
        btn.classList.add('attivo');
        if (icona) icona.textContent = '▾';
        btn.setAttribute('aria-expanded', 'true');
      } else {
        sottomenu.style.display = 'none';
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Gestione apertura/chiusura del finto Dropdown Filtro
  const selettoreDropdown = document.getElementById('selettore-localita-dropdown');
  const menuLocalitaFiltro = document.getElementById('menu-localita-filtro');
  const inputLocalitaValore = document.getElementById('input-localita-valore');
  const testoPaeseSelezionato = document.getElementById('testo-paese-selezionato');

  if (selettoreDropdown && menuLocalitaFiltro) {
    selettoreDropdown.addEventListener('click', (e) => {
      e.stopPropagation();
      menuLocalitaFiltro.style.display = menuLocalitaFiltro.style.display === 'block' ? 'none' : 'block';
    });

    // Intercettazione click sui bottoni paese del Filtro
    const bottoniScelta = document.querySelectorAll('.btn-scelta-paese');
    bottoniScelta.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const valoreScelto = btn.getAttribute('data-value');
        
        // Assegna il valore all'input nascosto per Formspree e aggiorna la UI
        inputLocalitaValore.value = valoreScelto;
        testoPaeseSelezionato.textContent = valoreScelto;
        
        // Chiudi l'intero menu
        menuLocalitaFiltro.style.display = 'none';
      });
    });

    // Chiude il menu se si clicca fuori
    document.addEventListener('click', () => {
      menuLocalitaFiltro.style.display = 'none';
    });
  }

  // LOGICA PER L'INVIO DEI DATI A FORMSPREE VIA AJAX (FETCH)
  const form = document.getElementById("modulo-filtri");
  const statusMsg = document.getElementById("status");

  if (form && statusMsg) {
    form.addEventListener("submit", async function(event) {
      event.preventDefault(); // Blocca il reload della pagina
      statusMsg.innerHTML = "Invio in corso...";
      statusMsg.style.color = "orange";

      const data = new FormData(event.target);
      
      try {
        const response = await fetch(form.action, {
          method: form.method,
          body: data,
          headers: {
              'Accept': 'application/json'
          }
        });

        if (response.ok) {
          statusMsg.innerHTML = "Grazie! I tuoi dati sono stati inviati con successo.";
          statusMsg.style.color = "green";
          form.reset(); // Svuota i campi di testo
          if (testoPaeseSelezionato) testoPaeseSelezionato.textContent = "Scegli una località...";
          if (inputLocalitaValore) inputLocalitaValore.value = "";
        } else {
          const rData = await response.json();
          if (Object.hasOwn(rData, 'errors')) {
            statusMsg.innerHTML = rData["errors"].map(error => error["message"]).join(", ");
          } else {
            statusMsg.innerHTML = "Si è verificato un errore durante l'invio.";
          }
          statusMsg.style.color = "red";
        }
      } catch (error) {
        statusMsg.innerHTML = "Errore di rete. Assicurati di avviare il file da un server locale (http://)!";
        statusMsg.style.color = "red";
      }
    });
  }
});
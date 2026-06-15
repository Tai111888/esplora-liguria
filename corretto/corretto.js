const databaseEsperienze = [
  { id: 1, titolo: "Tour dei Caruggi e dei Palazzi dei Rolli", localita: "Genova Città", prezzo: 20, desc: "Passeggiata guidata nel centro storico più grande d'Europa." },
  { id: 2, titolo: "Trekking guidato sui sentieri a picco sul mare", localita: "Parco delle Cinque Terre - I Sentieri del Parco", prezzo: 15, desc: "Camminata panoramica tra vigneti terrazzati." },
  { id: 3, titolo: "Gita in gommone all'Isola di Gallinara", localita: "Alassio", prezzo: 45, desc: "Escursione marina con sosta snorkeling vicino alla riserva naturale." },
  { id: 4, titolo: "Degustazione di Olio Extravergine", localita: "Badalucco", prezzo: 25, desc: "Visita a un antico frantoio con assaggi tipici." },
  { id: 5, titolo: "Visita al Castello Doria", localita: "Dolceacqua e Val Nervia", prezzo: 12, desc: "Esplorazione del borgo dipinto da Monet." },
  { id: 6, titolo: "Aperitivo in barca nel Golfo dei Poeti", localita: "PortoVenere", prezzo: 70, desc: "Navigazione romantica davanti alla Chiesa di San Pietro." },
  { id: 7, titolo: "Kayak nell'Area Marina Protetta", localita: "Bergeggi", prezzo: 30, desc: "Escursione guidata tra grotte marine." },
  { id: 9, titolo: "Lezione di Windsurf", localita: "Diano Marina", prezzo: 35, desc: "Un'ora con istruttore federale comprensiva di attrezzatura." },
  { id: 10, titolo: "Cena tipica con Pesto al Mortaio", localita: "Golfo Paradiso - Camogli", prezzo: 40, desc: "Esperienza gastronomica affacciati sul porticciolo." }
];

function cambiaSezione(nomeSezione) {
  document.querySelectorAll('.sezione').forEach(s => s.classList.remove('attiva'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('attivo'));
  
  if(nomeSezione === 'localita') {
    document.getElementById('sezione-localita').classList.add('attiva');
    document.getElementById('link-localita').classList.add('attivo');
  } else {
    document.getElementById('sezione-esperienze').classList.add('attiva');
    document.getElementById('link-esperienze').classList.add('attivo');
    applicaFiltri(); 
  }
}

// INTEGRATO: INVIO REALE DEI DATI DEL FORM A FORMSPREE
function integraContattiForm(event, idEsperienza, titoloEsperienza) {
  event.preventDefault(); 
  
  const formCorrente = event.target;
  const emailInserita = formCorrente.querySelector('.input-email').value;
  const bottoneInvia = formCorrente.querySelector('.btn-invia-richiesta');
  
  // Feedback visivo di caricamento
  bottoneInvia.innerText = "Invio in corso...";
  bottoneInvia.disabled = true;

  // Formspree legge i dati attraverso l'oggetto standard FormData
  const datiFormspree = new FormData();
  datiFormspree.append("email", emailInserita);
  datiFormspree.append("esperienza_id", idEsperienza);
  datiFormspree.append("esperienza_titolo", titoloEsperienza);

  // Chiamata Fetch ad Endpoint Formspree Utente
  fetch('https://formspree.io/f/mwvjrywd', {
    method: 'POST',
    body: datiFormspree,
    headers: {
      'Accept': 'application/json'
    }
  })
  .then(response => {
    if (response.ok) {
      alert(`Richiesta inviata con successo!\nFormspree ha inoltrato la tua email per l'attività "${titoloEsperienza}".`);
      formCorrente.reset();
    } else {
      response.json().then(data => {
        if (Object.hasOwn(data, 'errors')) {
          alert(data.errors.map(error => error.message).join(", "));
        } else {
          alert("Si è verificato un problema durante l'invio del modulo. Riprova.");
        }
      });
    }
  })
  .catch(error => {
    console.error("Errore durante l'invio:", error);
    alert("Si è verificato un errore di rete. Assicurati di non bloccare i moduli esterni dal tuo browser.");
  })
  .finally(() => {
    // Ripristina lo stato iniziale del bottone
    bottoneInvia.innerText = "Richiedi Info";
    bottoneInvia.disabled = false;
  });
}

function collegaLocalita(nomeLocalita) {
  const selectLocalita = document.getElementById('filtro-localita');
  
  if (Array.from(selectLocalita.options).some(opzione => opzione.value === nomeLocalita)) {
    selectLocalita.value = nomeLocalita;
  } else {
    selectLocalita.value = "tutte"; 
  }
  
  document.getElementById('filtro-prezzo').value = "";
  cambiaSezione('esperienze');
}

function mostraEsperienze(lista) {
  const contenitore = document.getElementById('contenitore-esperienze');
  contenitore.innerHTML = "";

  if(lista.length === 0) {
    contenitore.innerHTML = `<div class="nessun-risultato">Nessun risultato trovato. Prova a cambiare filtri!</div>`;
    return;
  }

  lista.forEach(esp => {
    const titoloEscapato = esp.titolo.replace(/'/g, "\\'");
    
    contenitore.innerHTML += `
      <div class="scheda-esperienza">
        <div>
          <h3>${esp.titolo}</h3>
          <p>${esp.desc}</p>
          <span class="info-tag">📍 ${esp.localita}</span>
        </div>
        <div>
          <div class="prezzo-tag">${esp.prezzo} €</div>
          <form class="form-richiesta-scheda" onsubmit="integraContattiForm(event, ${esp.id}, '${titoloEscapato}')">
            <input type="email" class="input-email" placeholder="Inserisci la tua Email" required>
            <button type="submit" class="btn-invia-richiesta">Richiedi Info</button>
          </form>
        </div>
      </div>
    `;
  });
}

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

document.addEventListener('DOMContentLoaded', () => {
  mostraEsperienze(databaseEsperienze);

  const bottoniLettere = document.querySelectorAll('.bottone-lettera');
  bottoniLettere.forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) { 
        e.stopPropagation();
        const sottomenu = btn.nextElementSibling;
        const icona = btn.querySelector('.icona-stato');
        const giaAperto = sottomenu.style.display === 'block';
        
        document.querySelectorAll('.menu-localita-accanto').forEach(m => m.style.display = 'none');
        document.querySelectorAll('.bottone-lettera').forEach(b => b.classList.remove('attivo'));
        document.querySelectorAll('.icona-stato').forEach(i => i.textContent = '▸');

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
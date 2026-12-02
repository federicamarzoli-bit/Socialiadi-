# SOCIALIADI 2056

**La vita si gioca fuori dallo schermo.**
*La tecnologia connette. La comunità previene.*

Progetto dimostrativo per **Long Life Hack 2026 – Fondazione MSD (Challenge: Welfare & Comunità)**, nato dall'evoluzione delle **FOSSELLIADI** familiari in un modello di welfare circolare intergenerazionale e prevenzione integrata sociosanitaria.

> **Avvertenza importante**: Modalità DEMO — Dati sintetici e permessi simulati. Non utilizzare con dati reali. Il prototipo non è certificato GDPR per la produzione né costituisce un dispositivo medico, di sorveglianza o di telesoccorso. Per le emergenze sanitarie chiamare il **112**.

---

## Funzionalità implementate nella demo

- **Stato condiviso reattivo con persistenza locale (`localStorage`) e Reset completo**:
  - 42 cittadini sintetici precaricati (tra cui Maria 78 anni, Luca 22, Anna 45, Sofia 12 minore tutelata, Giovanni 83 senza rete).
  - Selettore rapido per 10 profili (Cittadino, Giovane/Familiare/Caregiver, Community Coach, Operatore Servizi Sociali, Amministrazione Comunale, Professionista Sanitario, Chinesiologo AMPA, Referente ASL/Ospedale, Ente Finanziatore, Ricercatore) con separazione tra interfaccia cittadino e dashboard istituzionali.
- **CARE & FARO**:
  - Patto di prossimità volontario, modificabile e revocabile.
  - Diario organizzativo e tre stati organizzativi (Verde, Giallo, Rosso — non diagnosi).
  - Interfaccia FARO a 3 pulsanti grandi che aggiornano in tempo reale CARE e la dashboard del Community Coach.
  - Scheda cartacea A4 stampabile (senza smartphone) distinta dalla simulazione concettuale di futuro dispositivo domestico.
- **LIFE**:
  - **SOCIALIADI**: 32 attività cooperative intergenerazionali, ruoli inclusivi, medagliere cooperativo non competitivo, schermata post-selezione *«Adesso mettete via il telefono. È il momento di stare insieme.»*, stampa A4, conferma e riprogrammazione con aggiornamento su CARE.
  - **Movimento per la vita**: raccomandazioni OMS/WHO 2020 per 4 fasce (5–17, 18–29, 30–64, 65+ con nota progettuale), 34 schede motorie sicure, compositore controllato *Muoviamoci insieme* e diario facoltativo del movimento.
  - **Casa Attiva**: casa mediterranea illustrata interattiva in 5 ambienti con affordance e carte A4 stampabili.
  - **A tavola**: attività conviviali e collegamenti ufficiali a CREA Sapermangiare, Linee guida CREA 2018 e ISS MaestraNatura.
- **LINK**:
  - Cerchio di comunità interattivo SVG, squadre private e inviti a scadenza con codice/QR revocabili.
  - Dashboard Community Coach con rispetto dei blocchi GDPR del Trust Center.
  - Sezione *«Non ho nessuno da invitare»* con associazioni dimostrative e richiesta di referente territoriale.
  - Banca del Tempo intergenerazionale con crediti simbolici non bloccanti.
- **COMMUNITY HUB**:
  - Tre dashboard distinte: **Servizi Sociali** (inclusi *Bisogni da approfondire* e valutazione sociale simulata), **Comune** (dati e mappa aggregati senza indirizzi) e **Bandi e Finanziamenti** (esportazione aggregata CSV e stampa PDF, con blocco totale delle schede individuali per i finanziatori).
- **HEALTH HUB**:
  - Area Cittadino (*Il mio percorso di benessere* + anteprima di condivisione selettiva), Area Professionista (Social Prescribing, AFA, EFS, Palestre della Salute), Area ASL/Ospedale (DM 77/2022) e Raccordo sociosanitario bidirezionale a 9 stati.
- **TRUST CENTER, EVIDENCE LAB, VALORE COMUNITÀ & PERCORSO GIURIA**:
  - Matrice permessi *default-deny* con revoca immediata verificabile dal vivo, registro accessi, diritti GDPR, tutela minori/caregiver, biblioteca scientifica cliccabile e percorso guidato *Avvia demo Long Life Hack* in 12 passi.

## Funzionalità simulate vs. Sviluppi futuri

- **Simulate in questa demo**: identità degli utenti, scambi di notifiche tra ruoli, inviti/QR locali, valutazione sociale simulata, audit log dimostrativo in memoria locale e dati sintetici di comunità.
- **Sviluppi futuri (non implementati in produzione)**:
  - Autenticazione SPID/CIE e MFA lato server, verifica formale qualifiche professionali, DPIA, accordi tra titolari, backend cifrato con audit log protetti.
  - Eventuale interoperabilità con FSE 2.0 e HL7 FHIR subordinata ad accordi istituzionali, verifiche giuridiche e requisiti di sicurezza.
  - Dispositivo domestico tattile FARO (hardware fisico non medicale).
  - **Research Observatory**: studio pilota longitudinale (T0, 3 mesi, 6 mesi) per università ed enti di ricerca con strumenti validati previa verifica delle licenze e approvazione etica.

## Verifica tecnica ed esportazione GitHub

Il codice sorgente è strutturato come applicazione standard Vite + React + TypeScript pronta per la pubblicazione su repository GitHub:

```bash
npm install
npm run lint
npm run build
npm run dev
```

Le verifiche di compilazione (`vite build`) e controllo dei tipi (`tsc --noEmit`) vengono eseguite a conclusione dell'implementazione; i dati utilizzati restano interamente sintetici e locali.

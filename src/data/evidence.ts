import { EvidenceSource } from '../types';

export const EVIDENCE_SOURCES: EvidenceSource[] = [
  {
    id: 'who-2020-guidelines',
    title: 'WHO guidelines on physical activity and sedentary behaviour',
    authorsOrOrg: 'World Health Organization (WHO)',
    year: 2020,
    evidenceType: 'Raccomandazione ufficiale',
    url: 'https://www.who.int/publications/i/item/9789240015128',
    summary:
      'Linee guida globali di sanità pubblica per fasce d’età (5–17, 18–64, 65+): ogni movimento conta, riduzione della sedentarietà, progressione graduale e attività multicomponente (equilibrio funzionale e forza) almeno 3 giorni a settimana per gli over 65.',
    practicalApplication:
      'Fonda le soglie settimanali di "Movimento per la vita" e la scelta di proposte accessibili e adattabili alle capacità individuali.',
  },
  {
    id: 'who-pa-factsheet',
    title: 'Physical activity — Fact Sheet',
    authorsOrOrg: 'World Health Organization (WHO)',
    year: 2024,
    evidenceType: 'Raccomandazione ufficiale',
    url: 'https://www.who.int/news-room/fact-sheets/detail/physical-activity',
    summary:
      'Sintesi divulgativa sui benefici dell’attività fisica regolare nella prevenzione delle malattie croniche non trasmissibili, nel benessere psicologico e nel mantenimento dell’autonomia lungo l’intero arco di vita.',
    practicalApplication:
      'Supporta la comunicazione chiara verso i cittadini e le famiglie sull’importanza della continuità rispetto alla prestazione.',
  },
  {
    id: 'bull-2020-bjsm',
    title: 'World Health Organization 2020 guidelines on physical activity and sedentary behaviour',
    authorsOrOrg: 'Bull FC, Al-Ansari SS, Biddle S, et al. — British Journal of Sports Medicine',
    year: 2020,
    evidenceType: 'Evidenza scientifica',
    url: 'https://doi.org/10.1136/bjsports-2020-102955',
    summary:
      'Articolo scientifico di riferimento che illustra le evidenze alla base delle raccomandazioni OMS 2020, evidenziando che anche piccoli incrementi di movimento portano benefici misurabili rispetto all’inattività.',
    practicalApplication:
      'Giustifica l’approccio graduale di SOCIALIADI: nessun obiettivo punitivo, ma micro-sessioni quotidiane in casa e in comunità.',
  },
  {
    id: 'sherrington-2019-cochrane',
    title: 'Exercise for preventing falls in older people living in the community',
    authorsOrOrg: 'Sherrington C, Fairhall NJ, Wallbank GK, et al. — Cochrane Database of Systematic Reviews',
    year: 2019,
    evidenceType: 'Evidenza scientifica',
    url: 'https://doi.org/10.1002/14651858.CD012424.pub2',
    summary:
      'Revisione sistematica Cochrane: programmi di esercizio incentrati su equilibrio funzionale e forza muscolare riducono in modo significativo il tasso di cadute negli anziani residenti in comunità.',
    practicalApplication:
      'Orienta la selezione delle schede di equilibrio con appoggio stabile, alzata dalla sedia e trasferimenti controllati.',
  },
  {
    id: 'ministero-salute-afa',
    title: 'Linee di indirizzo sull’attività fisica per le differenti fasce d’età e riferimento a AFA / EFS',
    authorsOrOrg: 'Ministero della Salute (Italia)',
    year: 2021,
    evidenceType: 'Normativa / Indirizzo',
    url: 'https://www.salute.gov.it/portale/stiliVita/homeStiliVita.jsp',
    summary:
      'Quadro nazionale italiano per la promozione dell’attività fisica nei contesti di vita, distinguendo la promozione generale del movimento dai percorsi di Attività Fisica Adattata (AFA) ed Esercizio Fisico Strutturato (EFS).',
    practicalApplication:
      'Struttura il modulo di Social Prescribing in Health Hub separando il movimento comunitario dai percorsi supervisionati dai chinesiologi AMPA.',
  },
  {
    id: 'dm-77-2022',
    title: 'DM 23 maggio 2022, n. 77 — Modelli e standard per lo sviluppo dell’Assistenza Territoriale nel SSN',
    authorsOrOrg: 'Ministero della Salute / Gazzetta Ufficiale',
    year: 2022,
    evidenceType: 'Normativa / Indirizzo',
    url: 'https://www.gazzettaufficiale.it/eli/id/2022/06/22/22G00085/sg',
    summary:
      'Definisce Case della Comunità, Infermieri di Famiglia e Comunità (IFeC) e integrazione sociosanitaria territoriale come cardini della sanità di prossimità.',
    practicalApplication:
      'Modella il raccordo tra servizi sociali, Community Coach, medici di medicina generale, IFeC e ASL dentro Community Hub e Health Hub.',
  },
  {
    id: 'istat-iss-passi-argento',
    title: 'Sorveglianza PASSI d’Argento e indicatori demografici ISTAT su solitudine e partecipazione',
    authorsOrOrg: 'Istituto Superiore di Sanità (ISS) & ISTAT',
    year: 2024,
    evidenceType: 'Evidenza scientifica',
    url: 'https://www.epicentro.iss.it/passi-argento/',
    summary:
      'Monitora salute, partecipazione sociale, ricorso alle reti di aiuto e percezione dell’isolamento negli over 65 in Italia, evidenziando il ruolo protettivo della rete familiare e di vicinato.',
    practicalApplication:
      'Ispira gli indicatori territoriali aggregati del Comune e il monitoraggio volontario della continuità dei contatti senza profilazione automatica.',
  },
  {
    id: 'who-social-connection',
    title: 'Social isolation and loneliness among older people — Advocacy brief & Decade of Healthy Ageing',
    authorsOrOrg: 'World Health Organization (WHO)',
    year: 2021,
    evidenceType: 'Raccomandazione ufficiale',
    url: 'https://www.who.int/publications/i/item/9789240030749',
    summary:
      'Riconosce l’isolamento sociale e la solitudine come determinanti rilevanti di salute pubblica, promuovendo interventi intergenerazionali e di prossimità comunitaria.',
    practicalApplication:
      'Sostiene la missione di LINK e ASCOLTAMI: trasformare segnali semplici di compagnia in attivazione tempestiva della rete locale.',
  },
  {
    id: 'crea-iss-alimentazione',
    title: 'Linee guida per una sana alimentazione (2018), Sapermangiare e MaestraNatura',
    authorsOrOrg: 'CREA Alimenti e Nutrizione & Istituto Superiore di Sanità (ISS)',
    year: 2018,
    evidenceType: 'Raccomandazione ufficiale',
    url: 'https://www.crea.gov.it/web/alimenti-e-nutrizione/-/linee-guida-per-una-sana-alimentazione-2018',
    summary:
      'Riferimenti nazionali italiani per educazione alimentare basata su dieta mediterranea, stagionalità, lettura consapevole delle etichette e convivialità senza prescrizioni dietetiche individuali.',
    practicalApplication:
      'Alimenta la sezione "A tavola" di LIFE con attività condivise di spesa, cucina e confronto tra generazioni.',
  },
  {
    id: 'bandura-self-efficacy',
    title: 'Self-Efficacy: The Exercise of Control',
    authorsOrOrg: 'Albert Bandura',
    year: 1997,
    evidenceType: 'Evidenza scientifica',
    summary:
      'Teoria psicologica dell’autoefficacia: la fiducia nelle proprie capacità cresce attraverso esperienze di padronanza accessibili, modellamento tra pari e incoraggiamento sociale.',
    practicalApplication:
      'In SOCIALIADI nessuno è solo spettatore: ruoli come Narratore, Giudice gentile o Ideatore valorizzano competenze diverse in ogni età.',
  },
  {
    id: 'deci-ryan-sdt',
    title: 'Self-Determination Theory and the Facilitation of Intrinsic Motivation, Social Development, and Well-Being',
    authorsOrOrg: 'Deci EL, Ryan RM — American Psychologist',
    year: 2000,
    evidenceType: 'Evidenza scientifica',
    summary:
      'La motivazione duratura nasce dal soddisfacimento di tre bisogni psicologici di base: autonomia, competenza e relazione (relatedness).',
    practicalApplication:
      'Giustifica il medagliere cooperativo non competitivo e la libertà di scelta di ASCOLTAMI.',
  },
  {
    id: 'socialiadi-affordance-design',
    title: 'Affordance ambientali domestiche e modello intergenerazionale SOCIALIADI (evoluzione delle FOSSELLIADI)',
    authorsOrOrg: 'Progetto SOCIALIADI 2056 — Adattamento progettuale',
    year: 2026,
    evidenceType: 'Adattamento progettuale SOCIALIADI',
    summary:
      'Rielaborazione progettuale basata sulla teoria ecologica delle affordance (J.J. Gibson) e sull’apprendimento intergenerazionale reciproco: la casa e il gioco cooperativo diventano inviti spontanei al movimento fuori dallo schermo. Nota metodologica: la separazione tra 18–29 e 30–64 anni è una scelta progettuale; l’OMS considera un’unica fascia 18–64 anni.',
    practicalApplication:
      'Struttura Casa Attiva, le 30+ attività Socialiadi e la regola "Adesso mettete via il telefono".',
  },
];

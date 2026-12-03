// Dati edizione UniSuperiori 2026
// Modello riutilizzabile: per creare una nuova edizione (es. 2027), duplica questo file in data/2027.js
window.UNISUP_EDITION = {
  year: 2026,
  title: 'UniSuperiori 2026',
  dateDay: '22',
  dateMonth: 'APRILE',
  dateFull: '22 aprile 2026',
  venue: 'ITS E. Balducci · Pontassieve (FI)',
  subtitle: 'Un evento di orientamento alla pari e promozione della salute mentale, da Studenti a Studenti.',
  summary: 'Settantasei postazioni tra facoltà universitarie, accademie di design, ITS Academy, mondo del lavoro, volontariato e Spazio Interattivo nella palestra dell’ITS E. Balducci.',

  editionsNav: [
    { year: 2026, href: '2026.html' },
    { year: 2025, href: '2025.html' },
    { year: 2024, href: '2024.html' },
    { year: 2023, href: '2023.html' }
  ],

  schedule: [
    { time: '09:10', label: 'Discorso introduttivo (1° turno)', note: 'Accoglienza con le educatrici e la psichiatra sul tema del benessere mentale.' },
    { time: '09:20 – 11:05', label: 'Primo turno di Open Day', note: 'Visita libera agli stand e confronto diretto con universitari e realtà partecipanti.' },
    { time: '11:05 – 11:15', label: 'Intervallo e cambio turno', note: 'Pausa tra il primo e il secondo ingresso delle classi.' },
    { time: '11:15 – 11:20', label: 'Discorso introduttivo (2° turno)', note: 'Apertura dedicata alle classi del secondo turno.' },
    { time: '11:20 – 13:30', label: 'Secondo turno di Open Day', note: 'Secondo turno di dialoghi ai banchini fino al termine della mattinata.' }
  ],

  pdfs: [
    {
      title: 'Mappa 2026',
      desc: 'Planimetria completa della palestra con tutte le 76 postazioni divise per ambito.',
      href: '../assets/pdf/mappa-2026.pdf'
    },
    {
      title: 'Flyer 2026',
      desc: 'Pieghievole sintetico con storia del progetto, orari, risorse utili e contatti.',
      href: '../assets/pdf/flyer-2026.pdf'
    },
    {
      title: 'Locandina 2026',
      desc: 'Presentazione estesa del progetto, obiettivi, elenco delle facoltà e realtà aderenti.',
      href: '../assets/pdf/locandina-2026.pdf'
    }
  ],

  // Partner specifici di questa edizione (i partner permanenti sono nella landing UniSuperiori)
  partners: [
    {
      id: 'albero-di-maia',
      name: 'Associazione “Albero di Maia”',
      role: 'Partner dell’edizione 2026',
      logo: '../assets/img/partner/albero-di-maia.jfif',
      address: 'Via Guido Reni 12, Pontassieve (FI)',
      phone: '338 646 8189',
      email: 'alicemargheri@hotmail.it',
      url: 'https://www.alberodimaia.it',
      urlLabel: 'www.alberodimaia.it'
    },
    {
      id: 'educatori-senza-frontiere',
      name: 'Educatori Senza Frontiere ETS',
      role: 'Partner & stand Volontariato',
      logo: '../assets/img/partner/educatori-senza-frontiere.jpg',
      description: 'Ente del Terzo Settore impegnato nell’educazione, nella formazione e nel volontariato in contesti italiani e internazionali.'
    },
    {
      id: 'genio-in-21-giorni',
      name: 'Genio in 21 giorni',
      role: 'Partner & stand metodo di studio',
      logo: '../assets/img/partner/logo-genio21giorni.png',
      logoBg: '#0E1F40',
      description: 'Presente all’evento con uno spazio dedicato a metodo di studio, memorizzazione e organizzazione del percorso universitario.'
    }
  ],

  // Ambiti ufficiali campionati da Mappa 2026
  ambiti: {
    umanistico:          { label: 'Umanistico e Sociale',   color: '#EAA346' },
    architettura_design: { label: 'Architettura e Design',  color: '#CD762C' },
    scientifico:         { label: 'Ambito Scientifico',     color: '#A6B698' },
    ingegnerie:          { label: 'Ingegnerie',             color: '#82846B' },
    lavoro:              { label: 'Mondo del Lavoro',       color: '#973821' },
    volontariato:        { label: 'Volontariato',           color: '#815734' },
    its:                 { label: 'ITS Academy',            color: '#4C1D20' }
  },

  // Mappa della palestra: griglia 13 colonne x 6 righe fedele a Mappa 2026.pdf
  // Ogni stand ha: id, name, ambito, row (1..6), col (1..13), isIts?, special?, note?, contacts?, link_uilo?
  map: {
    cols: 13,
    rows: 6,
    ingresso: { col: 13, label: 'INGRESSO' },
    stands: [
      // ROW 1
      { id: 'ing-meccanica',       row: 1, col: 1,  name: 'Ingegneria Meccanica',         ambito: 'ingegnerie',          link_uilo: '' },
      { id: 'ing-gestionale',      row: 1, col: 2,  name: 'Ingegneria Gestionale',        ambito: 'ingegnerie',          link_uilo: '' },
      { id: 'ing-informatica',     row: 1, col: 3,  name: 'Ingegneria Informatica',       ambito: 'ingegnerie',          link_uilo: '' },
      { id: 'ing-ambientale',      row: 1, col: 4,  name: 'Ingegneria Ambientale',        ambito: 'ingegnerie',          link_uilo: '' },
      { id: 'architettura',        row: 1, col: 5,  name: 'Architettura',                 ambito: 'architettura_design', link_uilo: '' },
      { id: 'design',              row: 1, col: 6,  name: 'Design',                       ambito: 'architettura_design', note: 'Product, Interior, Communication and Eco-social Design.', link_uilo: '' },
      { id: 'ied',                 row: 1, col: 7,  name: 'IED',                          ambito: 'architettura_design', note: 'Istituto Europeo di Design.', link_uilo: '' },
      { id: 'accademia-italiana',  row: 1, col: 8,  name: 'Accademia Italiana',           ambito: 'architettura_design', link_uilo: '' },
      { id: 'polimoda',            row: 1, col: 9,  name: 'Polimoda',                     ambito: 'architettura_design', link_uilo: '' },
      { id: 'unirufa',             row: 1, col: 10, name: 'UniRUFA',                      ambito: 'architettura_design', link_uilo: '' },
      { id: 'istituto-modartech',  row: 1, col: 11, name: 'Istituto Modartech',           ambito: 'architettura_design', link_uilo: '' },
      { id: 'laba',                row: 1, col: 12, name: 'LABA',                         ambito: 'umanistico',          note: 'Libera Accademia di Belle Arti.', link_uilo: '' },
      { id: 'scuola-cinema',       row: 1, col: 13, name: 'Scuola di Cinema “Immagina”',  ambito: 'umanistico',          link_uilo: '' },

      // ROW 2
      { id: 'ing-elettronica',     row: 2, col: 1,  name: 'Ingegneria Elettronica',       ambito: 'ingegnerie',          link_uilo: '' },
      { id: 'ing-biomedica',       row: 2, col: 2,  name: 'Ingegneria Biomedica',         ambito: 'ingegnerie',          link_uilo: '' },
      { id: 'informatica',         row: 2, col: 3,  name: 'Informatica',                  ambito: 'scientifico',         link_uilo: '' },
      { id: 'its-energia',         row: 2, col: 4,  name: 'ITS Energia Ambiente',         ambito: 'scientifico',         isIts: true, note: 'Istituto Tecnologico Superiore · percorso terziario professionalizzante con crediti universitari.', link_uilo: '' },
      { id: 'scienze-agrarie',     row: 2, col: 5,  name: 'Scienze Agrarie',              ambito: 'scientifico',         link_uilo: '' },
      { id: 'beni-artistici',      row: 2, col: 6,  name: 'Beni Artistici e Culturali',   ambito: 'umanistico',          link_uilo: '' },
      { id: 'progeas',             row: 2, col: 7,  name: 'PROGEAS',                      ambito: 'umanistico',          note: 'Progettazione e gestione di eventi e imprese dell’arte e dello spettacolo.', link_uilo: '' },
      { id: 'conservatorio',       row: 2, col: 8,  name: 'Conservatorio',                ambito: 'umanistico',          link_uilo: '' },
      { id: 'lettere',             row: 2, col: 9,  name: 'Lettere',                      ambito: 'umanistico',          link_uilo: '' },
      { id: 'lingue',              row: 2, col: 10, name: 'Lingue',                       ambito: 'umanistico',          link_uilo: '' },
      { id: 'storia',              row: 2, col: 11, name: 'Storia',                       ambito: 'umanistico',          link_uilo: '' },
      { id: 'filosofia',           row: 2, col: 12, name: 'Filosofia',                    ambito: 'umanistico',          link_uilo: '' },
      { id: 'scuola-liminal',      row: 2, col: 13, name: 'Scuola Liminal',               ambito: 'umanistico',          note: 'Teatro evolutivo e counseling a Firenze.', link_uilo: '' },

      // ROW 3
      { id: 'matematica',          row: 3, col: 1,  name: 'Matematica',                   ambito: 'scientifico',         link_uilo: '' },
      { id: 'statistica',          row: 3, col: 2,  name: 'Statistica',                   ambito: 'scientifico',         link_uilo: '' },
      { id: 'fisica',              row: 3, col: 3,  name: 'Fisica',                       ambito: 'scientifico',         link_uilo: '' },
      { id: 'its-prime',           row: 3, col: 4,  name: 'ITS Prime',                    ambito: 'scientifico',         isIts: true, note: 'Istituto Tecnologico Superiore per la meccanica, meccatronica e robotica.', link_uilo: '' },
      { id: 'enologia',            row: 3, col: 5,  name: 'Enologia',                     ambito: 'scientifico',         link_uilo: '' },
      { id: 'its-mita',            row: 3, col: 6,  name: 'ITS MITA',                     ambito: 'architettura_design', isIts: true, note: 'Istituto Tecnologico Superiore · Made in Italy Tuscany Academy (moda e pelletteria).', link_uilo: '' },
      { id: 'its-prodigi',         row: 3, col: 7,  name: 'ITS Prodigi',                  ambito: 'scientifico',         isIts: true, note: 'Istituto Tecnologico Superiore per le tecnologie dell’informazione e della comunicazione.', link_uilo: '' },
      { id: 'its-machina-lonati',  row: 3, col: 8,  name: 'ITS Machina Lonati',           ambito: 'architettura_design', isIts: true, note: 'Istituto Tecnologico Superiore · design, moda e comunicazione.', link_uilo: '' },
      { id: 'its-eat',             row: 3, col: 9,  name: 'ITS EAT',                      ambito: 'scientifico',         isIts: true, note: 'Istituto Tecnologico Superiore · agroalimentare e sostenibilità.', link_uilo: '' },
      { id: 'psicologia',          row: 3, col: 10, name: 'Psicologia',                   ambito: 'umanistico',          link_uilo: '' },
      { id: 'scienze-sociali',     row: 3, col: 11, name: 'Scienze Sociali',              ambito: 'umanistico',          link_uilo: '' },
      { id: 'scienze-comunicazione', row: 3, col: 12, name: 'Scienze della Comunicazione', ambito: 'umanistico',         link_uilo: '' },
      { id: 'iulm',                row: 3, col: 13, name: 'IULM Università',              ambito: 'umanistico',          link_uilo: '' },

      // ROW 4
      { id: 'chimica',             row: 4, col: 1,  name: 'Chimica',                      ambito: 'scientifico',         link_uilo: '' },
      { id: 'biologia',            row: 4, col: 2,  name: 'Biologia',                     ambito: 'scientifico',         link_uilo: '' },
      { id: 'biotecnologie',       row: 4, col: 3,  name: 'Biotecnologie',                ambito: 'scientifico',         link_uilo: '' },
      { id: 'scienze-naturali',    row: 4, col: 4,  name: 'Scienze Naturali',             ambito: 'scientifico',         link_uilo: '' },
      { id: 'scienze-veterinarie', row: 4, col: 5,  name: 'Scienze Veterinarie',          ambito: 'scientifico',         link_uilo: '' },
      { id: 'medicina',            row: 4, col: 6,  name: 'Medicina',                     ambito: 'scientifico',         link_uilo: '' },
      { id: 'odontoiatria',        row: 4, col: 7,  name: 'Odontoiatria',                 ambito: 'scientifico',         link_uilo: '' },
      { id: 'farmacia',            row: 4, col: 8,  name: 'Farmacia',                     ambito: 'scientifico',         link_uilo: '' },
      { id: 'ctf',                 row: 4, col: 9,  name: 'CTF',                          ambito: 'scientifico',         note: 'Chimica e Tecnologia Farmaceutiche.', link_uilo: '' },
      { id: 'scienze-educazione',  row: 4, col: 10, name: 'S. Educazione e della Formazione', ambito: 'umanistico',      link_uilo: '' },
      { id: 'scienze-form-primaria', row: 4, col: 11, name: 'S. Formazione Primaria',     ambito: 'umanistico',          link_uilo: '' },
      { id: 'educazione-prof',     row: 4, col: 12, name: 'Educazione Professionale',     ambito: 'umanistico',          link_uilo: '' },
      { id: 'nemo',                row: 4, col: 13, name: 'NEMO',                         ambito: 'umanistico',          note: 'Accademia di Arti Digitali di Firenze.', link_uilo: '' },

      // ROW 5
      { id: 'infermieristica',     row: 5, col: 1,  name: 'Infermieristica',              ambito: 'scientifico',         link_uilo: '' },
      { id: 'ostetricia',          row: 5, col: 2,  name: 'Ostetricia',                   ambito: 'scientifico',         link_uilo: '' },
      { id: 'fisioterapia',        row: 5, col: 3,  name: 'Fisioterapia',                 ambito: 'scientifico',         link_uilo: '' },
      { id: 'logopedia',           row: 5, col: 4,  name: 'Logopedia',                    ambito: 'scientifico',         link_uilo: '' },
      { id: 'dietistica',          row: 5, col: 5,  name: 'Dietistica',                   ambito: 'scientifico',         link_uilo: '' },
      { id: 'osteopatia',          row: 5, col: 6,  name: 'Osteopatia',                   ambito: 'scientifico',         link_uilo: '' },
      { id: 'scienze-motorie',     row: 5, col: 7,  name: 'Scienze Motorie',              ambito: 'scientifico',         link_uilo: '' },
      { id: 'tecniche-lab-biomed', row: 5, col: 8,  name: 'Tecniche di Laboratorio Biomedico', ambito: 'scientifico',    link_uilo: '' },
      { id: 'its-sati',            row: 5, col: 9,  name: 'ITS SATI',                     ambito: 'umanistico',          isIts: true, note: 'Istituto Tecnologico Superiore · servizi alle imprese, turismo e innovazione.', link_uilo: '' },
      { id: 'giurisprudenza',      row: 5, col: 10, name: 'Giurisprudenza',               ambito: 'umanistico',          link_uilo: '' },
      { id: 'economia',            row: 5, col: 11, name: 'Economia',                     ambito: 'umanistico',          link_uilo: '' },
      { id: 'scienze-politiche',   row: 5, col: 12, name: 'Scienze Politiche',            ambito: 'umanistico',          link_uilo: '' },
      { id: 'seci',                row: 5, col: 13, name: 'SECI',                         ambito: 'umanistico',          note: 'Sviluppo Economico, Cooperazione Internazionale e Gestione dei Conflitti.', link_uilo: '' },

      // ROW 6
      { id: 'synergie',            row: 6, col: 1,  name: 'Synergie',                     ambito: 'lavoro',              note: 'Agenzia per il lavoro · orientamento al curriculum e ingresso in azienda.', link_uilo: '' },
      { id: 'agenzia-lavoro',      row: 6, col: 2,  name: 'Agenzia del Lavoro',           ambito: 'lavoro',              link_uilo: '' },
      { id: 'centro-impiego',      row: 6, col: 3,  name: 'Centro per l’Impiego',         ambito: 'lavoro',              link_uilo: '' },
      { id: 'esercito-italiano',   row: 6, col: 4,  name: 'Esercito Italiano',            ambito: 'lavoro',              link_uilo: '' },
      { id: 'genio-21-giorni',     row: 6, col: 5,  name: 'Genio in 21 Giorni',           ambito: 'umanistico',          special: 'outlined', note: 'Partner dell’edizione 2026 · stand dedicato al metodo di studio.', link_uilo: '' },
      { id: 'spazio-interattivo',  row: 6, col: 7,  name: 'Spazio Interattivo',           ambito: 'its',                 special: 'planet', note: 'Spazio dedicato all’ascolto, alle attività di confronto e al benessere emotivo.', link_uilo: '' },
      { id: 'educatori-senza-frontiere', row: 6, col: 9, name: 'Educatori Senza Frontiere', ambito: 'volontariato',      note: 'Partner dell’edizione 2026 · volontariato educativo in Italia e all’estero.', link_uilo: '' },
      { id: 'servizio-civile',     row: 6, col: 10, name: 'Servizio Civile',              ambito: 'volontariato',        note: 'Servizio Civile Universale · esperienze di cittadinanza attiva per giovani.', link_uilo: '' },
      { id: 'ssati',               row: 6, col: 11, name: 'SSATI',                        ambito: 'umanistico',          link_uilo: '' },
      { id: 'uni-college',         row: 6, col: 12, name: 'Uni College',                  ambito: 'umanistico',          link_uilo: '' },
      { id: 'uni-strasi',          row: 6, col: 13, name: 'UniStrasi',                    ambito: 'umanistico',          note: 'Università per Stranieri di Siena.', link_uilo: '' }
    ]
  },

  // Lascia vuoti questi array finché non ci sono foto o recensioni reali:
  // il template nasconde automaticamente le relative sezioni quando sono vuote.
  gallery: [],
  socialLinks: [],
  testimonials: []
};

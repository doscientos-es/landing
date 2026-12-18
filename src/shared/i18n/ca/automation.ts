export default {
  title: 'Automatització de processos per a pimes a Catalunya | Doscientos',
  description:
    'Automatitzem cites, factures i renovacions per a pimes a Catalunya. Prova tres exemples, consulta preus i terminis i demana una diagnosi gratuïta.',
  heading: 'Automatització de processos per a pimes',
  crumb: 'Automatització de processos',
  intro:
    'Connectem les eines que ja fas servir perquè el teu equip deixi de copiar dades, anar darrere les factures i apuntar cites a mà.',
  diagnose: 'Demana una diagnosi gratuïta',
  from: 'Des de 5.000 € ↓',
  example: 'Tria un exemple d’automatització',
  crmAlt: 'Tauler de gestió de Bitácora',
  fromTo: 'De tres hores a quinze minuts',
  caseText:
    'A Bitácora, l’equip de logística repassava els albarans un per un per facturar. Ara el sistema els agrupa i prepara les factures perquè l’equip només les hagi de revisar.',
  caseLink: 'Veure el projecte de Bitácora (en castellà) ↗',
  what: 'Què val la pena automatitzar?',
  measure:
    'Tria una tasca que repetiu cada setmana i que tingui regles clares. Multiplica els minuts que hi dediqueu per les vegades que la feu. Ja tens una primera estimació del temps que podeu recuperar.',
  rules: 'Si les regles canvien cada setmana, primer les aclarim amb tu.',
  analyze: 'Analitza el meu procés ↗',
  teamAlt: 'L’equip de Doscientos',
  price: 'Preu, terminis i primers passos',
  priceText:
    'Des de 5.000 € i unes sis setmanes per a un primer procés. Acordem l’abast i el preu abans de començar.',
  other: 'Altres processos i serveis (en castellà)',
  flows: [
    {
      title: 'Cites',
      actions: [
        'Teniu forat dijous a les deu?',
        'Dijous, 10.00 h · Cita reservada',
        'Confirmació enviada a la Marta',
      ],
    },
    {
      title: 'Factures',
      actions: [
        'Factura nova de proveïdor',
        'PDF desat a la carpeta d’abril',
        'Avís a Finances perquè la revisi',
      ],
    },
    {
      title: 'Renovacions',
      actions: [
        'El contracte venç d’aquí a 30 dies',
        'Seguiment dilluns a les 9.00 h',
        'Recordatori enviat a Vendes',
      ],
    },
  ],
  faqs: [
    {
      question: 'Quin procés hauria d’automatitzar primer una pime?',
      answer:
        'El que repetiu sovint, té regles clares, genera errors costosos i disposa de dades. Sovint es troba en fulls d’Excel, renovacions, incidències, documents o informes.',
    },
    {
      question: 'Sempre cal programari a mida?',
      answer:
        'No. Si una eina existent resol el procés amb pocs ajustos, és millor aprofitar-la. El programari a mida compensa quan el procés us diferencia o no encaixa en una eina genèrica.',
    },
    {
      question: 'Com es calcula el retorn d’una automatització?',
      answer:
        'Mesurem les hores de feina repetitiva, el cost per persona, la freqüència, els errors evitats, els retards reduïts i les oportunitats recuperades. Per això comencem amb una diagnosi curta.',
    },
    {
      question: 'Quant costa automatitzar un procés?',
      answer:
        'Els nostres projectes van dels 5.000 € per a una primera versió senzilla als 40.000 € o més per a plataformes complexes. Acordem un preu fix abans de començar: 30 % a l’inici, 40 % a mig projecte i 30 % al lliurament. La xifra concreta surt de la diagnosi, amb l’abast acordat per escrit.',
    },
    {
      question: 'Quant triga a funcionar una automatització?',
      answer:
        'Una primera versió que resol un procés complet sol estar llesta en unes sis setmanes. Si té diverses integracions o una migració important, normalment entre deu i dotze setmanes. Fem demostracions setmanals perquè el teu equip pugui validar el sistema a mesura que avança.',
    },
    {
      question: 'Com s’implanta sense aturar la feina?',
      answer:
        'Construïm per fases i en paral·lel amb el sistema actual. Provem el procés amb dades reals abans del canvi. En migracions grans, mantenim els dos sistemes en funcionament fins que el nou demostra que pot substituir l’anterior.',
    },
  ],
} satisfies typeof import('../es/automation').default

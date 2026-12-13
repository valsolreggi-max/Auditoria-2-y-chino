import type { BlogPostContent } from '../../types';

export const de: BlogPostContent = {
  slug: 'erste-immobilie-katalonien-junge-kaeufer',
  title: 'Die erste eigene Wohnung in Katalonien als junger Mensch kaufen: Steuern, Förderungen und nötiges Eigenkapital',
  subtitle:
    'Welche Steuer Sie zahlen, welche Ermäßigung Sie bekommen können, welche Hilfen es für die Hypothek gibt und wie viel eigenes Geld Sie brauchen.',
  seoTitle: 'Erste Wohnung in Katalonien unter 36: Steuer und Förderung',
  metaDescription:
    'Mit 35 Jahren oder jünger zahlen Sie in Katalonien unter Umständen 5 % statt 10 % Grunderwerbsteuer. Voraussetzungen, Hilfen für die Hypothek und nötiges Eigenkapital.',
  excerpt:
    'Mit 35 Jahren oder jünger können Sie die Hälfte der Steuer auf den Kauf sparen. Ich erkläre die Voraussetzungen und die Hilfen für die Hypothek in einfachen Worten.',
  authorRole: 'Diplomierte Maklerin (API) und Expertin für Immobilienbewertung (Perito Judicial Inmobiliario)',
  readingTime: '6 Min. Lesezeit',
  updatedLabel: 'Aktualisiert im November 2026',
  blocks: [
    {
      type: 'p',
      text: 'Diese Woche hatte ich mit einem 29-Jährigen zu tun, der seine erste eigene Wohnung sucht. Da es sein erster Kauf ist, hatte er Fragen und wollte wissen, wie viel Steuern er zahlen würde.',
    },
    {
      type: 'p',
      text: 'Weil er 35 Jahre oder jünger ist, kann er eine Ermäßigung bei der Steuer auf den Kauf bekommen. Ich möchte das einfach erklären, damit dieser Artikel allen jungen Menschen hilft, die ihre erste Wohnung suchen.',
    },
    {
      type: 'p',
      text: 'Ich erkläre Ihnen, welche Steuer Sie zahlen, welche Ermäßigung Sie bekommen können, welche öffentlichen Hilfen es für die Hypothek gibt und wie viel eigenes Geld Sie wirklich brauchen.',
    },

    { type: 'h2', text: 'Grunderwerbsteuer (ITP): was sie ist und wie viel man zahlt' },
    {
      type: 'p',
      text: 'Wenn Sie in Katalonien eine Bestandsimmobilie kaufen, zahlen Sie eine Steuer namens ITP (*Impuesto de Transmisiones Patrimoniales*), die spanische Grunderwerbsteuer. Bei einem Kauf bis 600.000 Euro beträgt sie **10 %**. Junge Käufer können **5 %** zahlen, also die Hälfte.',
    },
    {
      type: 'p',
      text: 'Sie wird normalerweise auf den Preis berechnet, der in der notariellen Kaufurkunde (*escritura*) steht, also dem Kaufvertrag, den Sie vor dem Notar unterschreiben. Es gibt eine Ausnahme: Ist der Referenzwert der Immobilie (*valor de referencia*, nicht zu verwechseln mit dem Katasterwert) höher als der Preis, wird die Steuer auf den Referenzwert berechnet.',
    },
    {
      type: 'p',
      text: 'Ich gehe hier nicht ins Detail, aber der Wert lässt sich sehr leicht abfragen: Sie finden ihn im [Online-Portal des Katasters](https://www1.sedecatastro.gob.es/Accesos/SECAccvr.aspx) (*Sede Electrónica del Catastro*) unter *Valor de referencia*. Halten Sie die Katasternummer der Immobilie (ihre Kennung im Kataster) und Ihre spanische digitale Identifizierung bereit.',
    },

    { type: 'h2', text: 'Welche Voraussetzungen müssen Sie für die 5 % erfüllen?' },
    {
      type: 'p',
      text: '**1. Am Tag der Unterzeichnung der Kaufurkunde 35 Jahre oder jünger sein.** Wenn Sie bereits 36 geworden sind, bekommen Sie diese Ermäßigung nicht.',
    },
    {
      type: 'p',
      text: '**2. Die Einkommensgrenze nicht überschreiten: 36.000 Euro.** Achtung: Das ist nicht Ihr Gehalt. Das Finanzamt geht von dem aus, was Sie im Jahr verdient haben, und zieht einige Beträge ab. Die Zahl, die übrig bleibt, darf 36.000 Euro nicht übersteigen, und sie wird Ihrer letzten spanischen Einkommensteuererklärung entnommen. Wenn Sie die Zahl nicht kennen oder unsicher sind, können Sie einen *Gestor* fragen (einen Berater für Steuer- und Behördenangelegenheiten).',
    },
    {
      type: 'p',
      text: '**3. Drei Jahre in der Wohnung leben.** Sie haben ab dem Kauf 12 Monate Zeit, um einzuziehen, und ab dem Einzug müssen Sie 3 Jahre ohne Unterbrechung dort wohnen. Wenn Sie die Wohnung vorher verkaufen oder ausziehen, müssen Sie die anderen 5 % nachzahlen, mit Zinsen. Es gibt begründete Ausnahmen, etwa einen beruflichen Umzug, eine Heirat oder eine Trennung. Wenn das bei Ihnen zutrifft, lassen Sie sich beraten.',
    },

    { type: 'h2', text: 'Hilfen für die Hypothek' },
    {
      type: 'p',
      text: 'Heute bekommen manche jungen Menschen eine Hypothek über 100 % des Kaufpreises, aber das geschieht nicht automatisch: Die Bank prüft jeden Fall einzeln. Diese zwei öffentlichen Hilfen können Ihnen helfen, kein Eigenkapital einbringen zu müssen. Rechnen Sie nicht damit, beide gleichzeitig zu nutzen.',
    },
    { type: 'h3', text: 'Die ICO-Bürgschaft' },
    {
      type: 'p',
      text: 'Über das ICO (*Instituto de Crédito Oficial*, die staatliche Förderbank Spaniens) bürgt der Staat gegenüber der Bank für einen Teil Ihres Darlehens. So kann die Bank Ihnen bis zu 100 % leihen (vom Preis oder vom Bankgutachten, je nachdem, was niedriger ist). Es ist kein geschenktes Geld: Sie zahlen das ganze Darlehen zurück, mit Zinsen.',
    },
    {
      type: 'ul',
      items: [
        'Sie müssen bei Unterzeichnung der Hypothek jünger als 36 Jahre sein.',
        'Die Wohnung darf in Katalonien höchstens 300.000 Euro kosten.',
        'Sie müssen seit 2 Jahren ununterbrochen legal in Spanien wohnen.',
        'Sie dürfen keine andere Wohnung besitzen (es gibt einige Ausnahmen) und kein Vermögen von mehr als 150.000 Euro haben.',
        'Es gibt eine Einkommensgrenze, die je nach Provinz unterschiedlich ist.',
      ],
    },
    {
      type: 'p',
      text: 'Sie beantragen sie bei einer Bank, die am Programm teilnimmt, und die Hypothek kann bis zum 31. Dezember 2027 unterschrieben werden.',
    },
    { type: 'h3', text: 'Das Darlehen der Generalitat für junge Menschen' },
    {
      type: 'p',
      text: 'Es heißt *Préstec Emancipació*. Die Generalitat (die katalanische Regierung) leiht Ihnen bis zu 20 % für das Eigenkapital, höchstens 50.000 Euro und **zinsfrei**. Sie beginnen erst mit der Rückzahlung, wenn Ihre Hypothek abbezahlt ist, und haben dann 5 Jahre Zeit.',
    },
    {
      type: 'p',
      text: 'Es richtet sich an Menschen zwischen 18 und 40 Jahren, die in einer katalanischen Gemeinde gemeldet sind (*empadronados*) und ihre erste Wohnung kaufen, um selbst darin zu wohnen. Auch hier gibt es eine Einkommensgrenze. Der Antrag wird online beim Institut Català de Finances (ICF) gestellt.',
    },
    {
      type: 'p',
      text: '**Sehr wichtig:** Mit diesem Darlehen wird die Wohnung dauerhaft zu einer geförderten Wohnung mit Preisbindung. Sie können sie nicht zu einem beliebigen Preis verkaufen, und um sie zu vermieten, brauchen Sie eine Genehmigung.',
    },

    { type: 'h2', text: 'Wie viel eigenes Geld brauchen Sie?' },
    {
      type: 'p',
      text: 'Auch wenn die Wohnung zu 100 % finanziert wird, brauchen Sie Ersparnisse für die Steuer und die Kaufnebenkosten. Wenn Sie die Voraussetzungen erfüllen, rechnen Sie mit etwa **7 % des Kaufpreises**:',
    },
    {
      type: 'ul',
      items: [
        '**5 % Steuer** (ITP).',
        '**Rund 2 % weitere Kosten**, etwa für das Bankgutachten und in der Regel für Notar und Grundbucheintragung des Kaufs. Das ist ein Richtwert.',
      ],
    },
    { type: 'p', text: 'Wenn die Bank nicht 100 % finanziert, müssen Sie den fehlenden Teil ebenfalls selbst aufbringen.' },
    {
      type: 'p',
      text: 'Außerdem wird bei der Reservierung der Wohnung meist eine Anzahlung verlangt. Diese müssen Sie in diesem Moment haben, und sie wird später vom Preis abgezogen.',
    },

    { type: 'h2', text: 'Wo Sie anfangen' },
    {
      type: 'ul',
      items: [
        '**1. Gehen Sie zur Bank, bevor Sie eine Wohnung suchen.** Fragen Sie, wie viel man Ihnen leihen kann und ob die Bank mit der ICO-Bürgschaft arbeitet. Die Bürgschaft beantragen Sie bei derselben Bank, die prüft, ob Sie die Voraussetzungen erfüllen.',
        '**2. Sehen Sie sich Ihre letzte Einkommensteuererklärung an** und prüfen Sie die Voraussetzungen für die 5 %. Sie müssen vorher keine Genehmigung einholen: Sie wenden die Ermäßigung an, wenn Sie die Steuer zahlen, und die katalanische Steuerbehörde (*Agència Tributària de Catalunya*) kann das später prüfen. Fragen Sie im Zweifel einen *Gestor*.',
        '**3. Wenn Sie das Darlehen der Generalitat interessiert,** beantragen Sie es online beim Institut Català de Finances, das prüft, ob Sie die Voraussetzungen erfüllen. Wird es bewilligt, haben Sie 6 Monate Zeit, die Hypothek bei einer teilnehmenden Bank zu unterschreiben.',
        '**4. Nach der Unterzeichnung der Kaufurkunde** haben Sie einen Monat Zeit, die Steuer bei der Agència Tributària de Catalunya zu zahlen.',
      ],
    },
    {
      type: 'p',
      text: '**Sie besichtigen Wohnungen und möchten wissen, worauf Sie achten sollten?** Lesen Sie [Immobilienkauf in Spanien: worauf achten](https://www.goldencoastpropertyadvisory.com/de/blog/immobilienkauf-spanien-worauf-achten).',
    },
  ],
  summaryTitle: 'Das Wichtigste',
  summary: [
    'Mit 35 Jahren oder jünger und innerhalb der Einkommensgrenze sinkt die ITP von 10 % auf 5 %.',
    'Um die 5 % zu behalten, müssen Sie 3 Jahre ohne Unterbrechung in der Wohnung leben.',
    'Die ICO-Bürgschaft und das Darlehen der Generalitat helfen beim Eigenkapital. Rechnen Sie nicht damit, beide gleichzeitig zu nutzen.',
    'Planen Sie rund 7 % des Kaufpreises an Ersparnissen für Steuer und Nebenkosten ein.',
    'Fangen Sie bei der Bank an, bevor Sie eine Wohnung suchen.',
  ],
  ctaTitle: 'Sie suchen Ihre erste eigene Wohnung?',
  ctaText:
    'Die erste eigene Wohnung zu kaufen ist eine sehr wichtige Entscheidung, und es ist normal, Fragen zu haben. Wenn Sie zwischen Sitges und Calafell suchen, schreiben Sie mir, und wir sehen uns alles an, bevor Sie etwas unterschreiben.',
  ctaButton: 'Beratung anfragen',
  sourcesTitle: 'Offizielle Quellen',
  sources: [
    { label: 'Agència Tributària de Catalunya: Steuersätze der ITP', url: 'https://atc.gencat.cat/ca/tributs/itpajd/tpo/tarifes-tipus/' },
    { label: 'Agència Tributària de Catalunya: Bemessungsgrundlage und Referenzwert', url: 'https://atc.gencat.cat/ca/tributs/itpajd/tpo/base-imposable/' },
    { label: 'Agència Tributària de Catalunya: Entstehung der Steuer und Frist', url: 'https://atc.gencat.cat/ca/tributs/itpajd/tpo/meritacio/' },
    { label: 'ICO: Bürgschaftsprogramm für die erste Wohnung', url: 'https://www.ico.es/web/guest/linea-avales-hipoteca-primera-vivienda' },
    { label: 'ICF: Préstec Habitatge Emancipació', url: 'https://www.icf.cat/ca/prestecs/habitatge/icf-habitatge-emancipacio' },
    { label: 'Generalitat de Catalunya: Darlehen für junge Menschen beim Auszug von zu Hause', url: 'https://habitatge.gencat.cat/ca/ajuts/prestecs-per-a-lemancipacio-dels-joves/' },
    { label: 'Online-Portal des Katasters: Referenzwert', url: 'https://www1.sedecatastro.gob.es/Accesos/SECAccvr.aspx' },
    { label: 'Generaldirektion des Katasters: häufige Fragen', url: 'https://www.catastro.hacienda.gob.es/es-ES/faqs.html' },
  ],
  disclaimer:
    'Allgemeine Information, Stand 30. November 2026. Lassen Sie Ihren Fall vor der Unterschrift von Ihrer Bank oder Ihrem Gestor bestätigen.',
};

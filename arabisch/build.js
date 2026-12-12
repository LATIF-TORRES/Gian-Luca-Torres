// Erstellt "Arabisch lesen – von den Buchstaben bis zum Tajwid" als PDF.
// Aufruf: npm install && npm run build
// Ergebnis: arabisch-lesen-bis-tajwid.pdf (und build/index.html zum Ansehen)

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const OUT_DIR = path.join(__dirname, 'build');
const PDF = path.join(__dirname, 'arabisch-lesen-bis-tajwid.pdf');

// ---------- Hilfen ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// [..] im arabischen Text wird farbig markiert (Klasse cls)
const mk = (s, cls) => esc(s).replace(/\[([^\]]+)\]/g, `<span class="${cls}">$1</span>`);
const ar = (s, cls = '', size = '') => `<span class="ar ${size}${(s.match(/ /g) || []).length > 5 ? ' wrap' : ''}" dir="rtl" lang="ar">${cls ? mk(s, cls) : esc(s).replace(/[\[\]]/g, '')}</span>`;
const T = 'ـ';
// Arabische Wörter in deutschem Text automatisch richtig setzen
const auto = (s) => s.replace(/[\u0600-\u06FF]+(?: [\u0600-\u06FF]+)*/g, (m) => ar(m)); // Tatweel (Verbindungsstrich), damit Anfangs-, Mittel- und Endform sichtbar werden

// ---------- Daten: Alphabet ----------
// [Buchstabe, Name, Umschrift, Aussprache, verbindet nach links?]
const LETTERS = [
  ['ا', 'Alif', 'ā / –', 'Langes a. Trägt oft ein Hamza (ء).', false],
  ['ب', 'Ba', 'b', 'Wie das deutsche b.', true],
  ['ت', 'Ta', 't', 'Wie das deutsche t, aber ohne Hauch.', true],
  ['ث', 'Tha', 'th', 'Wie englisch „think“: Zungenspitze zwischen den Zähnen.', true],
  ['ج', 'Dschim', 'dsch (ǧ)', 'Wie in „Dschungel“.', true],
  ['ح', 'Ha', 'ḥ', 'Starkes, gehauchtes h aus der Mitte der Kehle.', true],
  ['خ', 'Cha', 'ch (ḫ)', 'Wie in „Bach“.', true],
  ['د', 'Dal', 'd', 'Wie das deutsche d.', false],
  ['ذ', 'Dhal', 'dh (ḏ)', 'Wie englisch „this“: Zungenspitze zwischen den Zähnen.', false],
  ['ر', 'Ra', 'r', 'Gerolltes Zungen-r.', false],
  ['ز', 'Zay', 'z', 'Weiches, summendes s wie in „Sonne“.', false],
  ['س', 'Sin', 's', 'Scharfes s wie in „Haus“.', true],
  ['ش', 'Schin', 'sch (š)', 'Wie in „Schule“.', true],
  ['ص', 'Sad', 'ṣ', 'Schweres, dunkles s. Der Mund wird hohl.', true],
  ['ض', 'Dad', 'ḍ', 'Schweres, dunkles d. Zungenrand an den Backenzähnen.', true],
  ['ط', 'Ta', 'ṭ', 'Schweres, dunkles t.', true],
  ['ظ', 'Dha', 'ẓ', 'Schweres, dunkles dh.', true],
  ['ع', 'Ain', 'ʿ', 'Gepresster Laut aus der Mitte der Kehle. Kein Laut im Deutschen.', true],
  ['غ', 'Ghain', 'gh (ġ)', 'Wie das Rachen-r in „Rabe“.', true],
  ['ف', 'Fa', 'f', 'Wie das deutsche f.', true],
  ['ق', 'Qaf', 'q', 'Ein k ganz hinten im Hals, beim Zäpfchen.', true],
  ['ك', 'Kaf', 'k', 'Wie das deutsche k.', true],
  ['ل', 'Lam', 'l', 'Wie das deutsche l.', true],
  ['م', 'Mim', 'm', 'Wie das deutsche m.', true],
  ['ن', 'Nun', 'n', 'Wie das deutsche n.', true],
  ['ه', 'Ha', 'h', 'Leichtes h wie in „Haus“. Auch am Wortende hörbar.', true],
  ['و', 'Waw', 'w / ū', 'Wie englisch „water“. Als langer Vokal: ū.', false],
  ['ي', 'Ya', 'y / ī', 'Wie j in „ja“. Als langer Vokal: ī.', true],
];

const forms = ([c, , , , joins]) => joins
  ? [c, c + T, T + c + T, T + c]
  : [c, c, T + c, T + c];

// ---------- Daten: Übung ----------
// Aus denselben Daten werden Aufgaben und Lösungen gebaut.
const EXERCISE = [
  { w: 'مِ[نْ] بَعْدِ', rule: 'Iqlab', why: 'نْ steht vor ب. Das n wird zu einem m mit Ghunna.' },
  { w: 'مَ[نْ] آمَنَ', rule: 'Izhar', why: 'نْ steht vor ء. ء ist ein Kehlbuchstabe, also n klar sprechen.' },
  { w: 'مِ[نْ] رَبِّهِمْ', rule: 'Idgham ohne Ghunna', why: 'نْ steht vor ر. Das n verschwindet ganz im r.' },
  { w: 'مَ[نْ] يَقُولُ', rule: 'Idgham mit Ghunna', why: 'نْ steht vor ي. ي gehört zu „ينمو“, also mit Nasenklang verschmelzen.' },
  { w: 'مِ[نْ] قَبْلِ', rule: 'Ikhfa', why: 'نْ steht vor ق. ق gehört zu den 15 Ikhfa-Buchstaben.' },
  { w: 'تَرْمِيهِ[مْ] بِحِجَارَةٍ', rule: 'Ikhfa shafawi', why: 'مْ steht vor ب. Das m wird mit leicht offenen Lippen und Ghunna gesprochen.' },
  { w: 'ثُ[مَّ]', rule: 'Ghunna', why: 'م hat ein Shadda. Nasenklang 2 Harakat lang.' },
  { w: 'السَّمَ[ا]ءِ', rule: 'Madd muttasil', why: 'Nach dem langen ā folgt ء im selben Wort. Dehnen: 4 oder 5 Harakat.' },
  { w: 'يَ[جْ]عَلُونَ', rule: 'Qalqala', why: 'جْ hat ein Sukun. ج gehört zu „قطب جد“, also kurzes Nachfedern.' },
  { w: 'ا[ل]شَّمْسُ', rule: 'Lam shamsiyya', why: 'ش ist ein Sonnenbuchstabe. Das l wird nicht gesprochen: asch-schams.' },
];

// ---------- Seiten ----------
const pages = [];

// Titelseite
pages.push(`
<section class="title">
  <div class="title-ar">${ar('اِقْرَأْ', '', 'xxl')}</div>
  <h1>Arabisch lesen</h1>
  <p class="subtitle">Von den Buchstaben bis zum Tajwid</p>
  <p class="lead">Eine Zusammenfassung zum Lernen und Nachschlagen:<br>
  Alphabet, Vokalzeichen, Wörter lesen und die wichtigsten Regeln für das schöne Lesen des Korans.</p>
  <div class="toc">
    <h2>Inhalt</h2>
    <ol>
      <li>Wie die arabische Schrift funktioniert</li>
      <li>Das Alphabet: 28 Buchstaben und ihre Formen</li>
      <li>Buchstaben-Familien und Sonderzeichen</li>
      <li>Kurze Vokale, Sukun, Shadda und Tanwin</li>
      <li>Lange Vokale und Dehnzeichen</li>
      <li>Wörter lesen: Artikel, Sonnen- und Mondbuchstaben</li>
      <li>Tajwid: Grundlagen und Artikulationsorte</li>
      <li>Schwere und leichte Buchstaben, Qalqala</li>
      <li>Nun mit Sukun und Tanwin: die 4 Regeln</li>
      <li>Mim mit Sukun, Ghunna und Verschmelzungen</li>
      <li>Madd: die Dehnungen</li>
      <li>Waqf: richtig anhalten</li>
      <li>Lernweg in 10 Stufen</li>
      <li>Kurzübersicht auf einer Seite</li>
      <li>Übung und Lösung</li>
    </ol>
  </div>
</section>`);

// 1 Schrift
pages.push(`
<section>
<h2><span class="num">1</span> Wie die arabische Schrift funktioniert</h2>
<div class="cols2">
  <div class="box">
    <h3>Von rechts nach links</h3>
    <p>Arabisch liest und schreibt man von rechts nach links. Ein Buch beginnt auf der Seite, die bei uns die letzte wäre.</p>
    <p class="ex">${ar('بِسْمِ اللَّهِ', '', 'xl')} <span class="arrow">← lies so</span></p>
  </div>
  <div class="box">
    <h3>28 Buchstaben, nur Konsonanten</h3>
    <p>Das Alphabet hat 28 Buchstaben. Fast alle sind Konsonanten. Nur ${ar('ا')}, ${ar('و')} und ${ar('ي')} können auch lange Vokale sein (ā, ū, ī).</p>
    <p>Die <b>kurzen Vokale</b> a, i, u sind kleine Zeichen über oder unter dem Buchstaben. Im Koran und in Kinderbüchern stehen sie immer. In Zeitungen fehlen sie meistens.</p>
  </div>
  <div class="box">
    <h3>Buchstaben werden verbunden</h3>
    <p>Arabisch wird immer zusammengeschrieben, wie eine Schreibschrift. Darum hat fast jeder Buchstabe <b>4 Formen</b>:</p>
    <ul>
      <li><b>allein</b> (isoliert)</li>
      <li><b>am Anfang</b> des Wortes</li>
      <li><b>in der Mitte</b></li>
      <li><b>am Ende</b></li>
    </ul>
    <p>Der Kern des Buchstabens bleibt gleich. Meist erkennst du ihn an seinen <b>Punkten</b>.</p>
  </div>
  <div class="box">
    <h3>Beispiel: der Buchstabe Ba</h3>
    <table class="forms">
      <tr><th>allein</th><th>Anfang</th><th>Mitte</th><th>Ende</th></tr>
      <tr><td>${ar('ب', '', 'xl')}</td><td>${ar('بـ', '', 'xl')}</td><td>${ar('ـبـ', '', 'xl')}</td><td>${ar('ـب', '', 'xl')}</td></tr>
    </table>
    <p>Im Wort ${ar('بَاب', '', 'lg')} (bāb, Tür) siehst du Ba am Anfang und am Ende.</p>
  </div>
</div>
<div class="tip"><b>Tipp:</b> Lerne zuerst die Form „allein“ und die Punkte. Die anderen Formen sind meist nur eine verkürzte Version davon.</div>
</section>`);

// 2 Alphabet
const alphaRows = (list) => list.map((l, i) => {
  const [c, name, tr, say] = l;
  const f = forms(l);
  return `<tr>
    <td class="n">${LETTERS.indexOf(l) + 1}</td>
    <td class="big">${ar(c, '', 'xl')}</td>
    <td><b>${name}</b></td>
    <td class="tr">${tr}</td>
    <td class="fm">${ar(f[1], '', 'lg')}</td>
    <td class="fm">${ar(f[2], '', 'lg')}</td>
    <td class="fm">${ar(f[3], '', 'lg')}</td>
    <td class="say">${say}</td>
  </tr>`;
}).join('');
const alphaHead = `<tr><th>Nr.</th><th>Buchstabe</th><th>Name</th><th>Umschrift</th><th>Anfang</th><th>Mitte</th><th>Ende</th><th>So sprichst du ihn</th></tr>`;

pages.push(`
<section>
<h2><span class="num">2</span> Das Alphabet (Teil 1)</h2>
<p>Die Reihenfolge ist die übliche Reihenfolge des Alphabets. Die Spalte „Umschrift“ zeigt, wie man den Laut mit lateinischen Buchstaben schreibt.</p>
<table class="alpha">${alphaHead}${alphaRows(LETTERS.slice(0, 14))}</table>
</section>`);

pages.push(`
<section>
<h2><span class="num">2</span> Das Alphabet (Teil 2)</h2>
<table class="alpha">${alphaHead}${alphaRows(LETTERS.slice(14))}</table>
<div class="box mt">
  <h3>Hamza ${ar('ء', '', 'lg')} – der 29. Laut</h3>
  <p>Hamza ist ein kurzer Stopp in der Kehle, wie zwischen „be“ und „achten“ in „be-achten“. Umschrift: ʾ. Hamza sitzt oft auf einem Träger:</p>
  <p class="ex">${ar('أ')} &nbsp; ${ar('إ')} &nbsp; ${ar('ؤ')} &nbsp; ${ar('ئ')} &nbsp; ${ar('ء')} &nbsp;—&nbsp; ${ar('سَأَلَ', '', 'lg')} saʾala (er fragte), ${ar('شَيْءٌ', '', 'lg')} schayʾun (etwas)</p>
</div>
</section>`);

// 3 Familien + Sonderzeichen
const families = [
  ['ب ت ث ن ي', 'Gleiche Grundform als Anfang. Nur die Punkte zeigen den Laut: 1 unten = b, 2 oben = t, 3 oben = th, 1 oben = n, 2 unten = y.'],
  ['ج ح خ', '1 Punkt unten = dsch, kein Punkt = ḥ, 1 Punkt oben = ch.'],
  ['د ذ', 'Ohne Punkt = d, mit Punkt = dh.'],
  ['ر ز', 'Ohne Punkt = r, mit Punkt = z.'],
  ['س ش', 'Ohne Punkte = s, mit 3 Punkten = sch.'],
  ['ص ض', 'Ohne Punkt = ṣ, mit Punkt = ḍ.'],
  ['ط ظ', 'Ohne Punkt = ṭ, mit Punkt = ẓ.'],
  ['ع غ', 'Ohne Punkt = ʿ, mit Punkt = gh.'],
  ['ف ق', 'ف hat 1 Punkt, ق hat 2 Punkte. Am Wortende ist ق runder und tiefer.'],
];
pages.push(`
<section>
<h2><span class="num">3</span> Buchstaben-Familien und Sonderzeichen</h2>
<h3>Familien: gleiche Form, andere Punkte</h3>
<table class="fam">${families.map(([l, t]) => `<tr><td class="big">${ar(l.split(' ').join('  '), '', 'xl')}</td><td>${auto(t)}</td></tr>`).join('')}</table>

<div class="cols2 mt">
  <div class="box">
    <h3>6 Buchstaben verbinden nie nach links</h3>
    <p class="ex">${ar('ا  د  ذ  ر  ز  و', '', 'xl')}</p>
    <p>Diese Buchstaben werden nur mit dem Buchstaben <b>davor</b> verbunden. Nach ihnen gibt es eine kleine Lücke, und der nächste Buchstabe beginnt neu.</p>
    <p class="ex">${ar('دَار', '', 'lg')} dār (Haus) &nbsp; ${ar('وَرْد', '', 'lg')} ward (Rosen)</p>
  </div>
  <div class="box">
    <h3>Besondere Zeichen</h3>
    <ul class="plain">
      <li>${ar('ة', '', 'lg')} <b>Ta marbuta</b>: ein t am Wortende, meist bei weiblichen Wörtern. Beim Anhalten spricht man h. ${ar('مَدْرَسَةٌ')} madrasatun → beim Anhalten: madrasah.</li>
      <li>${ar('ى', '', 'lg')} <b>Alif maqsura</b>: sieht aus wie ي ohne Punkte. Man liest ein langes ā. ${ar('عَلَى')} ʿalā (auf), ${ar('مُوسَى')} mūsā.</li>
      <li>${ar('لا', '', 'lg')} <b>Lam-Alif</b>: Lam und Alif verbinden sich zu einem eigenen Zeichen: lā. ${ar('لَا')} lā (nein).</li>
    </ul>
  </div>
</div>
</section>`);

// 4 Vokalzeichen
pages.push(`
<section>
<h2><span class="num">4</span> Kurze Vokale, Sukun, Shadda und Tanwin</h2>
<p>Diese kleinen Zeichen heissen <b>Harakat</b> (Bewegungen). Sie stehen über oder unter dem Buchstaben und sagen, welcher Vokal nach dem Konsonanten kommt.</p>
<table class="vow">
<tr><th>Zeichen</th><th>Name</th><th>Laut</th><th>Wo?</th><th>Beispiel</th></tr>
<tr><td>${ar('بَ', '', 'xl')}</td><td><b>Fatha</b></td><td>a</td><td>kleiner Strich über dem Buchstaben</td><td>${ar('كَتَبَ', '', 'lg')} kataba (er schrieb)</td></tr>
<tr><td>${ar('بِ', '', 'xl')}</td><td><b>Kasra</b></td><td>i</td><td>kleiner Strich unter dem Buchstaben</td><td>${ar('بِنْتٌ', '', 'lg')} bintun (Mädchen)</td></tr>
<tr><td>${ar('بُ', '', 'xl')}</td><td><b>Damma</b></td><td>u</td><td>kleines Waw über dem Buchstaben</td><td>${ar('كُتُبٌ', '', 'lg')} kutubun (Bücher)</td></tr>
<tr><td>${ar('بْ', '', 'xl')}</td><td><b>Sukun</b></td><td>kein Vokal</td><td>kleiner Kreis über dem Buchstaben</td><td>${ar('قُلْ', '', 'lg')} qul (sag!), ${ar('مِنْ', '', 'lg')} min (von)</td></tr>
<tr><td>${ar('بّ', '', 'xl')}</td><td><b>Shadda</b></td><td>doppelt</td><td>kleines w über dem Buchstaben. Der Buchstabe wird zweimal gesprochen: zuerst mit Sukun, dann mit Vokal.</td><td>${ar('رَبِّ', '', 'lg')} rab-bi (mein Herr), ${ar('إِنَّ', '', 'lg')} in-na</td></tr>
</table>

<h3 class="mt">Tanwin: das n am Wortende</h3>
<p>Tanwin ist ein <b>doppeltes Vokalzeichen</b> am Ende eines Wortes. Man spricht den Vokal und danach ein n. Das n wird nicht als Buchstabe geschrieben.</p>
<table class="vow">
<tr><th>Zeichen</th><th>Name</th><th>Laut</th><th>Beispiel</th></tr>
<tr><td>${ar('بًا', '', 'xl')}</td><td><b>Tanwin Fath</b></td><td>an</td><td>${ar('كِتَابًا', '', 'lg')} kitāban. Meist steht danach ein stummes Alif.</td></tr>
<tr><td>${ar('بٍ', '', 'xl')}</td><td><b>Tanwin Kasr</b></td><td>in</td><td>${ar('كِتَابٍ', '', 'lg')} kitābin</td></tr>
<tr><td>${ar('بٌ', '', 'xl')}</td><td><b>Tanwin Damm</b></td><td>un</td><td>${ar('كِتَابٌ', '', 'lg')} kitābun (ein Buch)</td></tr>
</table>
<div class="tip"><b>Lies laut:</b> ${ar('بَ بِ بُ بْ', '', 'lg')} = ba, bi, bu, b &nbsp;·&nbsp; ${ar('دَرَسَ', '', 'lg')} darasa &nbsp;·&nbsp; ${ar('جَلَسَ', '', 'lg')} dschalasa &nbsp;·&nbsp; ${ar('قَمَرٌ', '', 'lg')} qamarun</div>
</section>`);

// 5 Lange Vokale
pages.push(`
<section>
<h2><span class="num">5</span> Lange Vokale und Dehnzeichen</h2>
<p>Ein langer Vokal entsteht, wenn nach dem kurzen Vokal der passende Buchstabe kommt. Ein langer Vokal dauert <b>doppelt so lang</b> wie ein kurzer.</p>
<table class="vow">
<tr><th>Kurz</th><th>+ Buchstabe</th><th>Lang</th><th>Beispiel</th></tr>
<tr><td>Fatha (a)</td><td>${ar('ا', '', 'lg')} Alif</td><td><b>ā</b></td><td>${ar('قَالَ', '', 'lg')} qāla (er sagte)</td></tr>
<tr><td>Kasra (i)</td><td>${ar('ي', '', 'lg')} Ya mit Sukun oder ohne Zeichen</td><td><b>ī</b></td><td>${ar('قِيلَ', '', 'lg')} qīla (es wurde gesagt)</td></tr>
<tr><td>Damma (u)</td><td>${ar('و', '', 'lg')} Waw mit Sukun oder ohne Zeichen</td><td><b>ū</b></td><td>${ar('يَقُولُ', '', 'lg')} yaqūlu (er sagt)</td></tr>
</table>

<div class="cols2 mt">
  <div class="box">
    <h3>Kurz oder lang? Das ändert die Bedeutung!</h3>
    <p class="ex">${ar('كَتَبَ', '', 'lg')} kataba = er schrieb<br>${ar('كَاتَبَ', '', 'lg')} kātaba = er schrieb jemandem (Briefe)</p>
    <p class="ex">${ar('عَلِمَ', '', 'lg')} ʿalima = er wusste<br>${ar('عَالِمٌ', '', 'lg')} ʿālimun = ein Gelehrter</p>
  </div>
  <div class="box">
    <h3>Doppellaute: ay und aw</h3>
    <p>Steht ${ar('ي')} oder ${ar('و')} mit Sukun nach einer <b>Fatha</b>, entsteht ein Doppellaut:</p>
    <p class="ex">${ar('بَيْتٌ', '', 'lg')} baytun (Haus) &nbsp; ${ar('يَوْمٌ', '', 'lg')} yawmun (Tag)</p>
  </div>
  <div class="box">
    <h3>Das kleine Alif ${ar('ـٰ', '', 'lg')}</h3>
    <p>Ein kleines, senkrechtes Alif über dem Buchstaben bedeutet ebenfalls langes ā. Es steht oft im Koran.</p>
    <p class="ex">${ar('هَٰذَا', '', 'lg')} hādhā (dies) &nbsp; ${ar('الرَّحْمَٰنِ', '', 'lg')} ar-raḥmāni</p>
  </div>
  <div class="box">
    <h3>Madda ${ar('آ', '', 'lg')}</h3>
    <p>Die Welle auf dem Alif heisst <b>Madda</b>. Man liest Hamza + langes ā: ʾā.</p>
    <p class="ex">${ar('آمَنَ', '', 'lg')} ʾāmana (er glaubte) &nbsp; ${ar('الْقُرْآنُ', '', 'lg')} al-qurʾānu</p>
    <p>Im Koran steht die Welle auch über anderen Buchstaben. Dann heisst sie: <b>hier länger dehnen</b> (siehe Kapitel 11).</p>
  </div>
</div>
</section>`);

// 6 Wörter lesen
const SUN = 'ت ث د ذ ر ز س ش ص ض ط ظ ل ن';
const MOON = 'ا ب ج ح خ ع غ ف ق ك م ه و ي';
pages.push(`
<section>
<h2><span class="num">6</span> Wörter lesen: Artikel, Sonnen- und Mondbuchstaben</h2>
<div class="box">
  <h3>So liest du ein neues Wort</h3>
  <ol>
    <li>Beginne rechts.</li>
    <li>Lies Buchstabe + Vokalzeichen zusammen als eine Silbe: ${ar('كَ')} ka, ${ar('تَ')} ta, ${ar('بَ')} ba.</li>
    <li>Ein Buchstabe mit Sukun hängt an die Silbe davor: ${ar('مَسْ')} mas, ${ar('جِدٌ')} dschidun → ${ar('مَسْجِدٌ', '', 'lg')} masdschidun (Moschee).</li>
    <li>Lies zuerst langsam Silbe für Silbe, dann das ganze Wort flüssig.</li>
  </ol>
</div>
<h3 class="mt">Der Artikel ${ar('ال', '', 'lg')} (al = der, die, das)</h3>
<p>Der Artikel wird vorne an das Wort geschrieben. Ob man das l spricht, hängt vom ersten Buchstaben des Wortes ab.</p>
<div class="cols2">
  <div class="box moon">
    <h3>Mondbuchstaben (14): l sprechen</h3>
    <p class="ex">${ar(MOON, '', 'lg')}</p>
    <p>Das Lam hat ein Sukun und wird klar gesprochen.</p>
    <p class="ex">${ar('ا[لْ]قَمَرُ', 'izhar', 'lg')} al-qamaru (der Mond)<br>${ar('ا[لْ]كِتَابُ', 'izhar', 'lg')} al-kitābu (das Buch)<br>${ar('ا[لْ]بَيْتُ', 'izhar', 'lg')} al-baytu (das Haus)</p>
  </div>
  <div class="box sun">
    <h3>Sonnenbuchstaben (14): l nicht sprechen</h3>
    <p class="ex">${ar(SUN, '', 'lg')}</p>
    <p>Das Lam hat kein Zeichen und bleibt stumm. Der nächste Buchstabe hat ein Shadda und wird doppelt gesprochen.</p>
    <p class="ex">${ar('ا[ل]شَّمْسُ', 'silent', 'lg')} asch-schamsu (die Sonne)<br>${ar('ا[ل]نُّورُ', 'silent', 'lg')} an-nūru (das Licht)<br>${ar('ا[ل]رَّحِيمُ', 'silent', 'lg')} ar-raḥīmu (der Barmherzige)</p>
  </div>
</div>
<div class="box mt">
  <h3>Verbindungs-Alif ${ar('ٱ', '', 'lg')} (Hamzat al-Wasl)</h3>
  <p>Am Anfang von ${ar('ال')} und einigen anderen Wörtern steht ein Alif, das nur am Satzanfang gesprochen wird. Mitten im Satz wird es übersprungen, und man verbindet direkt mit dem Wort davor. Im Koran hat dieses Alif oft ein kleines Zeichen oben: ${ar('ٱ')}.</p>
  <p class="ex">${ar('بِسْمِ ٱللَّهِ', '', 'lg')} bismi llāhi (nicht: bismi allāhi)</p>
  <p>Das normale Hamza (Hamzat al-Qatʿ) ${ar('أ')} / ${ar('إ')} wird dagegen <b>immer</b> gesprochen.</p>
</div>
</section>`);

// 7 Tajwid Grundlagen + Makharij
pages.push(`
<section>
<h2><span class="num">7</span> Tajwid: Grundlagen und Artikulationsorte</h2>
<div class="cols2">
  <div class="box">
    <h3>Was ist Tajwid?</h3>
    <p><b>Tajwid</b> (${ar('تَجْوِيد')}) heisst „gut machen, verschönern“. Es sind die Regeln, mit denen man den Koran richtig und schön liest: jeder Buchstabe an seinem Ort, mit seinen Eigenschaften, mit der richtigen Länge.</p>
    <p>Die Regeln in diesem Heft gelten für die Lesart <b>Hafs ʿan ʿĀṣim</b>. Das ist die Lesart in den meisten gedruckten Koran-Ausgaben.</p>
  </div>
  <div class="box">
    <h3>Das Mass: 1 Haraka</h3>
    <p>Längen misst man in <b>Harakat</b>. 1 Haraka ist ungefähr so lang wie ein kurzer Vokal, oder wie das Einknicken eines Fingers in ruhigem Tempo.</p>
    <ul>
      <li>kurzer Vokal: 1 Haraka</li>
      <li>langer Vokal: 2 Harakat</li>
      <li>Ghunna (Nasenklang): 2 Harakat</li>
      <li>lange Dehnung (Madd): 4, 5 oder 6 Harakat</li>
    </ul>
  </div>
</div>
<h3 class="mt">Die 5 Bereiche der Aussprache (Makharij)</h3>
<p><b>Makhraj</b> heisst „Ausgang“: die Stelle im Mund oder Hals, an der ein Laut entsteht. Es gibt 5 grosse Bereiche mit insgesamt 17 Stellen.</p>
<table class="mak">
<tr><th>Bereich</th><th>Buchstaben</th><th>Was passiert</th></tr>
<tr><td><b>1 Mund- und Rachenraum</b> (al-Jawf)</td><td>${ar('ا و ي', '', 'lg')} als lange Vokale</td><td>Die Luft strömt frei, nichts wird berührt.</td></tr>
<tr><td><b>2 Kehle</b> (al-Halq)</td><td>tief: ${ar('ء ه', '', 'lg')}<br>Mitte: ${ar('ع ح', '', 'lg')}<br>oben: ${ar('غ خ', '', 'lg')}</td><td>Die 6 Kehlbuchstaben. Sie sind wichtig für die Regel Izhar.</td></tr>
<tr><td><b>3 Zunge</b> (al-Lisan)</td><td>${ar('ق ك ج ش ي ض ل ن ر ط د ت ص س ز ظ ذ ث', '', 'lg')}</td><td>Hinten (ق ك), Mitte (ج ش ي), Rand (ض ل), Spitze (ن ر ط د ت), Spitze an den Zähnen (ص س ز ظ ذ ث).</td></tr>
<tr><td><b>4 Lippen</b> (asch-Schafatan)</td><td>${ar('ف ب م و', '', 'lg')}</td><td>ف: obere Zähne auf die Unterlippe. ب م: beide Lippen schliessen. و: Lippen runden.</td></tr>
<tr><td><b>5 Nase</b> (al-Khayschum)</td><td>Ghunna bei ${ar('ن م', '', 'lg')}</td><td>Der Nasenklang. Halte die Nase zu: Dann hörst du, dass die Ghunna nicht mehr klingt.</td></tr>
</table>
</section>`);

// 8 Schwere/leichte, Ra, Lam, Qalqala
pages.push(`
<section>
<h2><span class="num">8</span> Schwere und leichte Buchstaben, Qalqala</h2>
<div class="cols2">
  <div class="box">
    <h3>Tafkhim: schwer und voll</h3>
    <p>7 Buchstaben sind <b>immer schwer</b>. Der hintere Teil der Zunge hebt sich, der Mund klingt hohl und dunkel. Merkwort:</p>
    <p class="ex center">${ar('خُصَّ ضَغْطٍ قِظْ', 'heavy', 'xl')}</p>
    <p class="ex center">${ar('خ ص ض غ ط ق ظ', '', 'lg')}</p>
    <p>Alle anderen Buchstaben sind <b>leicht</b> (Tarqiq). Aufgepasst: ${ar('س')} – ${ar('ص')}, ${ar('ت')} – ${ar('ط')}, ${ar('د')} – ${ar('ض')}, ${ar('ك')} – ${ar('ق')}, ${ar('ذ')} – ${ar('ظ')} sind Paare aus leicht und schwer.</p>
  </div>
  <div class="box">
    <h3>Ra ${ar('ر')}: mal schwer, mal leicht</h3>
    <ul>
      <li><b>Schwer</b> mit Fatha oder Damma: ${ar('رَبِّ')} rabbi, ${ar('رُسُلٌ')} rusulun.</li>
      <li><b>Leicht</b> mit Kasra: ${ar('رِجَالٌ')} ridschālun.</li>
      <li><b>Ra mit Sukun:</b> schaue auf den Vokal davor. Fatha/Damma → schwer: ${ar('مَرْيَمَ')}, ${ar('الْقُرْآنُ')}. Kasra → leicht: ${ar('فِرْعَوْنَ')}.</li>
      <li><b>Ausnahme:</b> Kommt nach ${ar('رْ')} ein schwerer Buchstabe, bleibt es schwer: ${ar('قِرْطَاسٍ')}, ${ar('مِرْصَادًا')}.</li>
    </ul>
  </div>
  <div class="box">
    <h3>Das Lam im Namen ${ar('اللَّه', '', 'lg')}</h3>
    <ul>
      <li><b>Schwer</b> nach Fatha oder Damma: ${ar('قَالَ اللَّهُ')} qāla llāhu, ${ar('عَبْدُ اللَّهِ')} ʿabdu llāhi.</li>
      <li><b>Leicht</b> nach Kasra: ${ar('بِسْمِ اللَّهِ')} bismi llāhi.</li>
    </ul>
    <p>Jedes andere Lam ist leicht.</p>
  </div>
  <div class="box">
    <h3>Qalqala: das Nachfedern</h3>
    <p>5 Buchstaben federn kurz nach, wenn sie ein <b>Sukun</b> haben. Es klingt wie ein kleines Echo, aber ohne Vokal. Merkwort:</p>
    <p class="ex center">${ar('قُطْبُ جَدٍّ', 'qalqala', 'xl')} &nbsp; ${ar('ق ط ب ج د', '', 'lg')}</p>
    <ul>
      <li><b>Klein</b> mitten im Wort: ${ar('يَ[جْ]عَلُونَ', 'qalqala')}, ${ar('قَ[دْ]', 'qalqala')}.</li>
      <li><b>Stark</b> beim Anhalten am Versende: ${ar('أَحَ[دْ]', 'qalqala')} (aḥad), ${ar('الْفَلَ[قْ]', 'qalqala')} (al-falaq).</li>
    </ul>
  </div>
</div>
</section>`);

// 9 Nun sakin & Tanwin
const NUN = [
  { name: 'Izhar', de: 'klar sprechen', cls: 'izhar', letters: 'ء ه ع ح غ خ', count: 6,
    how: 'Das n klar und ohne Nasenklang sprechen. Es sind die 6 Kehlbuchstaben.',
    ex: [['مَ[نْ] آمَنَ', 'man ʾāmana'], ['أَ[نْ]عَمْتَ', 'anʿamta'], ['عَذَا[بٌ] أَلِيمٌ', 'ʿadhābun alīm']] },
  { name: 'Idgham mit Ghunna', de: 'verschmelzen mit Nasenklang', cls: 'idghamg', letters: 'ي ن م و', count: 4,
    how: 'Das n verschmilzt mit dem nächsten Buchstaben. Nasenklang 2 Harakat. Merkwort: ينمو (yanmū).',
    ex: [['مَ[نْ] يَقُولُ', 'may-yaqūlu'], ['مِ[نْ] نُورٍ', 'min-nūrin'], ['مِ[نْ] وَالٍ', 'miw-wālin']] },
  { name: 'Idgham ohne Ghunna', de: 'ganz verschmelzen', cls: 'idgham', letters: 'ل ر', count: 2,
    how: 'Das n verschwindet ganz im l oder r. Kein Nasenklang.',
    ex: [['مِ[نْ] رَبِّهِمْ', 'mir-rabbihim'], ['هُ[دًى] لِلْمُتَّقِينَ', 'hudal-lil-muttaqīn']] },
  { name: 'Iqlab', de: 'umwandeln', cls: 'iqlab', letters: 'ب', count: 1,
    how: 'Das n wird zu einem m mit Nasenklang, 2 Harakat. Im Koran steht ein kleines ${m} über dem Nun.',
    ex: [['مِ[نْ] بَعْدِ', 'mim-baʿdi'], ['أَ[نْ]بِئْهُمْ', 'ambiʾhum'], ['سَمِي[عٌ] بَصِيرٌ', 'samīʿum-baṣīr']] },
  { name: 'Ikhfa', de: 'verbergen', cls: 'ikhfa', letters: 'ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك', count: 15,
    how: 'Das n wird nur halb gesprochen: Die Zunge berührt den Gaumen nicht ganz, der Laut geht durch die Nase. Nasenklang 2 Harakat.',
    ex: [['مِ[نْ] قَبْلِ', 'min qabli'], ['أَ[نْ]تُمْ', 'antum'], ['يُ[نْ]فِقُونَ', 'yunfiqūn']] },
];
pages.push(`
<section>
<h2><span class="num">9</span> Nun mit Sukun und Tanwin: die 4 Regeln</h2>
<p>Ein <b>Nun mit Sukun</b> (${ar('نْ', '', 'lg')}) und ein <b>Tanwin</b> (${ar('ـً ـٍ ـٌ', '', 'lg')}) klingen beide wie n. Darum gelten für beide dieselben Regeln. Wichtig ist immer der <b>nächste Buchstabe</b>.</p>
<table class="rules">
<tr><th>Regel</th><th>Nächster Buchstabe</th><th>So liest du</th><th>Beispiele</th></tr>
${NUN.map((r) => `<tr>
  <td><span class="tag ${r.cls}">${r.name}</span><br><small>${r.de}</small></td>
  <td>${ar(r.letters, '', 'lg')}<br><small>${r.count} Buchstabe${r.count > 1 ? 'n' : ''}</small></td>
  <td>${auto(r.how).replace('${m}', ar(T + 'ۢ' + T, '', 'lg q'))}</td>
  <td>${r.ex.map(([w, t]) => `${ar(w, r.cls, 'lg')}<br><small>${t}</small>`).join('<br>')}</td>
</tr>`).join('')}
</table>
<div class="tip"><b>Wichtig:</b> Idgham gibt es nur zwischen <b>zwei Wörtern</b>. In einem Wort wird das n klar gesprochen: ${ar('دُنْيَا')} dunyā, ${ar('بُنْيَانٌ')} bunyān, ${ar('صِنْوَانٌ')} ṣinwān, ${ar('قِنْوَانٌ')} qinwān.<br>
<b>Im Koran (Madina-Ausgabe)</b> siehst du die Regel am Schriftbild: Steht auf dem Nun <b>kein Sukun</b> und hat der nächste Buchstabe ein <b>Shadda</b>, dann wird verschmolzen (Idgham). Steht auf dem Nun kein Sukun und der nächste Buchstabe hat <b>kein</b> Shadda, dann gilt Ikhfa.</div>
</section>`);

// 10 Mim sakin, Ghunna, Idgham-Arten
pages.push(`
<section>
<h2><span class="num">10</span> Mim mit Sukun, Ghunna und Verschmelzungen</h2>
<h3>Mim mit Sukun ${ar('مْ', '', 'lg')}: 3 Regeln</h3>
<table class="rules">
<tr><th>Regel</th><th>Nächster Buchstabe</th><th>So liest du</th><th>Beispiel</th></tr>
<tr><td><span class="tag ikhfa">Ikhfa schafawi</span><br><small>mit den Lippen verbergen</small></td><td>${ar('ب', '', 'lg')}</td><td>Lippen nur leicht schliessen, Nasenklang 2 Harakat.</td><td>${ar('تَرْمِيهِ[مْ] بِحِجَارَةٍ', 'ikhfa', 'lg')}<br><small>tarmīhim biḥidschāratin</small></td></tr>
<tr><td><span class="tag idghamg">Idgham schafawi</span><br><small>mit den Lippen verschmelzen</small></td><td>${ar('م', '', 'lg')}</td><td>Die zwei m werden zu einem langen m mit Nasenklang, 2 Harakat.</td><td>${ar('لَهُ[مْ] مَا', 'idghamg', 'lg')}<br><small>lahum-mā</small></td></tr>
<tr><td><span class="tag izhar">Izhar schafawi</span><br><small>klar sprechen</small></td><td>alle anderen 26 Buchstaben</td><td>Das m klar und kurz sprechen. Besonders genau vor ${ar('و')} und ${ar('ف')}.</td><td>${ar('عَلَيْهِ[مْ] وَلَا', 'izhar', 'lg')}<br><small>ʿalayhim wa-lā</small></td></tr>
</table>

<div class="cols2 mt">
  <div class="box">
    <h3>Ghunna bei ${ar('نّ', '', 'lg')} und ${ar('مّ', '', 'lg')}</h3>
    <p>Haben Nun oder Mim ein <b>Shadda</b>, klingt immer ein Nasenklang von <b>2 Harakat</b>.</p>
    <p class="ex">${ar('إِ[نَّ]', 'ghunna', 'lg')} &nbsp; ${ar('ثُ[مَّ]', 'ghunna', 'lg')} &nbsp; ${ar('ال[نَّ]اسِ', 'ghunna', 'lg')}</p>
  </div>
  <div class="box">
    <h3>Lam beim Befehl ${ar('قُلْ', '', 'lg')}</h3>
    <p>Kommt nach einem ${ar('لْ')} ein ${ar('ر')}, verschmilzt das l ganz:</p>
    <p class="ex">${ar('قُ[لْ] رَبِّ', 'idgham', 'lg')} qur-rabbi</p>
  </div>
</div>

<h3 class="mt">Verschmelzen von zwei ähnlichen Buchstaben</h3>
<p>Hat ein Buchstabe ein <b>Sukun</b> und kommt danach ein gleicher oder sehr ähnlicher Buchstabe, verschmilzt der erste im zweiten. Man spricht nur den zweiten, dafür doppelt.</p>
<table class="rules">
<tr><th>Art</th><th>Was ist gleich?</th><th>Beispiel</th></tr>
<tr><td><b>Mithlayn</b> (gleiche Buchstaben)</td><td>derselbe Buchstabe zweimal</td><td>${ar('اضْرِ[بْ] بِعَصَاكَ', 'idgham', 'lg')} iḍrib-biʿaṣāka</td></tr>
<tr><td><b>Mutajanisayn</b> (gleicher Ort)</td><td>gleiche Stelle im Mund, andere Eigenschaft: ${ar('د')}→${ar('ت')}, ${ar('ت')}→${ar('ط')}, ${ar('ذ')}→${ar('ظ')}, ${ar('ث')}→${ar('ذ')}, ${ar('ب')}→${ar('م')}</td><td>${ar('قَ[دْ] تَبَيَّنَ', 'idgham', 'lg')} qat-tabayyana<br>${ar('إِ[ذْ] ظَلَمُوا', 'idgham', 'lg')} iẓ-ẓalamū</td></tr>
<tr><td><b>Mutaqaribayn</b> (naher Ort)</td><td>Stellen liegen nahe beieinander: ${ar('ل')}→${ar('ر')}, ${ar('ق')}→${ar('ك')}</td><td>${ar('قُ[لْ] رَبِّ', 'idgham', 'lg')} qur-rabbi<br>${ar('أَلَمْ نَخْلُ[قْ]كُمْ', 'idgham', 'lg')} nakhlukkum</td></tr>
</table>
</section>`);

// 11 Madd
const MADD = [
  ['Madd tabiʿi', 'natürliche Dehnung', 'Langer Vokal (ا و ي), danach kein Hamza und kein Sukun.', '2', 'قَ[ا]لَ · يَقُ[و]لُ · قِ[ي]لَ'],
  ['Madd muttasil', 'verbundene Dehnung', 'Nach dem langen Vokal folgt ء im <b>selben</b> Wort. Pflicht.', '4 oder 5', 'جَ[ا]ءَ · السَّمَ[ا]ءِ · سُ[و]ءَ'],
  ['Madd munfasil', 'getrennte Dehnung', 'Das Wort endet mit langem Vokal, das <b>nächste</b> Wort beginnt mit ء.', '4 oder 5', 'يَ[ا] أَيُّهَا · بِمَ[ا] أُنْزِلَ'],
  ['Madd ʿarid lis-sukun', 'Dehnung beim Anhalten', 'Langer Vokal vor dem letzten Buchstaben, und man hält dort an (Sukun durch Pause).', '2, 4 oder 6', 'الرَّحِ[ي]مْ · نَسْتَعِ[ي]نْ'],
  ['Madd lin', 'weiche Dehnung', 'و oder ي mit Sukun nach Fatha (aw, ay) vor dem letzten Buchstaben, beim Anhalten.', '2, 4 oder 6', 'قُرَ[يْ]شْ · خَ[وْ]فْ'],
  ['Madd lazim', 'notwendige Dehnung', 'Nach dem langen Vokal folgt ein Sukun oder Shadda, das immer da ist (auch ohne Pause).', '6', 'الضَّ[ا]لِّينَ · الْحَ[ا]قَّةُ'],
  ['Madd lazim harfi', 'bei Einzel-Buchstaben', 'Buchstaben am Anfang mancher Suren mit Welle. Man liest den Namen des Buchstabens: alif lāāām mīīīm.', '6', '[الٓمٓ]'],
  ['Madd badal', 'Ersatz-Dehnung', 'Hamza steht <b>vor</b> dem langen Vokal.', '2', 'آمَنُوا · إِيمَانًا'],
  ['Madd ʿiwad', 'Ersatz beim Anhalten', 'Man hält bei Tanwin Fath an: aus -an wird -ā.', '2', 'عَلِيمًا → عَلِيمَا'],
  ['Madd sila', 'Verbindungs-Dehnung', 'Das Ha des Fürworts (hu/hi) zwischen zwei Vokalen wird lang. Vor ء: 4 oder 5.', '2, vor Hamza 4–5', 'إِنَّ[هُۥ] كَانَ · مَالَ[هُۥٓ] أَخْلَدَهُۥ'],
];
pages.push(`
<section>
<h2><span class="num">11</span> Madd: die Dehnungen</h2>
<p><b>Madd</b> heisst „dehnen, länger machen“. Jeder lange Vokal ist mindestens 2 Harakat lang. Manchmal muss man länger dehnen. Im Koran zeigt eine <b>Welle</b> ${ar('ـٓ', '', 'lg')} über dem Buchstaben: Hier länger als 2 Harakat dehnen.</p>
<table class="madd">
<tr><th>Name</th><th>Wann?</th><th>Länge<br><small>(Harakat)</small></th><th>Beispiele</th></tr>
${MADD.map(([n, de, when, len, ex]) => `<tr><td><b>${n}</b><br><small>${de}</small></td><td>${auto(when)}</td><td class="len">${len}</td><td>${ar(ex, 'madd', 'lg')}</td></tr>`).join('')}
</table>
<div class="tip"><b>Merke:</b> Beim selben Lesen bleibt man bei <b>einer</b> Länge. Wer Madd muttasil mit 4 liest, liest es überall mit 4. Madd munfasil darf nicht länger sein als Madd muttasil.</div>
</section>`);

// 12 Waqf
const WAQF = [
  ['ۘ', 'Waqf lazim', 'Hier musst du anhalten. Sonst ändert sich der Sinn.'],
  ['ۙ', 'La', 'Hier nicht anhalten. Lies weiter.'],
  ['ۚ', 'Dschaʾiz', 'Anhalten und Weiterlesen sind beide erlaubt.'],
  ['ۖ', 'Wasl awla', 'Beides erlaubt, Weiterlesen ist besser.'],
  ['ۗ', 'Waqf awla', 'Beides erlaubt, Anhalten ist besser.'],
  ['ۛ  ۛ', 'Muʿanaqa', 'Zwei Gruppen von 3 Punkten: Halte bei einer an, aber nicht bei beiden.'],
];
pages.push(`
<section>
<h2><span class="num">12</span> Waqf: richtig anhalten</h2>
<p><b>Waqf</b> heisst „anhalten“: Man macht eine Pause und atmet. Danach liest man weiter. Beim Anhalten ändert sich das Ende des Wortes.</p>
<table class="rules">
<tr><th>Wortende</th><th>Beim Anhalten</th><th>Beispiel</th></tr>
<tr><td>Vokal (a, i, u) oder Tanwin Kasr/Damm</td><td>Der letzte Buchstabe bekommt ein Sukun.</td><td>${ar('الْعَالَمِينَ', '', 'lg')} → al-ʿālamīn<br>${ar('عَظِيمٌ', '', 'lg')} → ʿaẓīm</td></tr>
<tr><td>Tanwin Fath ${ar('ـًا')}</td><td>Man liest ein langes ā (2 Harakat).</td><td>${ar('عَلِيمًا', '', 'lg')} → ʿalīmā</td></tr>
<tr><td>Ta marbuta ${ar('ة')}</td><td>Man spricht ein h mit Sukun.</td><td>${ar('رَحْمَةٌ', '', 'lg')} → raḥmah</td></tr>
<tr><td>Langer Vokal</td><td>Bleibt lang.</td><td>${ar('فِيهِ', '', 'lg')} → fīh<br>${ar('هُدًى', '', 'lg')} → hudā</td></tr>
</table>
<h3 class="mt">Die Pausenzeichen im Koran</h3>
<p>Diese kleinen Zeichen stehen über dem Text am Ende eines Satzteils.</p>
<table class="waqf">
<tr><th>Zeichen</th><th>Name</th><th>Bedeutung</th></tr>
${WAQF.map(([z, n, b]) => `<tr><td class="big">${ar(z.split('  ').map((m) => T + m + T).join('   '), '', 'xxl q')}</td><td><b>${n}</b></td><td>${b}</td></tr>`).join('')}
<tr><td class="big">${ar('۝١', '', 'xl q')}</td><td><b>Versende</b></td><td>Kreis mit Zahl: Ende eines Verses (Aya). Hier hält man meistens an.</td></tr>
</table>
</section>`);

// 13 Lernweg
const STEPS = [
  ['Buchstaben allein', 'Lerne die 28 Buchstaben mit Namen und Laut. Täglich 4 neue Buchstaben, die alten wiederholen.', '1–2 Wochen'],
  ['Formen und Verbindungen', 'Erkenne Anfangs-, Mittel- und Endform. Lies kurze Buchstabenketten ohne Vokale: ${a}.', '1 Woche'],
  ['Kurze Vokale', 'Lies jeden Buchstaben mit Fatha, Kasra und Damma: ba bi bu, ta ti tu …', '1 Woche'],
  ['Sukun und Shadda', 'Lies Silben wie bab, min, rabbi. Achte auf die Doppelung bei Shadda.', '1 Woche'],
  ['Tanwin und lange Vokale', 'Unterscheide kurz und lang. Lies Wörter mit ā, ī, ū und mit -an, -in, -un.', '1 Woche'],
  ['Ganze Wörter und Artikel', 'Lies Wörter mit ال. Sortiere Sonnen- und Mondbuchstaben.', '1–2 Wochen'],
  ['Kurze Suren lesen', 'Lies Al-Fatiha und die letzten kurzen Suren (Al-Ikhlas, Al-Falaq, An-Nas) langsam mit Vokalen.', '2 Wochen'],
  ['Aussprache (Makharij)', 'Übe die Kehlbuchstaben und die schweren Buchstaben vor dem Spiegel.', 'laufend'],
  ['Tajwid-Regeln', 'Nun und Mim mit Sukun, Ghunna, Qalqala, Madd. Pro Woche eine Regel und in bekannten Suren suchen.', '4–6 Wochen'],
  ['Mit Lehrperson üben', 'Lies einer Lehrperson vor, die korrigiert. Höre gute Rezitatoren und lies langsam mit.', 'laufend'],
];
pages.push(`
<section>
<h2><span class="num">13</span> Lernweg in 10 Stufen</h2>
<p>Die Zeiten sind ein Vorschlag bei etwa 15–20 Minuten Übung pro Tag. Gehe erst weiter, wenn die Stufe sicher sitzt.</p>
<table class="steps">
<tr><th>Stufe</th><th>Inhalt</th><th>Übung</th><th>Dauer</th></tr>
${STEPS.map(([t, d, z], i) => `<tr><td class="n">${i + 1}</td><td><b>${t}</b></td><td>${d.replace('${a}', ar('بتن  سلم  كتب', '', 'lg'))}</td><td>${z}</td></tr>`).join('')}
</table>
<div class="cols2 mt">
  <div class="box">
    <h3>Gute Gewohnheiten</h3>
    <ul>
      <li>Jeden Tag kurz üben ist besser als einmal pro Woche lang.</li>
      <li>Immer <b>laut</b> lesen, nicht nur mit den Augen.</li>
      <li>Langsam und richtig vor schnell.</li>
      <li>Neue Regeln sofort in einem bekannten Text suchen.</li>
    </ul>
  </div>
  <div class="box">
    <h3>Typische Fehler</h3>
    <ul>
      <li>Kurz und lang verwechseln (kataba / kātaba).</li>
      <li>ح wie ه sprechen oder ع weglassen.</li>
      <li>Schwere Buchstaben zu leicht lesen (ص wie س).</li>
      <li>Ghunna vergessen oder zu kurz halten.</li>
      <li>Qalqala mit einem Vokal sprechen („qada“ statt „qad“).</li>
    </ul>
  </div>
</div>
</section>`);

// 14 Kurzübersicht
pages.push(`
<section class="cheat">
<h2><span class="num">14</span> Kurzübersicht auf einer Seite</h2>
<div class="cols3">
  <div class="box"><h3>Vokalzeichen</h3>
    <table class="mini">
      <tr><td>${ar('بَ')} a</td><td>${ar('بِ')} i</td><td>${ar('بُ')} u</td></tr>
      <tr><td>${ar('بًا')} an</td><td>${ar('بٍ')} in</td><td>${ar('بٌ')} un</td></tr>
      <tr><td>${ar('بَا')} ā</td><td>${ar('بِي')} ī</td><td>${ar('بُو')} ū</td></tr>
    </table><p>${ar('بْ')} kein Vokal · ${ar('بّ')} doppelt</p></div>
  <div class="box"><h3>Nicht nach links verbinden</h3><p class="center">${ar('ا د ذ ر ز و', '', 'xl')}</p></div>
  <div class="box"><h3>Artikel ال</h3>
    <p><b>Mond</b> (l sprechen):<br>${ar(MOON, '', '')}</p>
    <p><b>Sonne</b> (l stumm, Shadda):<br>${ar(SUN, '', '')}</p></div>
  <div class="box"><h3>Nun mit Sukun und Tanwin</h3>
    <p><span class="tag izhar">Izhar</span> ${ar('ء ه ع ح غ خ')}<br>
    <span class="tag idghamg">Idgham + Ghunna</span> ${ar('ي ن م و')}<br>
    <span class="tag idgham">Idgham ohne Ghunna</span> ${ar('ل ر')}<br>
    <span class="tag iqlab">Iqlab</span> ${ar('ب')}<br>
    <span class="tag ikhfa">Ikhfa</span> die 15 übrigen Buchstaben</p></div>
  <div class="box"><h3>Mim mit Sukun</h3>
    <p><span class="tag ikhfa">Ikhfa schafawi</span> vor ${ar('ب')}<br>
    <span class="tag idghamg">Idgham schafawi</span> vor ${ar('م')}<br>
    <span class="tag izhar">Izhar schafawi</span> vor allen anderen</p>
    <p><span class="tag ghunna">Ghunna</span> ${ar('نّ مّ')} = 2 Harakat</p></div>
  <div class="box"><h3>Schwer und Qalqala</h3>
    <p>Immer schwer: ${ar('خُصَّ ضَغْطٍ قِظْ', 'heavy')}</p>
    <p>Qalqala bei Sukun: ${ar('قُطْبُ جَدٍّ', 'qalqala')}</p>
    <p>ر: schwer bei a/u, leicht bei i.<br>اللَّه: schwer nach a/u, leicht nach i.</p></div>
  <div class="box wide"><h3>Madd (Länge in Harakat)</h3>
    <table class="mini">
      <tr><td>natürlich</td><td><b>2</b></td><td>muttasil (ء im Wort)</td><td><b>4–5</b></td><td>munfasil (ء im nächsten Wort)</td><td><b>4–5</b></td></tr>
      <tr><td>beim Anhalten (ʿarid, lin)</td><td><b>2/4/6</b></td><td>lazim (Sukun/Shadda fest)</td><td><b>6</b></td><td>badal, ʿiwad, sila</td><td><b>2</b></td></tr>
    </table></div>
  <div class="box wide"><h3>Anhalten (Waqf)</h3>
    <p>Letzter Vokal → Sukun · ${ar('ـًا')} → ā · ${ar('ة')} → h &nbsp;|&nbsp; ${ar(T + 'ۘ' + T, '', 'lg q')} anhalten · ${ar(T + 'ۙ' + T, '', 'lg q')} nicht anhalten · ${ar(T + 'ۚ' + T, '', 'lg q')} beides · ${ar(T + 'ۖ' + T, '', 'lg q')} besser weiter · ${ar(T + 'ۗ' + T, '', 'lg q')} besser anhalten</p></div>
</div>
</section>`);

// 15 Übung + Lösung
const exRows = (solution) => EXERCISE.map((e, i) => `<tr>
  <td class="n">${String.fromCharCode(97 + i)})</td>
  <td class="big">${ar(e.w, solution ? 'sol' : 'task', 'xl')}</td>
  <td>${solution ? `<span class="soltxt">${e.rule}</span><br><small class="soltxt">${auto(e.why)}</small>` : '<div class="line"></div>'}</td>
</tr>`).join('');
const rulesList = [...new Set(EXERCISE.map((e) => e.rule))];
pages.push(`
<section>
<h2><span class="num">15</span> Übung: Erkenne die Tajwid-Regel</h2>
<p class="task"><b>Aufgabe:</b> Schau das <u>unterstrichene</u> Stück in jedem Wort an. Schreibe den Namen der Tajwid-Regel auf die Linie.</p>
<p class="task">Verwende diese Namen. Jeder Name kommt genau einmal vor:</p>
<p class="names">${rulesList.join(' · ')}</p>
<table class="exercise">${exRows(false)}</table>
</section>`);
pages.push(`
<section>
<h2><span class="num">15</span> Lösung: Erkenne die Tajwid-Regel</h2>
<p class="task">Die Lösung ist <span class="soltxt">grün</span> eingetragen. Darunter steht, warum die Regel gilt.</p>
<table class="exercise">${exRows(true)}</table>
</section>`);

// ---------- HTML ----------
const FS = 'node_modules/@fontsource';
const html = `<!doctype html>
<html lang="de-CH"><head><meta charset="utf-8">
<title>Arabisch lesen – von den Buchstaben bis zum Tajwid</title>
<link rel="stylesheet" href="../${FS}/noto-sans/400.css">
<link rel="stylesheet" href="../${FS}/noto-sans/700.css">
<link rel="stylesheet" href="../${FS}/amiri-quran/400.css">
<link rel="stylesheet" href="../${FS}/noto-naskh-arabic/400.css">
<style>
@page { size: A4; margin: 14mm 14mm 16mm 14mm; }
:root { --ink:#1f2937; --muted:#6b7280; --accent:#0f766e; --soft:#f0fdfa; --line:#d1d5db; }
* { box-sizing: border-box; }
body { font-family: 'Noto Sans', sans-serif; font-size: 10pt; line-height: 1.45; color: var(--ink); margin: 0; }
section { page-break-after: always; }
section:last-child { page-break-after: auto; }
h1 { font-size: 38pt; margin: 6mm 0 0; color: var(--accent); }
h2 { font-size: 17pt; color: var(--accent); border-bottom: 2px solid var(--accent); padding-bottom: 2mm; margin: 0 0 4mm; }
h3 { font-size: 11.5pt; margin: 0 0 2mm; }
.num { display:inline-block; background: var(--accent); color:#fff; border-radius: 50%; width: 9mm; height: 9mm; line-height: 9mm; text-align:center; font-size: 12pt; margin-right: 2mm; }
.ar { font-family: 'Noto Naskh Arabic', 'Amiri Quran', serif; font-size: 13.5pt; line-height: 1.5; unicode-bidi: isolate; white-space: nowrap; }
.ar.lg { font-size: 16pt; } .ar.xl { font-size: 22pt; } .ar.xxl { font-size: 30pt; }
p .ar, li .ar, td .ar { line-height: 1.35; }
.ar.q { font-family: 'Amiri Quran', serif; }
.ar.wrap { white-space: normal; }
.title { text-align: center; padding-top: 18mm; }
.title-ar .ar { font-size: 64pt; color: var(--accent); }
.subtitle { font-size: 17pt; color: var(--muted); margin: 2mm 0 6mm; }
.lead { font-size: 11pt; }
.toc { text-align: left; margin: 10mm auto 0; width: 125mm; background: var(--soft); border-radius: 4mm; padding: 5mm 8mm; }
.toc h2 { border: 0; font-size: 13pt; margin: 0 0 2mm; padding: 0; }
.toc ol { margin: 0; padding-left: 6mm; } .toc li { margin: 0.6mm 0; }
.cols2 { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; }
.cols3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 3mm; }
.cols3 .wide { grid-column: span 3; }
.box { border: 1px solid var(--line); border-radius: 3mm; padding: 3.5mm 4mm; break-inside: avoid; }
.box p { margin: 1.5mm 0; } .box ul, .box ol { margin: 1mm 0; padding-left: 5mm; }
.box.sun { background: #fffbeb; } .box.moon { background: #eff6ff; }
.mt { margin-top: 4mm; }
.tip { margin-top: 4mm; background: var(--soft); border-left: 4px solid var(--accent); padding: 3mm 4mm; border-radius: 2mm; break-inside: avoid; }
.ex { margin: 2mm 0; } .center { text-align: center; }
.arrow { color: var(--muted); font-size: 9pt; }
ul.plain { list-style: none; padding-left: 0; } ul.plain li { margin-bottom: 2mm; }
table { border-collapse: collapse; width: 100%; break-inside: auto; }
tr { break-inside: avoid; }
th { background: var(--accent); color: #fff; font-weight: 700; text-align: left; padding: 1.5mm 2mm; font-size: 9pt; }
td { border-bottom: 1px solid var(--line); padding: 1mm 2mm; vertical-align: middle; }
table.forms td, table.forms th { text-align: center; }
table.alpha td.big, table.alpha td.fm { text-align: center; }
table.alpha td.n, table.steps td.n, table.exercise td.n { color: var(--muted); width: 8mm; text-align: center; }
table.alpha td.tr { font-weight: 700; white-space: nowrap; }
table.alpha td.say { font-size: 9pt; }
table.alpha td { padding: 0.2mm 2mm; }
table.alpha .ar.xl { line-height: 1.3; } table.alpha .ar.lg { line-height: 1.2; }
table.fam td.big { width: 60mm; text-align: center; }
table.madd td.len { font-weight: 700; text-align: center; white-space: nowrap; }
table.rules td, table.madd td { font-size: 9.3pt; }
table.waqf td.big { width: 32mm; text-align: center; padding-top: 4mm; }
.mak td:first-child { width: 42mm; }
.tag { display: inline-block; padding: 0.3mm 2mm; border-radius: 2mm; color: #fff; font-weight: 700; font-size: 8.8pt; }
.tag { color:#fff !important; }
.tag.izhar { background:#c2410c; } .tag.idghamg { background:#7c3aed; } .tag.idgham { background:#6b7280; }
.tag.iqlab { background:#1d4ed8; } .tag.ikhfa { background:#15803d; } .tag.ghunna { background:#15803d; }
span.izhar { color:#c2410c; } span.idghamg { color:#7c3aed; } span.idgham { color:#6b7280; }
span.iqlab { color:#1d4ed8; } span.ikhfa { color:#15803d; } span.ghunna { color:#15803d; }
span.qalqala { color:#2563eb; } span.madd { color:#dc2626; } span.heavy { color:#9a3412; }
span.silent { color:#9ca3af; }
.ar span.task { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 8px; }
.ar span.sol { color:#15803d; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 8px; }
.soltxt { color:#15803d; font-weight: 700; }
small.soltxt { font-weight: 400; }
table.exercise td { padding: 1.6mm 2mm; height: 18mm; }
table.exercise td.big { width: 70mm; text-align: center; }
.line { border-bottom: 1.5px solid var(--ink); height: 9mm; }
.names { background: var(--soft); padding: 2.5mm 4mm; border-radius: 2mm; font-weight: 700; }
.task { margin: 1mm 0 2mm; }
.cheat { font-size: 9pt; } .cheat .box { padding: 2.5mm 3mm; } .cheat .ar { font-size: 14pt; line-height: 1.75; }
table.mini td { border: 0; padding: 0.5mm 2mm; font-size: 9pt; }
small { color: var(--muted); }
th small { color: #ccfbf1; }
</style></head>
<body>${pages.join('\n')}</body></html>`;

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const htmlPath = path.join(OUT_DIR, 'index.html');
  fs.writeFileSync(htmlPath, html);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + htmlPath, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: PDF, format: 'A4', printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: '<div style="width:100%;font-size:8pt;color:#6b7280;text-align:center;font-family:sans-serif">Arabisch lesen – von den Buchstaben bis zum Tajwid · Seite <span class="pageNumber"></span> von <span class="totalPages"></span></div>',
  });
  await browser.close();
  console.log('PDF erstellt:', PDF);
})();

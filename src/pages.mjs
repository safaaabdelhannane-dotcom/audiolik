/**
 * AudioLik — contenu des pages secondaires.
 *
 * Une page = une intention de recherche. Le site n'avait qu'une seule porte
 * d'entrée (la page d'accueil) ; ces pages en ouvrent dix de plus, chacune
 * répondant à une question que les gens tapent réellement dans Google.
 *
 * Chaque page existe dans les trois langues. Le slug est commun : la langue
 * est portée par le dossier (/slug/, /ar/slug/, /en/slug/), comme pour
 * l'accueil, et les hreflang relient les trois entre elles.
 *
 * RÈGLES D'ÉCRITURE — les mêmes que pour l'accueil :
 *   · prix : uniquement les tarifs INDICATIFS PAR APPAREIL validés par le centre
 *     (09/2026) — Essentiel dès 5 000 DH, Confort 7 000 à 12 000 DH, Premium dès
 *     14 000 DH. Source de référence : la carte tarifaire de
 *     /appareils-auditifs-casablanca/ ; l'accueil et la page centre la reprennent.
 *     Jamais de montant de remboursement ;
 *   · aucune promesse non confirmée. Le seul engagement confirmé par le centre
 *     était le BILAN AUDITIF GRATUIT (business.claims.freeHearingTest, 09/2026) ;
 *     depuis le 12/10/2026, il n'est plus mis en avant (consigne du centre :
 *     les ORL n'apprécient pas). Accueil AVEC OU SANS rendez-vous.
 *     Restent à false, donc interdits d'écriture : essai à domicile, suivi
 *     illimité, cabine insonorisée, appareillage enfants ;
 *   · le vocabulaire est celui déjà validé dans src/content/<lang>.mjs.
 *
 * Balisage accepté dans les textes : *gras* et [libellé](url).
 */

import batchA from './pages-batch-a.mjs';
import batchB from './pages-batch-b.mjs';
import batchC from './pages-batch-c.mjs';
import batchD from './pages-batch-d.mjs';
import batchE from './pages-batch-e.mjs';
import batchF from './pages-batch-f.mjs';
import batchG from './pages-batch-g.mjs';
import batchH from './pages-batch-h.mjs';
import batchI from './pages-batch-i.mjs';

const core = [
  /* ======================================================================
     1 · Centre de correction auditive à Casablanca
     La requête que visent frontalement les concurrents. Page pivot.
     ====================================================================== */
  {
    slug: 'centre-de-correction-auditive-casablanca',
    fr: {
      kicker: 'Le centre',
      title: 'Centre auditif à Casablanca · Correction auditive · AudioLik',
      description:
        "Centre auditif à Casablanca, Les Princesses (Maârif) : bilan auditif, appareils Signia et Phonak, réglages et suivi illimité. Avec ou sans rendez-vous.",
      h1: 'Centre auditif et de correction auditive à Casablanca',
      lede:
        "AudioLik est un centre de correction auditive installé aux Princesses, à Maârif. On y mesure ce que vous n'entendez plus, on vous l'explique, et si un appareil peut aider, on l'adapte avec vous, réglage après réglage.",
      sections: [
        {
          h2: 'Ce qu’est un centre de correction auditive',
          p: [
            "C'est le lieu où l'on mesure votre audition, où l'on vous explique les résultats, et où l'on adapte un appareil si c'est utile. Ce n'est pas un magasin : la partie visible, l'appareil, ne représente qu'une petite part du travail. L'essentiel se joue avant, pendant le bilan, et après, pendant les mois de réglage.",
            "Un appareillage se raisonne sur cinq ans, pas sur une facture. Ce qui coûte cher, ce n'est pas le boîtier : c'est le temps passé à l'adapter à votre audition, puis à le régler jusqu'à ce qu'il devienne inutile d'y penser.",
          ],
        },
        {
          h2: 'Ce que vous trouverez chez AudioLik',
          p: [
            "Un centre à taille humaine, et le même interlocuteur du premier bilan au dernier réglage. Une adaptation réussie repose sur une relation suivie : la personne qui vous a mesuré est celle qui vous connaît.",
          ],
          list: [
            'Otoscopie, audiométrie tonale puis vocale — ce que vous entendez, et surtout ce que vous comprenez',
            "Une sélection argumentée de deux ou trois appareils, pas un catalogue",
            "L'adaptation initiale et la prise d'empreinte si nécessaire",
            'Les contrôles de suivi et le nettoyage en centre',
            'Un devis et une facture conformes pour votre dossier de remboursement',
          ],
        },
        {
          h2: 'Les cinq étapes, du bilan au réglage fin',
          p: [
            "*Le bilan* — on mesure ce que vous entendez et ce que vous comprenez. Les deux ne vont pas toujours ensemble. Comptez environ 45 minutes.",
            "*Le choix* — on compare deux ou trois appareils adaptés à votre audiogramme, à votre quotidien et à votre budget.",
            "*L'essai* — vous testez là où ça compte vraiment : à table, au téléphone, au marché, à la mosquée.",
            "*L'adaptation* — le cerveau doit réapprendre à traiter des sons qu'il n'entendait plus. Cela prend plusieurs semaines.",
            "*Le suivi* — contrôle de l'audition, nettoyage, changement des filtres, dépannage. Un appareil bien suivi dure plusieurs années de plus.",
          ],
        },
        {
          h2: 'Venir au centre',
          p: [
            "106B rue Al Jounaid, quartier Les Princesses, à Maârif, Casablanca. Avec ou sans rendez-vous, du lundi au vendredi et le samedi matin. Nous recevons en arabe, en français et en anglais, et les proches sont les bienvenus — c'est même conseillé, à deux on retient mieux les explications.",
          ],
        },
      ],
      faq: [
        {
          q: 'Faut-il prendre rendez-vous ?',
          a: "Oui, pour vous consacrer le temps nécessaire. Un appel ou un message WhatsApp suffit, on vous propose un créneau dans la semaine.",
        },
        {
          q: 'Combien coûte un appareillage ?',
          a: "À titre indicatif et par appareil : gamme Essentiel à partir de 5 000 DH, Confort de 7 000 à 12 000 DH, Premium à partir de 14 000 DH. Le prix définitif dépend de votre audition et du modèle choisi ; il figure sur le devis détaillé remis après le bilan, et rien n'est signé le jour même.",
        },
        {
          q: 'Y a-t-il une prise en charge ?',
          a: "Selon votre organisme (CNSS, CNOPS, AMO ou mutuelle d'entreprise), une partie de l'appareillage peut être remboursée. Nous préparons les pièces nécessaires à votre dossier.",
        },
      ],
      related: [
        { slug: 'bilan-auditif-casablanca', label: 'Le bilan auditif' },
        { slug: 'audioprothesiste-casablanca', label: 'Votre audioprothésiste' },
        { slug: 'appareils-auditifs-casablanca', label: 'Les appareils auditifs' },
        { slug: 'perte-auditive', label: 'Comprendre la perte auditive' },
      ],
    },
    ar: {
      kicker: 'المركز',
      title: 'مركز تصحيح السمع بالدار البيضاء · أوديوليك',
      description:
        'مركز تصحيح السمع بالدار البيضاء، حي الأميرات (المعاريف). فحص السمع، أجهزة سمعية دقيقة، الضبط والمتابعة. بموعد أو بدون موعد، بالعربية والفرنسية والإنجليزية.',
      h1: 'مركز تصحيح السمع بالدار البيضاء',
      lede:
        'أوديوليك مركز لتصحيح السمع بحي الأميرات، بالمعاريف. نقيس بدقّة ما لم تعد تسمعه، ونشرحه لك، وإذا كان الجهاز مفيدًا نلائمه معك، ضبطًا بعد ضبط.',
      sections: [
        {
          h2: 'ما هو مركز تصحيح السمع',
          p: [
            'هو المكان الذي يُقاس فيه سمعك، وتُشرح لك فيه النتائج، ويُلاءم فيه الجهاز إذا كان مفيدًا. ليس متجرًا: الجزء الظاهر، أي الجهاز، ليس إلا جزءًا صغيرًا من العمل. الأساس يجري قبل ذلك، أثناء الفحص، وبعده، خلال أشهر الضبط.',
            'التجهيز السمعي قرار يُحسَب على خمس سنوات، لا على فاتورة واحدة. وما يكلّف ليس العلبة، بل الوقت المبذول في ملاءمتها مع سمعك، ثم ضبطها إلى أن تنسى وجودها.',
          ],
        },
        {
          h2: 'ما تجده في أوديوليك',
          p: [
            'مركز على مقاس الإنسان، ونفس المُحاور من الفحص الأول إلى آخر ضبط. نجاح التجهيز السمعي يقوم على علاقة متواصلة: من قاس سمعك هو من يعرفك.',
          ],
          list: [
            'فحص الأذن، ثم قياس السمع النغمي والكلامي — ما تسمعه، وقبل ذلك ما تفهمه',
            'اختيار مُعلَّل لجهازين أو ثلاثة، لا كتالوج',
            'التركيب الأوّلي وأخذ البصمة عند الحاجة',
            'فحوص المتابعة والتنظيف داخل المركز',
            'عرض سعر وفاتورة مطابقان لملف الاسترجاع',
          ],
        },
        {
          h2: 'خمس مراحل، من الفحص إلى الضبط الدقيق',
          p: [
            '*الفحص* — نقيس ما تسمعه وما تفهمه. والاثنان لا يسيران دائمًا معًا. المدّة حوالي 45 دقيقة.',
            '*الاختيار* — نقارن بين جهازين أو ثلاثة تناسب مخطّط سمعك وحياتك اليومية وميزانيتك.',
            '*التجربة* — تختبر الجهاز حيث يهمّ فعلًا: على المائدة، في الهاتف، في السوق، في المسجد.',
            '*التأقلم* — على الدماغ أن يعيد تعلّم معالجة أصوات لم يعد يسمعها. يستغرق ذلك أسابيع.',
            '*المتابعة* — مراقبة السمع، التنظيف، تغيير المصافي، والإصلاح. الجهاز المتابَع جيدًا يدوم سنوات أطول.',
          ],
        },
        {
          h2: 'الوصول إلى المركز',
          p: [
            '106B زنقة الجنيد، حي الأميرات، بالمعاريف، الدار البيضاء. بموعد أو بدون موعد، من الاثنين إلى الجمعة وصباح السبت. نستقبلكم بالعربية والفرنسية والإنجليزية، ومرافقة أحد الأقارب مُرحّب بها — بل ننصح بها، فالاثنان يحفظان الشرح أفضل من واحد.',
          ],
        },
      ],
      faq: [
        {
          q: 'هل يلزم حجز موعد؟',
          a: 'نعم، حتى نخصّص لك الوقت اللازم. مكالمة أو رسالة واتساب تكفي، ونقترح عليك موعدًا خلال الأسبوع.',
        },
        {
          q: 'كم يكلّف التجهيز السمعي؟',
          a: 'على سبيل الإرشاد، وللجهاز الواحد: الفئة الأساسية ابتداءً من 5 000 درهم، وفئة الراحة من 7 000 إلى 12 000 درهم، وفئة بريميوم ابتداءً من 14 000 درهم. ويتوقّف السعر النهائي على حالة سمعك والطراز المختار، ويُذكر في عرض السعر المفصّل الذي تتسلّمه بعد الفحص، ولا توقيع في اليوم نفسه.',
        },
        {
          q: 'هل هناك تغطية صحية؟',
          a: 'حسب صندوقك (الضمان الاجتماعي، أو التعاضدية، أو التأمين الإجباري عن المرض، أو تأمين المقاولة)، قد يُسترجع جزء من الكلفة. ونُعدّ لك الوثائق التي يحتاجها ملفّك.',
        },
      ],
      related: [
        { slug: 'bilan-auditif-casablanca', label: 'فحص السمع' },
        { slug: 'appareils-auditifs-casablanca', label: 'الأجهزة السمعية' },
        { slug: 'perte-auditive', label: 'فهم ضعف السمع' },
      ],
    },
    en: {
      kicker: 'The centre',
      title: 'Hearing Correction Centre in Casablanca · AudioLik',
      description:
        'Hearing correction centre in Casablanca, Les Princesses (Maârif). Hearing assessment, discreet devices, fitting and follow-up. With or without an appointment, in Arabic, French and English.',
      h1: 'Hearing correction centre in Casablanca',
      lede:
        "AudioLik is a hearing correction centre in Les Princesses, Maârif. We measure what you no longer hear, explain it to you, and if a device helps, we fit it with you, adjustment after adjustment.",
      sections: [
        {
          h2: 'What a hearing correction centre is',
          p: [
            "It is where your hearing is measured, where the results are explained to you, and where a device is fitted if it helps. It is not a shop: the visible part, the device, is only a small share of the work. The essential happens before, during the assessment, and after, through months of adjustment.",
            "A hearing aid is a five-year decision, not a single invoice. What costs is not the casing: it is the time spent matching it to your hearing, then adjusting it until you stop thinking about it.",
          ],
        },
        {
          h2: 'What you will find at AudioLik',
          p: [
            "A human-scale centre, and the same person from the first assessment to the last adjustment. A successful fitting rests on a continuing relationship: whoever measured your hearing is the one who knows you.",
          ],
          list: [
            'Otoscopy, then pure-tone and speech audiometry — what you hear, and above all what you understand',
            'A reasoned selection of two or three devices, not a catalogue',
            'Initial fitting and ear impression when needed',
            'Follow-up checks and cleaning at the centre',
            'A quote and an invoice suitable for your reimbursement file',
          ],
        },
        {
          h2: 'Five steps, from assessment to fine tuning',
          p: [
            '*The assessment* — we measure what you hear and what you understand. The two do not always go together. Around 45 minutes.',
            '*The choice* — we compare two or three devices suited to your audiogram, your daily life and your budget.',
            '*The trial* — you test where it really counts: at the table, on the phone, at the market, at the mosque.',
            '*Adaptation* — the brain has to relearn sounds it had stopped hearing. That takes several weeks.',
            '*Follow-up* — hearing checks, cleaning, filter changes, repairs. A well-followed device lasts years longer.',
          ],
        },
        {
          h2: 'Coming to the centre',
          p: [
            "106B rue Al Jounaid, Les Princesses, Maârif, Casablanca. With or without an appointment, Monday to Friday and Saturday morning. We see patients in Arabic, French and English, and relatives are welcome — it is even advisable, two people remember explanations better than one.",
          ],
        },
      ],
      faq: [
        {
          q: 'Do I need an appointment?',
          a: 'Yes, so that we can give you the time you need. A call or a WhatsApp message is enough, and we will offer you a slot within the week.',
        },
        {
          q: 'How much does a hearing aid cost?',
          a: "As a guide, per device: Essential range from MAD 5,000, Comfort MAD 7,000 to 12,000, Premium from MAD 14,000. The final price depends on your hearing and the chosen model; it is set out in the detailed quote given after the assessment, and nothing is signed on the day.",
        },
        {
          q: 'Is there any reimbursement?',
          a: 'Depending on your scheme (CNSS, CNOPS, AMO or a company plan), part of the cost may be reimbursed. We prepare the documents your file needs.',
        },
      ],
      related: [
        { slug: 'bilan-auditif-casablanca', label: 'The hearing assessment' },
        { slug: 'appareils-auditifs-casablanca', label: 'Hearing aids' },
        { slug: 'perte-auditive', label: 'Understanding hearing loss' },
      ],
    },
  },
];

export const pages = [...core, ...batchA, ...batchB, ...batchC, ...batchD, ...batchE, ...batchF, ...batchG, ...batchH, ...batchI];

/* ==========================================================================
   MAILLAGE INTERNE (12/2026)

   Constat Search Console du 18/12/2026 :
     · « audioprothésiste casablanca » et « centre auditif casablanca » restent
       autour de la 30e place, et Google hésite entre plusieurs pages du site
       pour chacune de ces deux recherches ;
     · sept pages publiées en novembre n'ont jamais été visitées par Google :
       aucune autre page ne pointait vers elles, hormis la liste du pied de page.

   Ce bloc complète la ligne « à lire aussi » (related) de chaque page, sans
   toucher aux textes ni aux adresses :
     1. LIBELLÉS — tout lien vers l'une des pages ci-dessous porte un libellé qui
        dit de quoi parle la page (« Centre auditif à Casablanca » plutôt que
        « Le centre »). Les libellés arabes et anglais reprennent les titres
        déjà validés de ces pages.
     2. LIENS AJOUTÉS — chaque page source reçoit les liens listés, à la suite
        des siens, sans doublon.

   Pour ajouter un lien : une ligne dans LIENS_AJOUTES. Pour en retirer un :
   supprimer la ligne. Rien d'autre à modifier.
   ========================================================================== */
const LIBELLES = {
  'audioprothesiste-casablanca': {
    fr: 'Audioprothésiste à Casablanca',
    ar: 'أخصائي السمعيات بالدار البيضاء',
    en: 'Hearing aid specialist in Casablanca',
  },
  'centre-de-correction-auditive-casablanca': {
    fr: 'Centre auditif à Casablanca',
    ar: 'مركز تصحيح السمع بالدار البيضاء',
    en: 'Hearing correction centre in Casablanca',
  },
  'audioprothesiste-maarif-les-princesses': {
    fr: 'Audioprothésiste à Maârif',
    ar: 'أخصائي السمعيات بالمعاريف',
    en: 'Hearing aid specialist in Maârif',
  },
  'choisir-son-audioprothesiste-casablanca': {
    fr: 'Choisir son audioprothésiste',
    ar: 'كيفاش تختار أخصائي السمعيات',
    en: 'How to choose a hearing aid specialist',
  },
  'marques-appareils-auditifs-maroc': {
    fr: "Les marques d'appareils auditifs",
    ar: 'علامات الأجهزة السمعية',
    en: 'Hearing aid brands',
  },
  'acheter-appareil-auditif-occasion-internet': {
    fr: "Appareil d'occasion ou acheté en ligne",
    ar: 'سماعة رخيصة، مستعملة ولا مشرية من الأنترنت',
    en: 'Cheap, second-hand or online hearing aids',
  },
  'lexique-audition-darija': {
    fr: "L'audition en darija",
    ar: 'نهضرو على السمع بالدارجة',
    en: 'Talking about hearing in Moroccan Arabic',
  },
  'oreille-bouchee-cerumen': {
    fr: 'Oreille bouchée',
    ar: 'الودن مسدودة',
    en: 'Blocked ear',
  },
  'appareil-auditif-enfant-casablanca': {
    fr: 'Appareiller un enfant',
    ar: 'تجهيز الطفل بسماعة طبية',
    en: 'Fitting a child with hearing aids',
  },
};

/* page source → pages vers lesquelles elle renvoie en plus */
const LIENS_AJOUTES = {
  'audioprothesiste-casablanca': ['audioprothesiste-maarif-les-princesses', 'choisir-son-audioprothesiste-casablanca', 'appareil-auditif-enfant-casablanca'],
  'centre-de-correction-auditive-casablanca': ['audioprothesiste-maarif-les-princesses', 'choisir-son-audioprothesiste-casablanca', 'appareil-auditif-enfant-casablanca'],
  'bilan-auditif-casablanca': ['audioprothesiste-casablanca', 'audioprothesiste-maarif-les-princesses', 'lexique-audition-darija', 'oreille-bouchee-cerumen'],
  'appareils-auditifs-casablanca': ['centre-de-correction-auditive-casablanca', 'marques-appareils-auditifs-maroc', 'acheter-appareil-auditif-occasion-internet'],
  'perte-auditive': ['audioprothesiste-casablanca', 'lexique-audition-darija', 'oreille-bouchee-cerumen', 'appareil-auditif-enfant-casablanca'],
  'test-auditif-en-ligne': ['audioprothesiste-casablanca'],
  'remboursement-appareils-auditifs-maroc': ['audioprothesiste-casablanca', 'centre-de-correction-auditive-casablanca'],
  'prix-appareil-auditif-maroc': ['audioprothesiste-casablanca', 'centre-de-correction-auditive-casablanca', 'marques-appareils-auditifs-maroc', 'acheter-appareil-auditif-occasion-internet', 'choisir-son-audioprothesiste-casablanca'],
  'perte-auditive-personnes-agees': ['audioprothesiste-casablanca', 'lexique-audition-darija'],
  'appareil-auditif-enfant-casablanca': ['audioprothesiste-casablanca', 'centre-de-correction-auditive-casablanca'],
  'appareils-auditifs-signia': ['centre-de-correction-auditive-casablanca', 'marques-appareils-auditifs-maroc'],
  'appareils-auditifs-phonak': ['centre-de-correction-auditive-casablanca', 'marques-appareils-auditifs-maroc'],
  'choisir-son-audioprothesiste-casablanca': ['centre-de-correction-auditive-casablanca', 'audioprothesiste-maarif-les-princesses', 'acheter-appareil-auditif-occasion-internet'],
  'orl-ou-audioprothesiste': ['centre-de-correction-auditive-casablanca', 'choisir-son-audioprothesiste-casablanca', 'oreille-bouchee-cerumen', 'appareil-auditif-enfant-casablanca'],
  'acouphenes': ['oreille-bouchee-cerumen', 'lexique-audition-darija'],
  'entretien-et-reparation-appareils-auditifs': ['acheter-appareil-auditif-occasion-internet', 'oreille-bouchee-cerumen'],
  'marques-appareils-auditifs-maroc': ['acheter-appareil-auditif-occasion-internet'],
  'acheter-appareil-auditif-occasion-internet': ['marques-appareils-auditifs-maroc', 'choisir-son-audioprothesiste-casablanca'],
  'audioprothesiste-maarif-les-princesses': ['choisir-son-audioprothesiste-casablanca'],
  'oreille-bouchee-cerumen': ['lexique-audition-darija'],
};

const SLUGS = new Set(pages.map((p) => p.slug));
for (const [source, cibles] of Object.entries(LIENS_AJOUTES)) {
  if (!SLUGS.has(source)) throw new Error(`Maillage : page source inconnue « ${source} »`);
  for (const cible of cibles) {
    if (!SLUGS.has(cible)) throw new Error(`Maillage : page cible inconnue « ${cible} » (depuis « ${source} »)`);
    if (!LIBELLES[cible]) throw new Error(`Maillage : libellé manquant pour « ${cible} »`);
    if (cible === source) throw new Error(`Maillage : « ${source} » ne peut pas pointer vers elle-même`);
  }
}

for (const page of pages) {
  for (const lang of ['fr', 'ar', 'en']) {
    const contenu = page[lang];
    if (!contenu) continue;
    const liens = (contenu.related || []).map((r) =>
      LIBELLES[r.slug] ? { ...r, label: LIBELLES[r.slug][lang] } : r);
    for (const cible of LIENS_AJOUTES[page.slug] || []) {
      if (!liens.some((r) => r.slug === cible)) liens.push({ slug: cible, label: LIBELLES[cible][lang] });
    }
    contenu.related = liens;
  }
}

export default pages;

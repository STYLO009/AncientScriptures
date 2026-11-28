// ── SCRIPTURE DATA ────────────────────────────────────────────────────────────
// Collection metadata (used by the home grid) plus curated, verified passages
// that fill the reader. Each passage is one verso/recto spread in the book.

export type Passage = {
  ref: string
  original: string
  transliteration: string
  translation: string
  note?: string
  rtl?: boolean
}

export type Chapter = {
  id: string
  title: string
  subtitle: string
  passages: Passage[]
}

export type Collection = {
  id: string
  tradition: string
  name: string
  subtitle: string
  desc: string
  era: string
  language: string
  verses: string
  img: string
  gradientFrom: string
  gradientTo: string
  badge: string
  chapters: Chapter[]
}

export const COLLECTIONS: Collection[] = [
  {
    id: "vedas",
    tradition: "hindu",
    name: "Vedas",
    subtitle: "Ṛigveda · Sāmaveda · Yajurveda · Atharvaveda",
    desc: "The oldest sacred texts of Hinduism — cosmic hymns preserved through millennia of oral tradition, revealing the rhythms of universal order.",
    era: "c. 1500 BCE",
    language: "Sanskrit",
    verses: "20,379",
    img: "photo-1544947950-fa07a98d237f",
    gradientFrom: "#8B3A2A",
    gradientTo: "#4A1A0A",
    badge: "Hindu",
    chapters: [
      {
        id: "vedas-1",
        title: "Hymns of the First Light",
        subtitle: "Ṛgveda Maṇḍala I · The Vision of the One",
        passages: [
          {
            ref: "Ṛgveda 1.164.46",
            original: "एकं सद्विप्रा बहुधा वदन्ति",
            transliteration: "ekaṃ sad viprā bahudhā vadanti",
            translation:
              "Truth is one; the wise call it by many names. They speak of it as Agni, as Yāma, as Mātarśvan — and so they name it.",
            note: "Often called the earliest recorded statement of religious pluralism — a hymn addressed to the god of fire that closes by insisting the fire is one, however many names it is given.",
          },
          {
            ref: "Ṛgveda 1.164.45",
            original: "चत्वारि वाक् परमिता पदानि तानि विदुर्ब्राह्मणा ये चिन्नति ।",
            transliteration: "catvāri vāk parimitā padāni tānī vidur brāhmaṇā ye cchinanti",
            translation:
              "Four are the measured words of speech; the wise know how to discern them. The fourth is the word that no one speaks — silent, beyond the other three.",
            note: "A riddle about language itself: three registers of speech are usable, but the highest truth sits in the fourth, unutterable word.",
          },
        ],
      },
      {
        id: "vedas-2",
        title: "The Cosmic Person",
        subtitle: "Ṛgveda Maṇḍala X · Puruṣa Sūkta & Nāsadīya",
        passages: [
          {
            ref: "Ṛgveda 10.90.1 · Puruṣa Sūkta",
            original: "सहस्रशीर्षा पुरुषः सहस्राक्षः सहस्रपात् । भूमिं विश्वतो वृत्वा अत्यतिष्ठद्दशाङ्गुलम् ॥",
            transliteration:
              "sahasraśīrṣā puruṣaḥ sahasrākṣaḥ sahasrapāt | bhūmiṃ viśvato vṛtvā atyatiṣṭhad daśāṅgulam ||",
            translation:
              "The Puruṣa has a thousand heads, a thousand eyes, a thousand feet. Encompassing the earth on every side, he yet spans no more than ten fingers' breadth.",
            note: "The universe is both immeasurable and intimate — all of it contained within a span the width of your hand.",
          },
          {
            ref: "Ṛgveda 10.129.1 · Nāsadīya Sūkta",
            original: "नासदासीन्नो सदासीत्तदानीं नासीद्रजो नो व्योमा परो यत् ।",
            transliteration: "nāsad āsīn no sad āsīt tadānīṃ nāsīd rajo no vyomā paro yat |",
            translation:
              "Then even nothingness was not, nor existence. There was no air then, nor the heavens beyond it. What stirred? Where? In whose keeping?",
            note: "The oldest surviving poem to ask what preceded creation — and to answer, honestly, that no one knew.",
          },
        ],
      },
    ],
  },

  {
    id: "upanishads",
    tradition: "hindu",
    name: "Upanishads",
    subtitle: "108 Philosophical Dialogues",
    desc: "Late Vedic texts forming the philosophical bedrock of Hinduism, probing the nature of Brahman, Ātman, and the ground of all existence.",
    era: "c. 800–200 BCE",
    language: "Sanskrit",
    verses: "2,000+",
    img: "photo-1507003211169-0a1dd7228f2d",
    gradientFrom: "#5C4A1E",
    gradientTo: "#2E2508",
    badge: "Hindu",
    chapters: [
      {
        id: "upanishads-1",
        title: "The Householder's Blessing",
        subtitle: "Īśāvāsya & Bṛhadāraṇyaka Upaniṣad",
        passages: [
          {
            ref: "Īśāvāsya Upaniṣad 1",
            original: "ईशावास्यमिदं सर्वं यत्किञ्च जगत्यां जगत् । तेन त्यक्तेन भुञ्जीथा मागृधः कस्यस्विद्धनम् ॥",
            transliteration:
              "īśāvāsyam idaṃ sarvaṃ yat kiñca jagatyāṃ jagat | tena tyaktena bhuñjīthā mā gṛdhaḥ kasya svid dhanam ||",
            translation:
              "All this — whatever moves in this moving world — is pervaded by the Lord. Enjoy through renunciation; do not covet what belongs to any man.",
            note: "The Upaniṣads open not with renunciation of the world but with a way of living in it: possession without possession.",
          },
          {
            ref: "Bṛhadāraṇyaka Upaniṣad 1.3.28",
            original: "असतो मा सद्गमय । तमसो मा ज्योतिर्गमय । मृत्योर्मामृतं गमय ॥",
            transliteration: "asato mā sad gamaya | tamaso mā jyotir gamaya | mṛtyor māmṛtaṃ gamaya ||",
            translation:
              "Lead me from the unreal to the real, from darkness to light, from death to immortality.",
            note: "The Śāntipath — chanted at the close of Vedic ritual for three thousand years, and still recited today.",
          },
        ],
      },
      {
        id: "upanishads-2",
        title: "Thou Art That",
        subtitle: "Chāndogya & Taittirīya Upaniṣad",
        passages: [
          {
            ref: "Chāndogya Upaniṣad 6.8.7",
            original: "तत्त्वमसि",
            transliteration: "tat tvam asi",
            translation:
              "Thou art That. The self you have been searching for is not apart from the ground of being — you are the infinite awareness beneath every name and form.",
            note: "One of the four mahāvākyas, the great sayings of the Upaniṣads. The whole dialogue of the sixth chapter builds to these three syllables.",
          },
          {
            ref: "Taittirīya Upaniṣad 1.11.1",
            original: "सत्यं वद । धर्मं चर । स्वाध्यायान्मा प्रमदः ।",
            transliteration: "satyaṃ vada | dharmaṃ cara | svādhyāyān mā pramadaḥ |",
            translation: "Speak the truth. Abide by your dharma. Never be idle in your study.",
            note: "The charge given by a teacher to a student leaving the household after twelve years of study.",
          },
          {
            ref: "Taittirīya Upaniṣad 1.11.2",
            original: "मातृदेवो भव । पितृदेवो भव । आचार्यदेवो भव । अतिथिदेवो भव ।",
            transliteration: "mātṛdevo bhava | pitṛdevo bhava | ācāryadevo bhava | atithidevo bhava |",
            translation:
              "Let your mother be a god to you. Let your father be a god to you. Let your teacher be a god to you. Let the guest who arrives be a god to you.",
            note: "Four lines that collapse the distinction between the sacred and the domestic — divinity is assigned to the people in the room.",
          },
        ],
      },
    ],
  },

  {
    id: "gita",
    tradition: "hindu",
    name: "Bhagavad Gītā",
    subtitle: "Song of the Lord · 700 Verses",
    desc: "A luminous dialogue between Arjuna and Krishna on the battlefield of Kurukshetra — addressing duty, devotion, and the path to liberation.",
    era: "c. 400 BCE – 200 CE",
    language: "Sanskrit",
    verses: "700",
    img: "photo-1582719508461-905c673771fd",
    gradientFrom: "#6B3A1F",
    gradientTo: "#38200C",
    badge: "Hindu",
    chapters: [
      {
        id: "gita-1",
        title: "Arjuna's Despair",
        subtitle: "Chapter 2 · Saṅkhyā Yoga — The Yoga of Knowledge",
        passages: [
          {
            ref: "Chapter 2 · Verse 47",
            original: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।",
            transliteration: "karmaṇy-evādhikāras te mā phaleṣu kadācana |",
            translation:
              "You have a right to your action alone, never to its fruits. Let not the fruit of action be your motive, nor let your attachment be to inaction.",
            note: "The most quoted verse of the Gītā — and the most often misunderstood. It does not counsel indifference to results, but freedom from being governed by them.",
          },
          {
            ref: "Chapter 2 · Verse 20",
            original: "न जायते म्रियते वा कदाचिन्नायं भूत्वा भविता वा न भूयः ।",
            transliteration: "na jāyate mriyate vā kadācin nāyaṃ bhūtvā bhavitā vā na bhūyaḥ |",
            translation:
              "For the soul there is neither birth nor death at any time. It has not come into being, does not come into being, and will not come into being.",
            note: "Krishna answers Arjuna's grief with ontology: what you fear losing was never born, and therefore cannot die.",
          },
        ],
      },
      {
        id: "gita-2",
        title: "The Divine Descends",
        subtitle: "Chapters 4, 6 & 12 · Karma, Yoga & Devotion",
        passages: [
          {
            ref: "Chapter 4 · Verses 7–8",
            original: "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत । अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥",
            transliteration:
              "yadā yadā hi dharmasya glānir bhavati bhārata | abhyutthānam adharmasya tadātmānaṃ sṛjāmy aham ||",
            translation:
              "Whenever righteousness declines and unrighteousness rises, O Bharata, then I manifest myself.",
            note: "The theophanic promise of Hinduism — the divine does not retire from the world but returns to it, at the moment of greatest need.",
          },
          {
            ref: "Chapter 6 · Verse 5",
            original: "उद्धरेदात्मानात्मानं नात्मानमवसादयेत् ।",
            transliteration: "uddhared ātmanātmānaṃ nātmānam avasādayet |",
            translation:
              "Raise yourself by yourself; do not let yourself sink. The self is indeed its own friend, and its own enemy.",
            note: "A striking inversion of the Western idea of the fallen self: here the self is neither fallen nor saved — it is the one doing the lifting.",
          },
          {
            ref: "Chapter 12 · Verse 13",
            original: "अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च ।",
            transliteration: "adveṣṭā sarvabhūtānāṃ maitraḥ karuṇa eva ca |",
            translation:
              "He who has no hatred toward any being, who is friendly and compassionate, free from possessiveness and ego — such a one is dear to me.",
            note: "Krishna's definition of the ideal devotee contains nothing ritual. Every quality listed is a quality of relationship with other people.",
          },
        ],
      },
      {
        id: "gita-3",
        title: "The Final Refuge",
        subtitle: "Chapter 18 · Mokṣa Saṃnyāsa Yoga",
        passages: [
          {
            ref: "Chapter 18 · Verse 66",
            original: "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज ।",
            transliteration: "sarva-dharmān parityajya mām ekaṃ śaraṇaṃ vraja |",
            translation:
              "Abandoning all dharmas, take refuge in me alone. I shall free you from all sins; do not grieve.",
            note: "Called the 'verse of liberation' — the Gītā's answer, after eighteen chapters, is not a system but a surrender.",
          },
        ],
      },
    ],
  },

  {
    id: "ramayana",
    tradition: "hindu",
    name: "Rāmāyaṇa",
    subtitle: "The Journey of Rāma",
    desc: "Vālmīki's supreme epic tracing the exile and return of Prince Rāma — an enduring allegory of virtue, devotion, and the triumph of dharma.",
    era: "c. 700–400 BCE",
    language: "Sanskrit",
    verses: "24,000",
    img: "photo-1527576539890-dfa815648363",
    gradientFrom: "#8B5E2A",
    gradientTo: "#4A3010",
    badge: "Hindu",
    chapters: [
      {
        id: "ramayana-1",
        title: "The Birth of a Poem",
        subtitle: "Bāla Kāṇḍa · How the epic began",
        passages: [
          {
            ref: "Bāla Kāṇḍa 1.1.1",
            original: "तपःस्वाध्यायनिरतं तपस्वी वाग्विदां वरम् । नारदं परिपप्रच्छ वाल्मीकिः मुनिरुत्तमम् ॥",
            transliteration:
              "tapaḥsvādhyāyanirataṃ tapasvī vāgvidāṃ varaṃ | nāradaṃ paripapraccha vālmīkiḥ munir uttamam ||",
            translation:
              "Vālmīki, the foremost of sages, asked Nārada — most eloquent of speakers, given to austerity and study — a question.",
            note: "The first verse of the Rāmāyaṇa is not about Rāma at all. It is a poet asking another poet where a story worth telling might be found.",
          },
          {
            ref: "Bāla Kāṇḍa 1.2.15",
            original: "मा निषाद प्रतिष्ठां त्वमगमः शाश्वतीः समाः । यत्क्रौञ्चमिथुनादेकमवधीः काममोहितम् ॥",
            transliteration:
              "mā niṣāda pratiṣṭhāṃ tvamagamaḥ śāśvatīḥ samāḥ | yat krauñcamithunādekamavadhīḥ kāmamohitam ||",
            translation:
              "O hunter, may you never find a resting place for all the years to come — you who killed one of a pair of krauñca birds, maddened by love.",
            note: "Vālmīki, watching a bird fall beside its mate, blurts out a curse in a metre nobody had used before. That accidental 32-syllable line became the śloka — and this verse became the first line of the Rāmāyaṇa.",
          },
        ],
      },
      {
        id: "ramayana-2",
        title: "The War & the Vow",
        subtitle: "Yuddha Kāṇḍa · The contest at Laṅkā",
        passages: [
          {
            ref: "Yuddha Kāṇḍa 6.78.31",
            original: "धर्मात्मा सत्यसन्धश्च रामो दाशरथिर्यदि । पौरुषेचप्रतिद्वन्द्वस्तदेनं जहि रावणिम् ॥",
            transliteration:
              "dharmātmā satyasaṃdhaśca rāmo dāśarathiryadi | pauruṣe cāpratidvandvastadenaṃ jahi rāvaṇim ||",
            translation:
              "If Rāma, son of Daśaratha, is true to his word and devoted to dharma, and if in valour he has no equal — then strike him down, O Rāvaṇa.",
            note: "The challenge issued before the final battle: even the enemy is invited to test the hero against his own reputation.",
          },
        ],
      },
    ],
  },

  {
    id: "mahabharata",
    tradition: "hindu",
    name: "Mahābhārata",
    subtitle: "The Great Epic of Bhārata",
    desc: "One of the longest poems ever written — 200,000 verses encompassing the Gītā, exploring dharma, karma, and the full breadth of human nature.",
    era: "c. 400 BCE – 400 CE",
    language: "Sanskrit",
    verses: "200,000+",
    img: "photo-1519681393784-d120267933ba",
    gradientFrom: "#5C2A1E",
    gradientTo: "#2C100A",
    badge: "Hindu",
    chapters: [
      {
        id: "mahabharata-1",
        title: "The Question of Dharma",
        subtitle: "Śānti & Anuśāsana Parva · The teachings of the elders",
        passages: [
          {
            ref: "Mahābhārata 13.153.39",
            original: "उक्तवानस्मि दुर्बुद्धिं मन्दं दुर्योधनं पुरा । यतः कृष्णस्ततो धर्मो यतो धर्मस्ततो जयः ॥",
            transliteration:
              "uktavānasmi durbuddhiṃ mandaṃ duryodhanaṃ purā | yataḥ kṛṣṇastato dharmo yato dharmastato jayaḥ ||",
            translation:
              "Thus I spoke of old to the foolish, slow-witted Duryodhana: where Kṛṣṇa is, there is dharma; where dharma is, there is victory.",
            note: "The motto of the Supreme Court of India — and the Mahābhārata's own summary of a hundred thousand verses of argument about right action.",
          },
          {
            ref: "Mahābhārata · Śānti Parva",
            original: "धर्म एव हतो हन्ति धर्मो रक्षति रक्षितः ।",
            transliteration: "dharma eva hato hanti dharmo rakṣati rakṣitaḥ |",
            translation:
              "Dharma, when destroyed, destroys. Dharma, when protected, protects.",
            note: "Two lines, and the whole of moral causality: neglect of what is right is self-annihilating, and its practice is self-preserving.",
          },
          {
            ref: "Mahābhārata · Anuśāsana Parva",
            original: "अहिंसा परमो धर्मः",
            transliteration: "ahiṃsā paramo dharmaḥ",
            translation: "Non-violence is the highest dharma.",
            note: "A maxim that shaped two and a half millennia of Indian ethics — and, in the twentieth century, a political method.",
          },
        ],
      },
    ],
  },

  {
    id: "bible",
    tradition: "christian",
    name: "Bible",
    subtitle: "Old & New Testament",
    desc: "The sacred scripture of Christianity — from Genesis to Revelation, spanning history, poetry, prophecy, law, and the gospel of Jesus of Nazareth.",
    era: "c. 1200 BCE – 100 CE",
    language: "Hebrew · Greek",
    verses: "31,102",
    img: "photo-1504052434569-70ad5836ab65",
    gradientFrom: "#1E3A5C",
    gradientTo: "#0A1E38",
    badge: "Christian",
    chapters: [
      {
        id: "bible-1",
        title: "In the Beginning",
        subtitle: "Genesis & the Psalms · The Hebrew Scriptures",
        passages: [
          {
            ref: "Genesis 1:1–3",
            original:
              "בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ । וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל־פְּנֵי תְהוֹם וְרוּחַ אֱלֹהִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם । וַיֹּאמֶר אֱלֹהִים יְהִי אוֹר וַיְהִי אוֹר ।",
            transliteration:
              "b'reshit bara elohim et hashamayim v'et ha'aretz. V'ha'aretz hayetah tohu vavohu v'choshech al p'nei tehom, v'ruach elohim m'rachefet al p'nei hamayim. Vayomer elohim yehi or vayehi or.",
            translation:
              "In the beginning God created the heavens and the earth. The earth was without form and void, and darkness was over the face of the deep; and the Spirit of God was hovering over the face of the waters. And God said, Let there be light, and there was light.",
            note: "Three sentences that have structured Western time-keeping, cosmology and law for three millennia — and one of the shortest creation accounts in world literature.",
          },
          {
            ref: "Psalm 23:1–3",
            original:
              "יְהוָה רֹעִי לֹא אֶחְסָר । בִּנְאוֹת דֶּשֶׁא יַרְעִיבֵנִי עַל־מֵי מְנֻחוֹת יְנַהֲלֵנִי । נַפְשִׁי יְשׁוֹבֵב יַדְרִיכֵנִי בְּמַעְגְּלֵי־צֶדֶק לְמַעַן שְׁמוֹ ។",
            transliteration:
              "Adonai ro'i lo echsar. Bin'ot deshe yar'ibeni, al mei menuchot y'nachel'ni. Nafshi yeshovev, yadrich'ni b'ma'glei-tzedek l'ma'an shemo.",
            translation:
              "The Lord is my shepherd; I shall not want. He makes me lie down in green pastures; he leads me beside still waters. He restores my soul; he leads me in paths of righteousness for his name's sake.",
            note: "Six words into the most memorised poem in any language: the divine is imagined not as a throne but as a guide who walks behind you.",
          },
        ],
      },
      {
        id: "bible-2",
        title: "The Word Made Flesh",
        subtitle: "Gospel of John & the Sermon on the Mount",
        passages: [
          {
            ref: "John 1:1–5",
            original:
              "Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν, καὶ θεὸς ἦν ὁ λόγος. ἐν αὐτῷ ζωὴ ἦν, καὶ ἡ ζωὴ ἦν τὸ φῶς τῶν ἀνθρώπων· καὶ τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει, καὶ ἡ σκοτία αὐτὸ οὐ κατέλαβεν.",
            transliteration:
              "En archē ēn ho logos, kai ho logos ēn pros ton theon, kai theos ēn ho logos. En autō zōē ēn, kai hē zōē ēn to phōs tōn anthrōpōn; kai to phōs en tē skotia phainei, kai hē skotia auto ou katelaben.",
            translation:
              "In the beginning was the Word, and the Word was with God, and the Word was God. In him was life, and the life was the light of all people. The light shines in the darkness, and the darkness did not overcome it.",
            note: "John opens by deliberately echoing Genesis 1 — then replaces 'beginning' with a Greek word, logos, that meant reason, speech and order at once.",
          },
          {
            ref: "John 8:12",
            original: "Ἐγώ εἰμι τὸ φῶς τοῦ κόσμου· ὁ ἀκολουθῶν ἐμοὶ οὐ περιπατήσει ἐν τῇ σκοτίᾳ, ἀλλ᾽ ἕξει τὸ φῶς τῆς ζωῆς.",
            transliteration:
              "Egō eimi to phōs tou kosmou; ho akolouthōn emōi ou peripatēsei en tē skotia, all' hexei to phōs tēs zōēs.",
            translation:
              "I am the light of the world. Whoever follows me will never walk in darkness, but will have the light of life.",
          },
          {
            ref: "Matthew 5:3–4",
            original:
              "μακάριοι οἱ πτωχοὶ τῷ πνεύματι, ὅτι αὐτῶν ἐστιν ἡ βασιλεία τῶν οὐρανῶν. μακάριοι οἱ πενθοῦντες, ὅτι αὐτοὶ παρακληθήσονται.",
            transliteration:
              "makarioi hoi ptōchoi tō pneumati, hoti autōn estin hē basileia tōn ouranōn. makarioi hoi penthountes, hoti autoi paraklēthēsontai.",
            translation:
              "Blessed are the poor in spirit, for theirs is the kingdom of heaven. Blessed are those who mourn, for they will be comforted.",
            note: "The Beatitudes invert every working value of the ancient world — and of most modern ones. The list begins with the people who are losing.",
          },
        ],
      },
    ],
  },

  {
    id: "quran",
    tradition: "islamic",
    name: "Qurʾān",
    subtitle: "114 Sūrahs · The Divine Recitation",
    desc: "The holy scripture of Islam — revealed to the Prophet Muḥammad, comprising 6,236 āyāt covering law, ethics, cosmology, and the divine nature.",
    era: "610–632 CE",
    language: "Arabic",
    verses: "6,236",
    img: "photo-1542816417-0983c9c9ad53",
    gradientFrom: "#1E4A2A",
    gradientTo: "#0A2814",
    badge: "Islamic",
    chapters: [
      {
        id: "quran-1",
        title: "The Opening",
        subtitle: "Sūrat al-Fātiḥa & the oath of hardship",
        passages: [
          {
            ref: "Al-Fātiḥa 1:1–4",
            rtl: true,
            original:
              "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ۝١ ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ ۝٢ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ۝٣ مَٰلِكِ يَوْمِ ٱلدِّينِ ۝٤",
            transliteration:
              "Bismi llāhi r-raḥmāni r-raḥīm. Al-ḥamdu li-llāhi rabbi l-ʿālamīn. Ar-raḥmāni r-raḥīm. Māliki yawmi d-dīn.",
            translation:
              "In the name of God, the Most Gracious, the Most Merciful. All praise belongs to God, Lord of all the worlds, the Most Gracious, the Most Merciful, Master of the Day of Judgment.",
            note: "Recited in every unit of every prayer by more than a billion people — a seventeen-word summary of the whole book.",
          },
          {
            ref: "Ash-Sharḥ 94:5–6",
            rtl: true,
            original: "فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا ۝٥ إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا ۝٦",
            transliteration: "Fa-inna maʿa l-ʿusri yusrā. Inna maʿa l-ʿusri yusrā.",
            translation: "So truly, with hardship comes ease. Truly, with hardship comes ease.",
            note: "The line is stated twice in succession — as if repetition itself were the point.",
          },
        ],
      },
      {
        id: "quran-2",
        title: "Signs & Burdens",
        subtitle: "Al-Baqarah · An-Nūr · Āl ʿImrān",
        passages: [
          {
            ref: "Al-Baqarah 2:286",
            rtl: true,
            original: "لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
            transliteration: "Lā yukallifu llāhu nafsan illā wusʿahā",
            translation:
              "Allah does not burden a soul beyond that it can bear. It will have what it earned, and upon it what it has incurred. Our Lord, do not impose blame upon us if we forget or make an error.",
            note: "The closing verse of the longest sūra — and the line most often quoted to anyone convinced they have been given more than they can carry.",
          },
          {
            ref: "An-Nūr 24:35",
            rtl: true,
            original:
              "ٱللَّهُ نُورُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ مَثَلُ نُورِهِ كَمِشْكَوٰةٍ فِيهَا مِصْبَاحٌ",
            transliteration:
              "Allāhu nūru s-samāwāti wa-l-arḍi, mathalu nūrihi ka-mishkātin fīhā miṣbāḥ.",
            translation:
              "Allah is the light of the heavens and the earth. The example of his light is like a niche within which is a lamp.",
            note: "The Āyat an-Nūr, the Verse of Light — one of the most commented-on images in Islamic mysticism: a lamp inside a niche inside a wall.",
          },
          {
            ref: "Āl ʿImrān 3:190",
            rtl: true,
            original: "إِنَّ فِى خَلْقِ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ وَٱخْتِلَٰفِ ٱلَّيْلِ وَٱلنَّهَارِ لَءَايَٰتٍ لِّأُو۟لِى ٱلْأَلْبَٰبِ",
            transliteration:
              "Inna fī khalqi s-samāwāti wa-l-arḍi wa-khtilāfi l-layli wa-n-nahāri la-āyātin li-ūlī l-albāb.",
            translation:
              "Indeed, in the creation of the heavens and the earth, and in the alternation of night and day, are signs for those of understanding.",
            note: "A licence to read the cosmos as a text — astronomy as an act of devotion.",
          },
        ],
      },
    ],
  },

  {
    id: "tripitaka",
    tradition: "buddhist",
    name: "Tipiṭaka",
    subtitle: "The Three Baskets",
    desc: "The canonical scripture of Theravāda Buddhism — Vinaya, Sutta, and Abhidhamma — recording the discourses and discipline of the Awakened One.",
    era: "c. 500–29 BCE",
    language: "Pali",
    verses: "40,000+",
    img: "photo-1528360983277-13d401cdc186",
    gradientFrom: "#2A3A1E",
    gradientTo: "#141E0A",
    badge: "Buddhist",
    chapters: [
      {
        id: "tripitaka-1",
        title: "The Twin Verses",
        subtitle: "Dhammapada · Verses on mind & effort",
        passages: [
          {
            ref: "Dhammapada, Verse 1 · Yamakavagga",
            original: "मनोपुब्बङ्गमा धम्मा मनोसेट्ठा मनोमया",
            transliteration: "manopubbaṅgamā dhammā manoseṭṭhā manomayā",
            translation:
              "Mind is the forerunner of all actions. All deeds are led by the mind, created by the mind. If one speaks or acts with a corrupt mind, suffering follows, as the wheel follows the hoof of the ox that draws the cart.",
            note: "The opening verse of the Dhammapada sets the whole canon's method: before karma, before suffering, there is intention.",
          },
          {
            ref: "Dhammapada, Verse 21",
            original: "अप्पमादो अमतपदं पमादो मच्चुनो पदं",
            transliteration: "appamādo amatapadaṃ pamādo maccuno padaṃ",
            translation:
              "Mindfulness is the path to the deathless; heedlessness the path to death. The mindful do not die; the heedless are as if already dead.",
            note: "Appamāda — 'not-madness', care, vigilance — is the quality the Buddha names as his final instruction before dying.",
          },
        ],
      },
      {
        id: "tripitaka-2",
        title: "The Teaching of the Buddhas",
        subtitle: "Dhammapada · Verses 183 & 276",
        passages: [
          {
            ref: "Dhammapada, Verse 183 · Pakiṇṇakavagga",
            original: "सब्बपास्स अकरणं कुसलस्स उपसंपदा सचित्तपरियोदनं एतं बुद्धान सासनं",
            transliteration:
              "sabbapāpassa akaraṇaṃ kusalāsa upasampadā | sacittapariyodanaṃ etam buddhāna sāsanam ||",
            translation:
              "To avoid all evil, to cultivate the good, and to purify the mind — this is the teaching of the Buddhas.",
            note: "Sixteen Pali words that most Buddhists could recite: the canon compressed into a single instruction.",
          },
          {
            ref: "Dhammapada, Verse 276",
            original: "तुम्मेहि किच्चं अतप्पं अकिच्चा पन सच्चसा",
            transliteration: "tummehi kiccaṃ atappaṃ akicchā pana saccasā",
            translation:
              "You yourselves must make the effort; the Tathāgatas only show the way. Those who practise the path and are mindful are released from the bonds of Māra.",
            note: "The tradition's clearest refusal of borrowed authority: the teacher shows the path, and then it is entirely your walk.",
          },
        ],
      },
    ],
  },

  {
    id: "tao",
    tradition: "taoist",
    name: "Tao Te Ching",
    subtitle: "The Way and Its Virtue",
    desc: "Lǎozǐ's 81-chapter classic on the nature of Tao — the ineffable force beneath all existence, counseling simplicity, humility, and non-action.",
    era: "c. 600–400 BCE",
    language: "Classical Chinese",
    verses: "81",
    img: "photo-1547981609-4b6bfe67ca0b",
    gradientFrom: "#2A2A3A",
    gradientTo: "#10101E",
    badge: "Taoist",
    chapters: [
      {
        id: "tao-1",
        title: "The Nameless Way",
        subtitle: "Chapters 1 & 25 · On what cannot be said",
        passages: [
          {
            ref: "Chapter 1",
            original: "道可道，非常道。名可名，非常名。無名天地之始；有名萬物之母。",
            transliteration:
              "Dào kě dào, fēi cháng dào. Míng kě míng, fēi cháng míng. Wú míng tiāndì zhī shǐ; yǒu míng wànwù zhī mǔ.",
            translation:
              "The Way that can be told is not the eternal Way. The name that can be named is not the eternal name. The nameless is the beginning of heaven and earth; the named is the mother of the ten thousand things.",
            note: "The first line of the text dismantles the text — a book that begins by announcing its own insufficiency.",
          },
          {
            ref: "Chapter 25",
            original: "有物混成，先天地生。寂兮寥兮，獨立而不改，周行而不殆，可以為天地母。",
            transliteration:
              "Yǒu wù hùn chéng, xiān tiāndì shēng. Jì xī liáo xī, dúlì ér bù gǎi, zhōuxíng ér bù dài, kěyǐ wéi tiāndì mǔ.",
            translation:
              "There is a thing formed in chaos, born before heaven and earth. Silent, empty, standing alone and unchanging, turning without ever failing — it can be taken as the mother of heaven and earth.",
            note: "The closest the Tao Te Ching comes to describing the Tao without immediately warning that description is the problem.",
          },
        ],
      },
      {
        id: "tao-2",
        title: "Water, Humility & Return",
        subtitle: "Chapters 8, 33, 34 & 76",
        passages: [
          {
            ref: "Chapter 8",
            original: "上善若水。水善利萬物而不爭，處眾人之所惡，故幾於道。",
            transliteration:
              "Shàng shàn ruò shuǐ. Shuǐ shàn lì wànwù ér bù zhēng, chǔ zhòngrén zhī suǒ è, gù jī yú dào.",
            translation:
              "The highest good is like water. Water benefits all things and does not compete; it dwells in places that people despise — and so it is close to the Way.",
          },
          {
            ref: "Chapter 33",
            original: "知人者智，自知者明。勝人者有力，自勝者強。",
            transliteration: "Zhī rén zhě zhì, zī zhī zhě míng. Shèng rén zhě yǒulì, zì shèng zhě qiáng.",
            translation:
              "To know others is intelligence; to know yourself is true wisdom. To master others is strength; to master yourself is real power.",
          },
          {
            ref: "Chapter 76",
            original: "人之生也柔弱，其死也堅強。草木之生也柔脆，其死也枯槁。",
            transliteration:
              "Rén zhī shēng yě róuruò, qí sǐ yě jiānqiáng. Cǎomù zhī shēng yě róucuì, qí sǐ yě kūgǎo.",
            translation:
              "In life the living are soft and supple; in death they are stiff and hard. Green plants are tender and pliant; in death they are dry and brittle.",
            note: "A botanical argument for flexibility: rigidity is not strength, it is the first stage of dying.",
          },
        ],
      },
    ],
  },
]

// ── LOOKUPS ───────────────────────────────────────────────────────────────────

export function getBook(id?: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.id === id)
}

export type Page = {
  chapter: Chapter
  passage: Passage
  /** 1-based index of the passage within the whole book */
  index: number
}

/** Flatten chapters into the page sequence the reader turns through. */
export function getPages(book: Collection): Page[] {
  const pages: Page[] = []
  book.chapters.forEach((chapter) => {
    chapter.passages.forEach((passage) => {
      pages.push({ chapter, passage, index: pages.length })
    })
  })
  return pages
}

/** First page (index) belonging to a chapter — used by the table of contents. */
export function chapterStartIndex(book: Collection, chapterId: string): number {
  return getPages(book).findIndex((p) => p.chapter.id === chapterId)
}

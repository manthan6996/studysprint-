import type {
  DailyEducationalUpdates,
  PlatformContent,
  QuestionBankItem,
  SamplePaper,
  SscSubject,
} from '../types/ssc.ts';

export const OFFICIAL_BOARD_PORTALS = [
  {
    name: 'eBalbharati Official Textbooks',
    description: 'Download official free Maharashtra State Board Std 10 PDF textbooks in English, Marathi, and Hindi mediums.',
    url: 'https://books.ebalbharati.in/',
    badge: 'Official Textbooks',
  },
  {
    name: 'MSBSHSE Official Board Portal',
    description: 'Maharashtra State Board of Secondary & Higher Secondary Education official timetables, notifications, and SSC circulars.',
    url: 'https://www.mahahsscboard.in/',
    badge: 'Board Portal',
  },
  {
    name: 'SCERT Maharashtra Question Bank (Prashnapedhi)',
    description: 'Official State Council of Educational Research and Training Class 10 SSC practice question banks and solutions.',
    url: 'https://www.maa.ac.in/',
    badge: 'SCERT Question Bank',
  },
];

export const SSC_SUBJECTS_SEED: SscSubject[] = [
  {
    id: 'english',
    name: 'English',
    nameMr: 'इंग्रजी (Kumarbharati / Coursebook)',
    shortName: 'English',
    mediumNote: 'Kumarbharati (First Language) & Coursebook Grammar',
    boardCode: '03 / 17',
    totalMarks: 100,
    writtenMarks: 80,
    internalMarks: 20,
    accentColor: '#2563EB',
    description:
      'Prose, poetry appreciation, textual comprehension, grammar transformations, and formal writing skills prescribed by Balbharati Std 10.',
    chapters: [
      {
        id: 'eng-1',
        subjectId: 'english',
        number: 1,
        unit: 'Unit 1',
        title: '1.1 Where the Mind is Without Fear',
        titleMr: '१.१ व्हेअर द माइंड इज विदाऊट फिअर (रवींद्रनाथ टागोर)',
        difficulty: 'Easy',
        summary:
          'Rabindranath Tagore’s timeless prayer for an awakened India where citizens live with dignity, free knowledge, truthfulness, clear reasoning, and tireless striving toward perfection.',
        summaryMr:
          'रवींद्रनाथ टागोर यांची ही प्रार्थना अशा स्वतंत्र व जागरूक भारताचे स्वप्न पाहते जिथे ज्ञान सर्वांसाठी खुले असेल, सत्य व तर्कशुद्ध विचारसरणी असेल आणि समाज संकुचित भेदभावापासून मुक्त असेल.',
        keyPoints: [
          'Poet: Rabindranath Tagore (from Gitanjali).',
          'Rhyme scheme: Free verse (no regular rhyme scheme).',
          'Central theme: Freedom of thought, unity beyond narrow domestic walls, and rational progress.',
          'Figures of speech: Metaphor ("narrow domestic walls", "dreary desert sand of dead habit"), Personification ("tireless striving stretches its arms"), Alliteration.',
        ],
        keyPointsMr: [
          'कवी: रवींद्रनाथ टागोर (गीतांजली मधून).',
          'छंद: मुक्तछंद (Free verse).',
          'मुख्य आशय: भयमुक्त मन, ज्ञानाचे स्वातंत्र्य, सत्याची कास आणि अंधश्रद्धांपासून मुक्ती.',
          'अलंकार: Metaphor ("narrow domestic walls"), Alliteration आणि Personification.',
        ],
        textbookQA: [
          {
            question: 'What does the poet pray for in the poem "Where the Mind is Without Fear"?',
            answer:
              'The poet prays to God (the Father) that his country should awaken into a heaven of freedom where people are fearless, knowledgeable, truthful, hardworking, and guided by reason rather than blind habits.',
            marks: 2,
          },
          {
            question: 'What are "narrow domestic walls" in the poem?',
            answer:
              '"Narrow domestic walls" refers to artificial divisions among people based on caste, religion, creed, region, language, or social status that break the unity of the nation.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Write the critical appreciation of "Where the Mind is Without Fear" (5 marks).',
          'Explain the metaphor "dreary desert sand of dead habit".',
        ],
      },
      {
        id: 'eng-2',
        subjectId: 'english',
        number: 2,
        unit: 'Unit 1',
        title: "1.2 The Thief's Story",
        titleMr: "१.२ द थीफ्स स्टोरी (रस्किन बाँड)",
        difficulty: 'Easy',
        summary:
          'Ruskin Bond’s story about Hari Singh, a 15-year-old thief who befriends trusting writer Anil, steals his money, yet returns because Anil’s kindness and promise of education awaken his conscience.',
        summaryMr:
          'रस्किन बाँड यांच्या कथेत १५ वर्षांचा चोर हरी सिंग दयाळू लेखक अनिलचे पैसे चोरतो, पण अनिलचा विश्वास आणि शिक्षणाची संधी यामुळे त्याचे मन परिवर्तित होते व तो पैसे परत ठेवतो.',
        keyPoints: [
          'Author: Ruskin Bond; Narrator: Hari Singh (pseudonym).',
          'Theme: Trust, kindness, and education can transform even a hardened young thief.',
          'Turning point: Hari reaches the railway station but misses the Lucknow Express because he values learning to write whole sentences over quick stolen cash.',
        ],
        keyPointsMr: [
          'लेखक: रस्किन बाँड; निवेदक: हरी सिंग.',
          'मुख्य आशय: विश्वास आणि प्रेम एखाद्या व्यक्तीचे जीवन बदलू शकतात.',
          'महत्त्वाचा टप्पा: रेल्वे स्थानकावर पोहोचूनही शिक्षणाच्या ओढीने हरी परत येतो.',
        ],
        textbookQA: [
          {
            question: 'Why did Hari Singh feel uneasy after stealing Anil’s money?',
            answer:
              'Hari knew Anil would feel sad not about losing money, but because his trust was broken. Moreover, Hari realized that education under Anil could help him earn respect and much more than a few hundred rupees.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'How did Anil react when he found the wet notes in the morning?',
          'Sketch the character of Anil.',
        ],
      },
      {
        id: 'eng-3',
        subjectId: 'english',
        number: 3,
        unit: 'Unit 1',
        title: "1.4 All the World's a Stage",
        titleMr: "१.४ ऑल द वर्ल्ड्स अ स्टेज (विल्यम शेक्सपियर)",
        difficulty: 'Medium',
        summary:
          'From Shakespeare’s play "As You Like It", Jaques compares the world to a theatre stage and human life to seven distinct acts—from helpless infant to second childishness.',
        summaryMr:
          'विल्यम शेक्सपियर यांच्या "As You Like It" नाटकातील या कवितेत जगाची तुलना रंगमंचाशी करून मानवी आयुष्याच्या सात अवस्थांचे वर्णन केले आहे.',
        keyPoints: [
          'Poet: William Shakespeare (blank verse, iambic pentameter).',
          'Seven Stages: Infant → Schoolboy → Lover → Soldier → Justice → Pantaloon → Second childishness.',
          'Key Figures: Simile ("creeping like snail", "sighing like furnace"), Metaphor ("All the world’s a stage").',
        ],
        keyPointsMr: [
          'कवी: विल्यम शेक्सपियर.',
          'आयुष्याच्या सात अवस्था: बालपण, विद्यार्थी, प्रियकर, सैनिक, न्यायाधीश, वृद्धावस्था, दुसरे बालपण.',
          'अलंकार: Metaphor आणि Simile.',
        ],
        textbookQA: [
          {
            question: 'Name any four stages of human life described by Shakespeare.',
            answer:
              'The infant mewling and puking, the whining schoolboy, the soldier quick in quarrel seeking the bubble reputation, and the wise justice with a fair round belly.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Write the appreciation of the poem "All the World’s a Stage".',
          'Explain "seeking the bubble reputation even in the cannon’s mouth".',
        ],
      },
      {
        id: 'eng-4',
        subjectId: 'english',
        number: 4,
        unit: 'Unit 2',
        title: '2.3 Connecting the Dots',
        titleMr: '२.३ कनेक्टिंग द डॉट्स (स्टीव्ह जॉब्स)',
        difficulty: 'Medium',
        summary:
          'Steve Jobs’ famous Stanford Commencement Address sharing three life stories: connecting the dots (calligraphy inspiring Mac typography), love and loss (getting fired from Apple and founding NeXT/Pixar), and remembering mortality.',
        summaryMr:
          'स्टीव्ह जॉब्स यांच्या स्टॅनफोर्ड विद्यापीठातील भाषणातील तीन प्रेरणादायी अनुभव: डॉट्स जोडणे (कॅलिग्राफीचा मॅकवर उपयोग), प्रेम व नुकसान, आणि मृत्यूचे भान ठेवून ध्येयाचा पाठलाग करणे.',
        keyPoints: [
          'First story: You can only connect the dots looking backward, so trust curiosity and intuition.',
          'Second story: Love what you do; setbacks can clear the path for fresh creativity.',
          'Third story: "Stay Hungry. Stay Foolish."',
        ],
        keyPointsMr: [
          'पहिली कथा: भविष्याकडे पाहताना डॉट्स जोडता येत नाहीत, मागे वळून पाहिल्यावर अर्थ कळतो.',
          'दुसरी कथा: कामावर प्रेम करा, अपयशातून नवी सुरुवात होते.',
          'संदेश: "Stay Hungry. Stay Foolish."',
        ],
        textbookQA: [
          {
            question: 'How did Steve Jobs’ calligraphy class help him ten years later?',
            answer:
              'When designing the first Macintosh computer, Jobs applied what he learned about serif and sans-serif typefaces and proportional spacing, giving personal computers beautiful typography.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'What are the three stories Steve Jobs shared at Stanford?',
          'Explain the message "Stay Hungry, Stay Foolish".',
        ],
      },
      {
        id: 'eng-5',
        subjectId: 'english',
        number: 5,
        unit: 'Unit 3',
        title: '3.1 Night of the Scorpion',
        titleMr: '३.१ नाईट ऑफ द स्कॉर्पियन (निसीम एझेकिएल)',
        difficulty: 'Medium',
        summary:
          'Nissim Ezekiel’s moving poem recalling the rainy night his mother was stung by a scorpion, contrasting villagers’ superstitions and his rationalist father’s remedies with a mother’s selfless love.',
        summaryMr:
          'निसीम एझेकिएल यांच्या या कवितेत पावसाळी रात्री आईला विंचू चावल्याची घटना, गावकऱ्यांच्या अंधश्रद्धा, वडिलांचे तर्कशुद्ध प्रयत्न आणि शेवटी आईची निःस्वार्थ ममता यांचे हृदयस्पर्शी वर्णन आहे.',
        keyPoints: [
          'Poet: Nissim Ezekiel (Indian English poetry pioneer).',
          'Contrast: Villagers chant prayers & superstitions vs. father tries powders, herbs, and paraffin.',
          'Climax: After 20 hours, the mother simply thanks God that the scorpion picked her and spared her children.',
        ],
        keyPointsMr: [
          'कवी: निसीम एझेकिएल.',
          'आशय: गावकऱ्यांची अंधश्रद्धा विरुद्ध वडिलांची वैज्ञानिक वृत्ती आणि आईचे निस्सीम प्रेम.',
        ],
        textbookQA: [
          {
            question: 'Why did the villagers sit around the mother with candles and lanterns?',
            answer:
              'The villagers buzzed the name of God to paralyze the Evil One and believed that every movement the scorpion made would make its poison move in the mother’s blood.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Write the critical appreciation of "Night of the Scorpion".',
          'What does the ending line reveal about the mother’s character?',
        ],
      },
      {
        id: 'eng-6',
        subjectId: 'english',
        number: 6,
        unit: 'Unit 4',
        title: '4.3 World Heritage & Writing Skills / Grammar',
        titleMr: '४.३ जागतिक वारसा स्थळे आणि व्याकरण व लेखन कौशल्ये',
        difficulty: 'Hard',
        summary:
          'Explores UNESCO’s criteria for Cultural and Natural World Heritage Sites alongside SSC Grammar essentials: Clauses, Active/Passive Voice, Direct-Indirect Speech, Modals, Question Tags, and Formal Writing.',
        summaryMr:
          'युनेस्कोच्या जागतिक वारसा स्थळांचे महत्त्व व प्रकार, तसेच SSC परीक्षेसाठी आवश्यक व्याकरण (Clauses, Voice, Direct-Indirect Speech) आणि लेखन कौशल्ये.',
        keyPoints: [
          'UNESCO World Heritage Committee selects sites of outstanding universal value.',
          'Types: Cultural, Natural, and Mixed heritage sites (e.g., Ajanta & Ellora, Kaziranga).',
          'Grammar checklist: Change the Voice, Degree of Comparison, Remove "too", Not only... but also, Question Tags.',
        ],
        keyPointsMr: [
          'युनेस्कोचे सांस्कृतिक, नैसर्गिक व मिश्र जागतिक वारसा स्थळे.',
          'व्याकरण: Change the Voice, Clauses, Direct-Indirect Speech, आणि Question Tags.',
        ],
        textbookQA: [
          {
            question: 'What is the role of the World Heritage Committee?',
            answer:
              'The World Heritage Committee, consisting of representatives from 21 States Parties, chooses properties to be inscribed on the World Heritage List and monitors their conservation.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'How are World Heritage Sites selected and protected?',
          'Draft a Formal Letter requesting permission for an educational heritage tour.',
        ],
      },
    ],
  },
  {
    id: 'marathi',
    name: 'Marathi',
    nameMr: 'मराठी (अक्षरभारती)',
    shortName: 'Marathi',
    mediumNote: 'अक्षरभारती इयत्ता १० वी (SSC Balbharati)',
    boardCode: '02 / 16',
    totalMarks: 100,
    writtenMarks: 80,
    internalMarks: 20,
    accentColor: '#7C3AED',
    description:
      'अक्षरभारती इयत्ता १० वी मधील गद्य, पद्य, स्थूलवाचन, भाषाभ्यास (समास, शब्दसिद्धी, वाक्यप्रचार) आणि उपयोजित लेखन.',
    chapters: [
      {
        id: 'mar-1',
        subjectId: 'marathi',
        number: 1,
        title: '२. बोलतो मराठी',
        titleMr: '२. बोलतो मराठी (डॉ. नीलिमा गुंडी)',
        difficulty: 'Easy',
        summary:
          'Dr. Nilima Gundi explores the richness, beauty, and flexibility of the Marathi language—highlighting idioms, root meanings, pronunciation nuances, and respectful everyday usage.',
        summaryMr:
          'डॉ. नीलिमा गुंडी यांनी मराठी भाषेचे सौंदर्य, शब्दांचे मूळ अर्थ, वाक्यप्रचारांची श्रीमंती आणि भाषेचा अचूक व समृद्ध वापर कसा करावा हे रंजक उदाहरणांतून सांगितले आहे.',
        keyPoints: [
          'लेखिका: डॉ. नीलिमा गुंडी.',
          'भाषेतील सूक्ष्म फरक: "आकळेना" विरुद्ध "कळेना", वाक्प्रचारांमधील मर्म.',
          'व्युत्पत्ती कोशाचे महत्त्व व मराठी शब्दांची घडण.',
        ],
        keyPointsMr: [
          'लेखिका: डॉ. नीलिमा गुंडी.',
          'मराठी भाषेतील शब्दांचे विविध अर्थच्छटा व वाक्प्रचारांचे सौंदर्य.',
          'अशुद्ध व चुकीच्या वापराऐवजी योग्य शब्दप्रयोग करण्याची सवय.',
        ],
        textbookQA: [
          {
            question: 'मराठी भाषा समृद्ध होण्यासाठी लेखिकेने कोणते उपाय सुचवले आहेत?',
            answer:
              'आपण दररोज विविध शब्दकोश व व्युत्पत्ती कोश पाहावेत, शब्दांचे मूळ अर्थ समजून घ्यावेत आणि भाषेतील वाक्प्रचार व म्हणींचा योग्य वापर करावा.',
            marks: 2,
          },
        ],
        importantQuestions: [
          '‘मराठी भाषेची श्रीमंती’ पाठाच्या आधारे स्पष्ट करा.',
          '‘कोश’ अभ्यासण्याचे फायदे लिहा.',
        ],
      },
      {
        id: 'mar-2',
        subjectId: 'marathi',
        number: 2,
        title: '३. आजी : कुटुंबाचं आगळ',
        titleMr: '३. आजी : कुटुंबाचं आगळ (महेंद्र कदम)',
        difficulty: 'Easy',
        summary:
          'Mahendra Kadam portrays a rural joint family held together by a strong, loving grandmother ("Aaji")—the protective latch ("Aagal") of the entire household.',
        summaryMr:
          'महेंद्र कदम यांच्या या पाठात ग्रामीण एकत्र कुटुंबपद्धतीचा आधारस्तंभ असलेली आजी, ढाळजमधील वातावरण आणि कुटुंबाला एकत्र बांधून ठेवणारा तिचा प्रेमळ पण कणखर स्वभाव रेखाटला आहे.',
        keyPoints: [
          'लेखक: महेंद्र कदम.',
          'प्रतीक: "आगळ" म्हणजे दार बंद ठेवण्याचा मजबूत अडसर—कुटुंबाचे रक्षण करणारी आजी.',
          'ग्रामीण संस्कृती, शेती, खेळ आणि मायेचा ओलावा.',
        ],
        keyPointsMr: [
          'लेखक: महेंद्र कदम.',
          'आगळ हे आजीच्या कणखर व सुरक्षित नेतृत्वाचे प्रतीक आहे.',
          'ग्रामीण जीवन, ढाळज आणि एकत्र कुटुंबातील नातेसंबंध.',
        ],
        textbookQA: [
          {
            question: 'आजीला ‘कुटुंबाचं आगळ’ का म्हटले आहे?',
            answer:
              'ज्याप्रमाणे वाड्याच्या दरवाजाचे ‘आगळ’ घराला सुरक्षित ठेवते, त्याचप्रमाणे आजी संपूर्ण एकत्र कुटुंबाला शिस्तीने, प्रेमाने व आधाराने एकत्र बांधून व सुरक्षित ठेवते.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'पाठातील आजीचे शब्दचित्र रेखाटा.',
          'ढाळजमधील दुपारचे वर्णन तुमच्या शब्दांत लिहा.',
        ],
      },
      {
        id: 'mar-3',
        subjectId: 'marathi',
        number: 3,
        title: '४. उत्तमलक्षण (संतकाव्य)',
        titleMr: '४. उत्तमलक्षण (संत रामदास)',
        difficulty: 'Medium',
        summary:
          'Sant Ramdas outlines the qualities of an ideal, virtuous person—emphasizing discernment, humility, truth, hard work, avoiding gossip, and continuous learning.',
        summaryMr:
          'संत रामदासांनी या काव्यरचनेत आदर्श व सद्गुणी व्यक्तीची लक्षणे सांगितली आहेत: सत्यवचन, निंदा न करणे, आळस त्यागणे, विवेकबुद्धी आणि सतत ज्ञान संपादन करणे.',
        keyPoints: [
          'कवी: संत रामदास (दासबोध मधून).',
          'काय करावे: सत्याचा मार्ग स्वीकारावा, अपकीर्ती टाळावी, जनहित जपावे.',
          'काय टाळावे: व्यर्थ बडबड, मत्सर, आळस, आणि तोंडाळपणा.',
        ],
        keyPointsMr: [
          'कवी: समर्थ रामदास (दासबोध).',
          'आदर्श व्यक्तिमत्त्वाचे निकष आणि नैतिक मूल्यांची शिकवण.',
        ],
        textbookQA: [
          {
            question: 'संत रामदासांनी उत्तम व्यक्तीची कोणती लक्षणे सांगितली आहेत?',
            answer:
              'सत्य बोलावे, दुसऱ्यांची निंदा करू नये, आळस सोडून कष्ट करावेत, कोणत्याही गोष्टीचा अतिरेक टाळावा आणि नेहमी विवेकाने वागावे.',
            marks: 2,
          },
        ],
        importantQuestions: [
          '‘उत्तमलक्षण’ कवितेचे रसग्रहण करा.',
          '‘आळस हा माणसाचा शत्रू आहे’ या विचाराचे कवितेच्या आधारे स्पष्टीकरण द्या.',
        ],
      },
      {
        id: 'mar-4',
        subjectId: 'marathi',
        number: 4,
        title: '६. वस्तू (कविता)',
        titleMr: '६. वस्तू (द. भा. धामणस्कर)',
        difficulty: 'Medium',
        summary:
          'D. B. Dhamankar personifies everyday objects, reminding us that lifeless objects hold our memories and affection and deserve gentle care and respect.',
        summaryMr:
          'द. भा. धामणस्कर यांनी या मुक्तछंद कवितेत निर्जीव वस्तूंनाही भावना असतात अशी कल्पना करून आपण वस्तूंची निगा, आदर आणि जपणूक कशी करावी हे सांगितले आहे.',
        keyPoints: [
          'कवी: द. भा. धामणस्कर (मुक्तछंद).',
          'मुख्य विचार: वस्तूंना जीव नसला तरी त्या आपल्या आठवणी जपतात; त्यांचा वापर स्नेहाने करावा.',
        ],
        keyPointsMr: [
          'कवी: द. भा. धामणस्कर.',
          'वस्तूंविषयी कृतज्ञता व संवेदनशील दृष्टीकोन.',
        ],
        textbookQA: [
          {
            question: 'वस्तूंना जपून ठेवावे असे कवी का म्हणतो?',
            answer:
              'वस्तू आपली सेवा करतात आणि त्यांच्याशी आपल्या आयुष्यातील अनेक आठवणी जोडलेल्या असतात; त्यामुळे त्यांचा मान राखून त्यांची काळजी घ्यावी.',
            marks: 2,
          },
        ],
        importantQuestions: [
          '‘वस्तू’ कवितेतील कवीचा मानवी दृष्टिकोन स्पष्ट करा.',
        ],
      },
      {
        id: 'mar-5',
        subjectId: 'marathi',
        number: 5,
        title: '११. गोष्ट अरुणिमाची & १५. खोद आणखी थोडेसे',
        titleMr: '११. गोष्ट अरुणिमाची व १५. खोद आणखी थोडेसे',
        difficulty: 'Medium',
        summary:
          'Inspiring journey of Arunima Sinha—the first female amputee to climb Mount Everest—paired with Asavari Kakade’s poem encouraging perseverance until success is reached.',
        summaryMr:
          'अपघातात पाय गमावूनही एव्हरेस्ट शिखर सर करणाऱ्या अरुणिमा सिन्हा यांची जिद्द आणि आसावरी काकडे यांच्या ‘खोद आणखी थोडेसे’ कवितेतील चिकाटीचा संदेश.',
        keyPoints: [
          'अरुणिमा सिन्हा: अपंगत्वावर मात करून एव्हरेस्ट सर करण्याची असामान्य जिद्द.',
          'कवयित्री आसावरी काकडे: ‘खोद आणखी थोडेसे’ — निराश न होता प्रयत्न सुरू ठेवण्याचा संदेश.',
        ],
        keyPointsMr: [
          'जिद्द, आत्मविश्वास आणि सकारात्मक प्रयत्न यामुळे अशक्य गोष्टही शक्य होते.',
        ],
        textbookQA: [
          {
            question: '‘खोद आणखी थोडेसे’ कवितेतून कवयित्री कोणता संदेश देतात?',
            answer:
              'प्रयत्नांत थोडीच कसर राहिलेली असते तेव्हा धीर सोडू नये; अजून थोडा प्रयत्न केला तर यशाचा झरा नक्की सापडतो.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'अरुणिमा सिन्हा यांच्या ध्येयवेड्या प्रवासातून मिळणारी प्रेरणा लिहा.',
          'व्याकरण: समास (अव्ययीभाव, तत्पुरुष, द्वंद्व, बहुव्रीही) उदाहरणांसह ओळखा.',
        ],
      },
    ],
  },
  {
    id: 'hindi',
    name: 'Hindi',
    nameMr: 'हिंदी (लोकभारती)',
    shortName: 'Hindi',
    mediumNote: 'लोकभारती कक्षा १० वी (SSC Balbharati)',
    boardCode: '04 / 15',
    totalMarks: 100,
    writtenMarks: 80,
    internalMarks: 20,
    accentColor: '#0EA5E9',
    description:
      'लोकभारती कक्षा १० वी के गद्य, पद्य, पूरक पठन, व्याकरण (अव्यय, संधि, समास, मुहावरे) और उपयोजित लेखन।',
    chapters: [
      {
        id: 'hin-1',
        subjectId: 'hindi',
        number: 1,
        title: '१. भारत महिमा (कविता)',
        titleMr: '१. भारत महिमा (जयशंकर प्रसाद)',
        difficulty: 'Easy',
        summary:
          'Jaishankar Prasad’s poem celebrating India’s glorious heritage of knowledge, compassion, bravery, hospitality, and peaceful harmony with the world.',
        summaryMr:
          'जयशंकर प्रसाद यांच्या या कवितेत भारताच्या प्राचीन ज्ञानपरंपरेचा, दया-करुणेचा, शौर्याचा आणि विश्वबंधुत्वाचा गौरव केला आहे.',
        keyPoints: [
          'कवि: जयशंकर प्रसाद.',
          'भारत ने विश्व को ज्ञान, शांति, अहिंसा और आतिथ्य सत्कार का संदेश दिया।',
        ],
        keyPointsMr: [
          'कवी: जयशंकर प्रसाद.',
          'भारताची उज्ज्वल सांस्कृतिक व ज्ञान परंपरा.',
        ],
        textbookQA: [
          {
            question: 'कवि ने भारतवर्ष को किन गुणों का प्रतीक बताया है?',
            answer:
              'कवि ने भारत को ज्ञान के उदय, शांति, दानशीलता, अतिथि देवो भव की भावना और सत्य-अहिंसा का प्रतीक बताया है।',
            marks: 2,
          },
        ],
        importantQuestions: [
          '‘भारत महिमा’ कविता का सरल अर्थ अपने शब्दों में लिखिए।',
        ],
      },
      {
        id: 'hin-2',
        subjectId: 'hindi',
        number: 2,
        title: '२. लक्ष्मी & ३. वाह रे ! हमदर्द',
        titleMr: '२. लक्ष्मी व ३. वाह रे ! हमदर्द',
        difficulty: 'Easy',
        summary:
          'Guruprasad’s touching story "Lakshmi" highlighting compassion toward animals, and Ghanshyam Agrawal’s humorous satire "Wah Re! Hamdard" on well-wishers visiting hospital patients.',
        summaryMr:
          'गुरुपचन सिंह यांच्या ‘लक्ष्मी’ कथेत प्राणिप्रेमाची भावना आहे, तर घनश्याम अग्रवाल यांच्या ‘वाह रे ! हमदर्द’ या व्यंग्य निबंधात रुग्णालयात भेटायला येणाऱ्यांवर विनोदी भाष्य केले आहे.',
        keyPoints: [
          'लक्ष्मी: करामात अली और रहमान की गाय लक्ष्मी के प्रति मूक प्राणी-प्रेम।',
          'वाह रे ! हमदर्द: दुर्घटना के बाद अस्पताल में मिलने आने वालों पर हास्य-व्यंग्य।',
        ],
        keyPointsMr: [
          'मुक्या प्राण्यांवरील प्रेम आणि औपचारिक भेटींवरील खुसखुशीत विनोद.',
        ],
        textbookQA: [
          {
            question: 'करामति अली ने लक्ष्मी को गोशाला में क्यों भेजा?',
            answer:
              'आर्थिक तंगी और उचित देखभाल न हो पाने के कारण करामात अली ने सोचा कि गोशाला में लक्ष्मी को अच्छा चारा और सेवा मिलेगी।',
            marks: 2,
          },
        ],
        importantQuestions: [
          'अस्पताल में मिलने आने वाले लोगों की कौन-सी बातें लेखक को परेशान करती थीं?',
        ],
      },
      {
        id: 'hin-3',
        subjectId: 'hindi',
        number: 3,
        title: '४. मन (हाइकु) & ९. रीढ़ की हड्डी',
        titleMr: '४. मन (हाइकु) व ९. रीढ़ की हड्डी',
        difficulty: 'Medium',
        summary:
          'Vikas Parihar’s Japanese 5-7-5 Haiku poems on inner strength and optimism, paired with Jagdishchandra Mathur’s one-act play "Reedh Ki Haddi" criticizing dowry and celebrating women’s education.',
        summaryMr:
          'विकास परिहार यांच्या हायकू कविता आणि जगदीशचंद्र माथुर यांच्या ‘रीढ़ की हड्डी’ एकांकिकेतून स्त्री-शिक्षणाचे महत्त्व व हुंडा प्रथेचा विरोध मांडला आहे.',
        keyPoints: [
          'हाइकु: ५ + ७ + ५ = १७ वर्णों की जापानी काव्य विधा।',
          'रीढ़ की हड्डी: उमा का आत्मविश्वास, दहेज प्रथा और पाखंड पर करारा प्रहार।',
        ],
        keyPointsMr: [
          'हायकू रचना प्रकार व स्त्री-सन्मानाचा संदेश देणारी एकांकिका.',
        ],
        textbookQA: [
          {
            question: '‘रीढ़ की हड्डी’ एकांकी का मुख्य उद्देश्य क्या है?',
            answer:
              'समाज में व्याप्त दहेज प्रथा, लड़के-लड़की में भेदभाव और रूढ़िवादिता का विरोध कर स्त्री-शिक्षा व आत्मसम्मान का समर्थन करना।',
            marks: 2,
          },
        ],
        importantQuestions: [
          'उमा के चरित्र की प्रमुख विशेषताएँ लिखिए।',
          '‘मन’ पाठ के किन्हीं दो हाइकु का भावार्थ लिखिए।',
        ],
      },
      {
        id: 'hin-4',
        subjectId: 'hindi',
        number: 4,
        title: 'दूसरी इकाई: ५. ईमानदारी की प्रतिमूर्ति & व्याकरण',
        titleMr: '५. ईमानदारी की प्रतिमूर्ति व व्याकरण',
        difficulty: 'Medium',
        summary:
          'Reminiscences of Lal Bahadur Shastri’s simplicity and honesty by Sunil Shastri, along with SSC Hindi grammar essentials: Sandhi, Samas, Avyay, Kaal Parivartan, and Muhavare.',
        summaryMr:
          'लाल बहादुर शास्त्रीजींच्या साधेपणा व प्रामाणिकपणाचे प्रसंग आणि SSC हिंदी व्याकरण (संधी, समास, अव्यय, काल परिवर्तन व लेखन).',
        keyPoints: [
          'लाल बहादुर शास्त्री जी ने सरकारी गाड़ी का निजी उपयोग करने पर तुरंत पैसे जमा किए।',
          'व्याकरण: स्वर/व्यंजन/विसर्ग संधि, अव्यय के भेद, क्रिया के भेद, काल परिवर्तन।',
        ],
        keyPointsMr: [
          'साधी राहणी व उच्च विचारसरणीचे प्रतीक लालबहादूर शास्त्री.',
        ],
        textbookQA: [
          {
            question: 'शास्त्री जी ने निजी काम के लिए सरकारी कार के उपयोग पर क्या किया?',
            answer:
              'उन्होंने ड्राइवर से निजी उपयोग के किलोमीटर लिखवाकर उतने पैसे सरकारी खजाने में जमा करवा दिए।',
            marks: 2,
          },
        ],
        importantQuestions: [
          'शास्त्री जी के जीवन से हमें क्या प्रेरणा मिलती है?',
          'औपचारिक पत्र और वृत्तांत लेखन का अभ्यास कीजिए।',
        ],
      },
    ],
  },
  {
    id: 'maths-1',
    name: 'Mathematics Part 1 – Algebra',
    nameMr: 'गणित भाग १ – बीजगणित',
    shortName: 'Maths 1 (Algebra)',
    mediumNote: 'Maharashtra SSC Balbharati Mathematics Part I',
    boardCode: '71A',
    totalMarks: 50,
    writtenMarks: 40,
    internalMarks: 10,
    accentColor: '#4F46E5',
    description:
      'Linear equations, quadratic equations, arithmetic progressions, GST financial planning, probability, and statistics with step-by-step formulas.',
    chapters: [
      {
        id: 'm1-1',
        subjectId: 'maths-1',
        number: 1,
        title: '1. Linear Equations in Two Variables',
        titleMr: '१. दोन चलांतील रेषीय समीकरणे',
        difficulty: 'Medium',
        summary:
          'An equation of the form ax + by + c = 0 (a, b ≠ 0) represents a straight line. Solved via elimination, substitution, graphical method, and Cramer’s rule (determinants).',
        summaryMr:
          'ax + by + c = 0 या स्वरूपातील समीकरण दोन चलांतील रेषीय समीकरण असते. निश्चयक पद्धत (Cramer’s Rule) आणि आलेख पद्धतीने ही समीकरणे सोडवतात.',
        keyPoints: [
          'Determinant |[a, b], [c, d]| = ad − bc.',
          'Cramer’s Rule: x = Dx / D and y = Dy / D (provided D ≠ 0).',
          'Reducible equations: Substitute 1/x = m, 1/y = n to convert into linear equations.',
        ],
        keyPointsMr: [
          'निश्चयक किंमत: ad − bc.',
          'क्रेमरची पद्धत: x = Dx / D आणि y = Dy / D (D ≠ 0).',
          'दोन रेषांच्या छेदनबिंदूचे निर्देशक ही त्या समीकरणांची उकल असते.',
        ],
        textbookQA: [
          {
            question: 'Find the value of determinant |[5, 3], [-7, 0]|.',
            answer:
              'Value = (5 × 0) − (3 × (−7)) = 0 − (−21) = 21.',
            marks: 2,
          },
          {
            question: 'If 15x + 17y = 21 and 17x + 15y = 11, find x + y.',
            answer:
              'Adding both equations: 32x + 32y = 32 ⇒ x + y = 1.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Solve simultaneous equations using Cramer’s rule (3 marks).',
          'Word problems on two-digit numbers, boat upstream/downstream, and ages (4 marks).',
        ],
      },
      {
        id: 'm1-2',
        subjectId: 'maths-1',
        number: 2,
        title: '2. Quadratic Equations',
        titleMr: '२. वर्गसमीकरणे',
        difficulty: 'Medium',
        summary:
          'Standard form ax² + bx + c = 0 (a ≠ 0). Covers factorization, completing the square, quadratic formula, discriminant Δ = b² − 4ac, and relation between roots α, β.',
        summaryMr:
          'ax² + bx + c = 0 हे वर्गसमीकरणाचे सामान्य रूप आहे. अवयव पद्धत, पूर्ण वर्ग पद्धत, सूत्र पद्धत आणि विवेचक Δ = b² − 4ac यांचा अभ्यास.',
        keyPoints: [
          'Formula: x = (−b ± √(b² − 4ac)) / (2a).',
          'Nature of roots: Δ > 0 (real & unequal), Δ = 0 (real & equal), Δ < 0 (not real).',
          'α + β = −b/a and α·β = c/a; equation from roots: x² − (α + β)x + αβ = 0.',
        ],
        keyPointsMr: [
          'सूत्र: x = (−b ± √(b² − 4ac)) / (2a).',
          'मुळांचे स्वरूप: Δ = 0 असल्यास मुळे वास्तव व समान; Δ > 0 असल्यास वास्तव व असमान.',
          'α + β = −b/a आणि α·β = c/a.',
        ],
        textbookQA: [
          {
            question: 'Find the discriminant of x² + 7x − 1 = 0 and state the nature of roots.',
            answer:
              'Here a = 1, b = 7, c = −1. Δ = b² − 4ac = 7² − 4(1)(−1) = 49 + 4 = 53 > 0. Hence roots are real and unequal.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Find k if the roots of kx(x − 2) + 6 = 0 are real and equal.',
          'Solve using formula method: 5x² + 13x + 8 = 0.',
        ],
      },
      {
        id: 'm1-3',
        subjectId: 'maths-1',
        number: 3,
        title: '3. Arithmetic Progression',
        titleMr: '३. अंकगणिती श्रेढी',
        difficulty: 'Easy',
        summary:
          'Sequences where consecutive terms have a constant common difference d. Includes nth term formula tn and sum of first n terms Sn.',
        summaryMr:
          'ज्या क्रमिकातील दोन क्रमागत पदांमधील फरक (d) स्थिर असतो तिला अंकगणिती श्रेढी म्हणतात.',
        keyPoints: [
          'nth term: tn = a + (n − 1)d.',
          'Sum of n terms: Sn = (n/2)[2a + (n − 1)d] or Sn = (n/2)(t1 + tn).',
          'Three consecutive terms in A.P. can be assumed as (a − d), a, (a + d).',
        ],
        keyPointsMr: [
          'n वे पद: tn = a + (n − 1)d.',
          'पहिल्या n पदांची बेरीज: Sn = (n/2)[2a + (n − 1)d].',
        ],
        textbookQA: [
          {
            question: 'Find the 19th term of the A.P. 7, 13, 19, 25, ...',
            answer:
              'a = 7, d = 13 − 7 = 6. t19 = a + (19 − 1)d = 7 + 18 × 6 = 7 + 108 = 115.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Find the sum of all even natural numbers from 1 to 350.',
          'Find four consecutive terms in an A.P. whose sum is 12.',
        ],
      },
      {
        id: 'm1-4',
        subjectId: 'maths-1',
        number: 4,
        title: '4. Financial Planning',
        titleMr: '४. अर्थनियोजन',
        difficulty: 'Medium',
        summary:
          'Practical GST (Goods and Services Tax) calculations—CGST, SGST, Input Tax Credit (ITC), tax invoice—and introduction to shares, dividends, mutual funds, and brokerage.',
        summaryMr:
          'वस्तू व सेवा कर (GST), CGST व SGST, इनपुट टॅक्स क्रेडिट (ITC) आणि शेअर्स, लाभांश व म्युच्युअल फंडांची ओळख.',
        keyPoints: [
          'CGST = SGST = GST Rate / 2.',
          'GST Payable = Output Tax − Input Tax Credit (ITC).',
          'Market Value (MV) vs Face Value (FV); Dividend is always calculated on FV.',
        ],
        keyPointsMr: [
          'CGST = SGST = GST दराच्या निम्मा.',
          'देय GST = आउटपुट टॅक्स − इनपुट टॅक्स क्रेडिट (ITC).',
          'लाभांश (Dividend) नेहमी दर्शनी किमतीवर (FV) मोजला जातो.',
        ],
        textbookQA: [
          {
            question: 'If CGST on a medicine is 6%, what is the rate of SGST and total GST?',
            answer:
              'SGST rate equals CGST rate = 6%. Total GST rate = 6% + 6% = 12%.',
            marks: 1,
          },
        ],
        importantQuestions: [
          'Calculate GST payable for a trader chain with Input Tax Credit.',
          'Find Rate of Return when shares of FV ₹100 are bought at MV ₹120 with 15% dividend.',
        ],
      },
      {
        id: 'm1-5',
        subjectId: 'maths-1',
        number: 5,
        title: '5. Probability',
        titleMr: '५. संभाव्यता',
        difficulty: 'Easy',
        summary:
          'Random experiments (coins, dice, playing cards), sample space S, event A, and computing probability P(A) = n(A) / n(S).',
        summaryMr:
          'यादृच्छिक प्रयोग (नाणी, फासे, पत्ते), नमुना अवकाश S आणि घटना A ची संभाव्यता P(A) = n(A) / n(S).',
        keyPoints: [
          '0 ≤ P(A) ≤ 1 always.',
          'Two coins: n(S) = 4; Three coins: n(S) = 8; Two dice: n(S) = 36; Deck of cards: n(S) = 52.',
        ],
        keyPointsMr: [
          'संभाव्यता नेहमी ० ते १ दरम्यान असते.',
          'दोन फासे: n(S) = ३६; पत्त्यांचा कॅट: n(S) = ५२.',
        ],
        textbookQA: [
          {
            question: 'Two dice are rolled simultaneously. Find the probability that the sum of digits on upper faces is at least 10.',
            answer:
              'n(S) = 36. Event A (sum ≥ 10) = {(4,6),(5,5),(5,6),(6,4),(6,5),(6,6)}, so n(A) = 6. P(A) = 6/36 = 1/6.',
            marks: 3,
          },
        ],
        importantQuestions: [
          'A card is drawn at random from a pack of 52 cards; find probability of a face card or spade.',
        ],
      },
      {
        id: 'm1-6',
        subjectId: 'maths-1',
        number: 6,
        title: '6. Statistics',
        titleMr: '६. सांख्यिकी',
        difficulty: 'Hard',
        summary:
          'Measures of central tendency for grouped data (Mean by Direct, Assumed Mean, Step Deviation; Median; Mode) and graphical representation (Histogram, Frequency Polygon, Pie Diagram).',
        summaryMr:
          'वर्गीकृत सामग्रीसाठी मध्य (Direct, Assumed Mean, Step Deviation), मध्यक (Median), बहुलक (Mode) तसेच स्तंभालेख, वारंवारता बहुभुज आणि वृत्तालेख.',
        keyPoints: [
          'Direct Mean x̄ = Σ(fi · xi) / Σfi.',
          'Median = L + [(N/2 − cf) / f] × h.',
          'Mode = L + [(f1 − f0) / (2f1 − f0 − f2)] × h.',
          'Pie chart central angle θ = (Component value / Total value) × 360°.',
        ],
        keyPointsMr: [
          'मध्यक सूत्र: L + [(N/2 − cf) / f] × h.',
          'बहुलक सूत्र: L + [(f1 − f0) / (2f1 − f0 − f2)] × h.',
          'वृत्तालेखाचा केंद्रीय कोन = (घटकाची किंमत / एकूण किंमत) × ३६०°.',
        ],
        textbookQA: [
          {
            question: 'If Σfi·di = 108 and Σfi = 100 with assumed mean A = 25, find the mean.',
            answer:
              'd̄ = Σfi·di / Σfi = 108 / 100 = 1.08. Mean x̄ = A + d̄ = 25 + 1.08 = 26.08.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Calculate Mean by Step Deviation method and Median from a grouped frequency table.',
          'Draw a Histogram and Frequency Polygon or Pie Diagram from given survey data.',
        ],
      },
    ],
  },
  {
    id: 'maths-2',
    name: 'Mathematics Part 2 – Geometry',
    nameMr: 'गणित भाग २ – भूमिती',
    shortName: 'Maths 2 (Geometry)',
    mediumNote: 'Maharashtra SSC Balbharati Mathematics Part II',
    boardCode: '71B',
    totalMarks: 50,
    writtenMarks: 40,
    internalMarks: 10,
    accentColor: '#0284C7',
    description:
      'Similarity theorems, Pythagoras theorem, circle properties, constructions, coordinate geometry, trigonometry identities, and 3D mensuration.',
    chapters: [
      {
        id: 'm2-1',
        subjectId: 'maths-2',
        number: 1,
        title: '1. Similarity',
        titleMr: '१. समरूपता',
        difficulty: 'Medium',
        summary:
          'Ratio of areas of two triangles, Basic Proportionality Theorem (BPT), Angle Bisector Theorem, Similarity tests (AAA, SAS, SSS), and Areas of Similar Triangles theorem.',
        summaryMr:
          'दोन त्रिकोणांच्या क्षेत्रफळांचे गुणोत्तर, प्रमाणाचे मूलभूत प्रमेय (BPT), कोनदुभाजकाचे प्रमेय आणि समरूप त्रिकोणांच्या क्षेत्रफळांचे प्रमेय.',
        keyPoints: [
          'Basic Proportionality Theorem (BPT): Line parallel to one side divides the other two sides in the same ratio.',
          'If ΔABC ~ ΔPQR, then A(ΔABC) / A(ΔPQR) = AB² / PQ² = BC² / QR² = AC² / PR².',
        ],
        keyPointsMr: [
          'प्रमाणाचे मूलभूत प्रमेय (BPT) व त्याचा व्यत्यास.',
          'समरूप त्रिकोणांच्या क्षेत्रफळांचे गुणोत्तर हे त्यांच्या संगत बाजूंच्या वर्गांच्या गुणोत्तराइतके असते.',
        ],
        textbookQA: [
          {
            question: 'If ΔABC ~ ΔPQR with AB : PQ = 3 : 5, find A(ΔABC) : A(ΔPQR).',
            answer:
              'By Theorem of Areas of Similar Triangles: A(ΔABC) / A(ΔPQR) = AB² / PQ² = 3² / 5² = 9 / 25.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Prove Basic Proportionality Theorem (BPT) (3–4 marks).',
          'Prove Theorem of Areas of Similar Triangles.',
        ],
      },
      {
        id: 'm2-2',
        subjectId: 'maths-2',
        number: 2,
        title: '2. Pythagoras Theorem',
        titleMr: '२. पायथागोरसचे प्रमेय',
        difficulty: 'Medium',
        summary:
          'Pythagorean triplets, similarity of right triangles, Geometric Mean theorem, Pythagoras theorem and its converse, plus Apollonius theorem.',
        summaryMr:
          'पायथागोरसची त्रिकुटे, भूमितीय मध्याचे प्रमेय, पायथागोरसचे प्रमेय व व्यत्यास आणि अपोलोनियसचे प्रमेय.',
        keyPoints: [
          'In 30°–60°–90° triangle: side opp 30° = (1/2) × hyp; side opp 60° = (√3/2) × hyp.',
          'In 45°–45°–90° triangle: side opp 45° = (1/√2) × hyp.',
          'Geometric mean: QS² = PS × SR; Apollonius: AB² + AC² = 2AM² + 2BM².',
        ],
        keyPointsMr: [
          '३०°-६०°-९०° व ४५°-४५°-९०° त्रिकोणाचे प्रमेय.',
          'अपोलोनियसचे प्रमेय: AB² + AC² = 2AM² + 2BM².',
        ],
        textbookQA: [
          {
            question: 'Find the diagonal of a square whose side is 10 cm.',
            answer:
              'Diagonal = √2 × side = 10√2 cm.',
            marks: 1,
          },
        ],
        importantQuestions: [
          'Prove Pythagoras Theorem using similarity of right-angled triangles.',
          'Solve numericals using Apollonius theorem.',
        ],
      },
      {
        id: 'm2-3',
        subjectId: 'maths-2',
        number: 3,
        title: '3. Circle',
        titleMr: '३. वर्तुळ',
        difficulty: 'Hard',
        summary:
          'Tangent theorem, tangent segments theorem, touching circles, inscribed angle theorem, cyclic quadrilateral theorem, and theorem of angle between tangent and secant.',
        summaryMr:
          'स्पर्शिका-त्रिज्या प्रमेय, स्पर्शिकाखंडांचे प्रमेय, अंतर्लिखित कोनाचे प्रमेय आणि चक्रीय चौकोनाचे प्रमेय.',
        keyPoints: [
          'Tangent segments drawn from an external point to a circle are congruent.',
          'Opposite angles of a cyclic quadrilateral are supplementary (sum = 180°).',
          'Inscribed angle = (1/2) × measure of intercepted arc; angle in a semicircle = 90°.',
        ],
        keyPointsMr: [
          'बाह्यबिंदूतून वर्तुळाला काढलेले स्पर्शिकाखंड एकरूप असतात.',
          'चक्रीय चौकोनाचे संमुख कोन परस्परांचे पूरक असतात (बेरीज १८०°).',
        ],
        textbookQA: [
          {
            question: 'In cyclic □ABCD, if ∠A = 75°, find ∠C.',
            answer:
              'Opposite angles of a cyclic quadrilateral are supplementary: ∠A + ∠C = 180° ⇒ ∠C = 180° − 75° = 105°.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Prove Cyclic Quadrilateral Theorem (3 marks).',
          'Prove Tangent Segments Theorem (3 marks).',
        ],
      },
      {
        id: 'm2-4',
        subjectId: 'maths-2',
        number: 4,
        title: '4. Geometric Constructions',
        titleMr: '४. भौमितिक रचना',
        difficulty: 'Easy',
        summary:
          'Constructing similar triangles (with shared vertex or separate vertices) and constructing tangents to a circle with or without using the centre.',
        summaryMr:
          'समरूप त्रिकोण काढणे आणि केंद्राचा वापर करून किंवा केंद्राचा वापर न करता वर्तुळाला स्पर्शिका काढणे.',
        keyPoints: [
          'Constructing ΔABC ~ ΔPQR when ratio is given (e.g. 4:5 or 7:4).',
          'Tangent at a point on circle without using centre uses Alternate Segment Theorem.',
        ],
        keyPointsMr: [
          'दिलेल्या गुणोत्तरानुसार समरूप त्रिकोण रचना व वर्तुळ स्पर्शिका रचना.',
        ],
        textbookQA: [
          {
            question: 'How many tangents can be drawn to a circle from a point outside the circle?',
            answer:
              'Exactly two tangents can be drawn from a point lying outside the circle.',
            marks: 1,
          },
        ],
        importantQuestions: [
          'Draw a circle of radius 3.4 cm and construct tangents from a point 7.2 cm away from the centre.',
        ],
      },
      {
        id: 'm2-5',
        subjectId: 'maths-2',
        number: 5,
        title: '5. Co-ordinate Geometry',
        titleMr: '५. निर्देशांक भूमिती',
        difficulty: 'Medium',
        summary:
          'Distance formula, section formula, midpoint formula, centroid formula of a triangle, and slope of a line.',
        summaryMr:
          'अंतराचे सूत्र, विभाजनाचे सूत्र, मध्यबिंदूचे सूत्र, मध्यगासंपाताचे सूत्र आणि रेषेचा चढ.',
        keyPoints: [
          'Distance = √[(x2 − x1)² + (y2 − y1)²].',
          'Section formula: x = (mx2 + nx1)/(m + n), y = (my2 + ny1)/(m + n).',
          'Slope m = (y2 − y1)/(x2 − x1) = tan θ.',
        ],
        keyPointsMr: [
          'अंतराचे सूत्र: √[(x2 − x1)² + (y2 − y1)²].',
          'रेषेचा चढ m = (y2 − y1)/(x2 − x1) = tan θ.',
        ],
        textbookQA: [
          {
            question: 'Find the distance between A(2, 3) and B(4, 1).',
            answer:
              'AB = √[(4 − 2)² + (1 − 3)²] = √[4 + 4] = √8 = 2√2 units.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Check whether given points are collinear using distance or slope formula.',
        ],
      },
      {
        id: 'm2-6',
        subjectId: 'maths-2',
        number: 6,
        title: '6. Trigonometry',
        titleMr: '६. त्रिकोणमिती',
        difficulty: 'Hard',
        summary:
          'Fundamental trigonometric identities (sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ, 1 + cot²θ = cosec²θ), proving identities, and heights and distances.',
        summaryMr:
          'त्रिकोणमितीय नित्यसमानता (sin²θ + cos²θ = 1) सिद्ध करणे आणि उंची व अंतरावरील शाब्दिक उदाहरणे.',
        keyPoints: [
          'sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.',
          'Angle of elevation (looking up) and Angle of depression (looking down).',
        ],
        keyPointsMr: [
          'उन्नत कोन आणि अवनत कोन यांचा वापर करून उंची व अंतर काढणे.',
        ],
        textbookQA: [
          {
            question: 'If sin θ = 7/25, find cos θ using trigonometric identity.',
            answer:
              'cos²θ = 1 − sin²θ = 1 − (49/625) = 576/625 ⇒ cos θ = 24/25.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Prove: √[(1 − sin θ)/(1 + sin θ)] = sec θ − tan θ.',
        ],
      },
      {
        id: 'm2-7',
        subjectId: 'maths-2',
        number: 7,
        title: '7. Mensuration',
        titleMr: '७. महत्त्वमापन',
        difficulty: 'Hard',
        summary:
          'Surface areas and volumes of cone, sphere, hemisphere, frustum of a cone, plus length of arc and area of sector/segment of a circle.',
        summaryMr:
          'शंकू, गोल, अर्धगोल, शंकूछेद (Frustum) यांचे पृष्ठफळ व घनफळ तसेच वर्तुळपाकळी व वर्तुळखंडाचे क्षेत्रफळ.',
        keyPoints: [
          'Sector Area = (θ/360) × πr²; Arc Length l = (θ/360) × 2πr.',
          'Cone slant height l = √(r² + h²); Volume = (1/3)πr²h.',
          'Frustum Volume = (1/3)πh(r1² + r2² + r1r2).',
        ],
        keyPointsMr: [
          'वर्तुळपाकळीचे क्षेत्रफळ = (θ/360) × πr².',
          'शंकूचे घनफळ = (1/3)πr²h; शंकूछेदाचे घनफळ = (1/3)πh(r1² + r2² + r1r2).',
        ],
        textbookQA: [
          {
            question: 'Find the volume of a sphere of radius 7 cm (π = 22/7).',
            answer:
              'Volume = (4/3)πr³ = (4/3) × (22/7) × 7 × 7 × 7 = 1437.33 cm³.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Solve numericals on Frustum of a cone (bucket problems) and Sector area.',
        ],
      },
    ],
  },
  {
    id: 'science-1',
    name: 'Science and Technology Part 1',
    nameMr: 'विज्ञान आणि तंत्रज्ञान भाग १',
    shortName: 'Science 1',
    mediumNote: 'Physics & Chemistry — Balbharati Std 10',
    boardCode: '72A',
    totalMarks: 50,
    writtenMarks: 40,
    internalMarks: 10,
    accentColor: '#059669',
    description:
      'Gravitation, periodic classification, chemical reactions, electricity, heat, light refraction, lenses, metallurgy, carbon compounds, and space missions.',
    chapters: [
      {
        id: 's1-1',
        subjectId: 'science-1',
        number: 1,
        title: '1. Gravitation',
        titleMr: '१. गुरुत्वाकर्षण',
        difficulty: 'Medium',
        summary:
          'Kepler’s three laws of planetary motion, Newton’s Universal Law of Gravitation, acceleration due to gravity (g), free fall, and escape velocity.',
        summaryMr:
          'केप्लरचे ग्रहीय गतीचे नियम, न्यूटनचा वैश्विक गुरुत्वाकर्षणाचा नियम, गुरुत्व त्वरण (g), मुक्त पतन आणि मुक्ती वेग.',
        keyPoints: [
          'F = G·(m1·m2)/r², where G = 6.67 × 10⁻¹¹ N·m²/kg².',
          'g = GM/R² ≈ 9.8 m/s² on Earth’s surface (decreases with height & depth; max at poles).',
          'Escape velocity v_esc = √(2GM/R) ≈ 11.2 km/s on Earth.',
        ],
        keyPointsMr: [
          'F = G·(m1·m2)/r²; G = 6.67 × 10⁻¹¹ N·m²/kg².',
          'पृथ्वीपृष्ठावर g ≈ 9.8 m/s² आणि मुक्ती वेग ≈ 11.2 km/s.',
        ],
        textbookQA: [
          {
            question: 'Distinguish between Mass and Weight.',
            answer:
              'Mass is the amount of matter in an object (kg, scalar, constant everywhere). Weight is the gravitational force acting on it (W = mg, Newton, vector, varies with g).',
            marks: 2,
          },
        ],
        importantQuestions: [
          'State Kepler’s three laws of planetary motion.',
          'Explain why value of g is zero at the centre of the Earth.',
        ],
      },
      {
        id: 's1-2',
        subjectId: 'science-1',
        number: 2,
        title: '2. Periodic Classification of Elements',
        titleMr: '२. मूलद्रव्यांचे आवर्ती वर्गीकरण',
        difficulty: 'Medium',
        summary:
          'Dobereiner’s triads, Newlands’ octaves, Mendeleev’s periodic table, Modern Periodic Law (atomic number), s/p/d/f blocks, and periodic trends (valency, atomic size, metallic character).',
        summaryMr:
          'डोबेरायनरची त्रिके, न्यूलँड्सचा अष्टक नियम, मेंडेलीव्हची आवर्तसारणी आणि आधुनिक आवर्तसारणीतील कल.',
        keyPoints: [
          'Modern Periodic Law: Properties of elements are a periodic function of their atomic numbers.',
          '7 horizontal periods and 18 vertical groups.',
          'Atomic radius decreases left-to-right across a period and increases down a group.',
        ],
        keyPointsMr: [
          'आधुनिक आवर्ती नियम: मूलद्रव्यांचे गुणधर्म हे त्यांच्या अणुअंकाचे आवर्तीफल असतात.',
          'आवर्तात डावीकडून उजवीकडे जाताना अणुत्रिज्या कमी होते.',
        ],
        textbookQA: [
          {
            question: 'State merits of Mendeleev’s periodic table.',
            answer:
              'Mendeleev left vacant spaces for undiscovered elements (eka-boron, eka-aluminium, eka-silicon), corrected atomic masses like Beryllium, and later accommodated Noble gases in a zero group without disturbing existing positions.',
            marks: 3,
          },
        ],
        importantQuestions: [
          'Explain periodic trends in atomic size and metallic/non-metallic character.',
        ],
      },
      {
        id: 's1-3',
        subjectId: 'science-1',
        number: 3,
        title: '3. Chemical Reactions and Equations',
        titleMr: '३. रासायनिक अभिक्रिया व समीकरणे',
        difficulty: 'Easy',
        summary:
          'Balancing chemical equations, types of reactions (combination, decomposition, displacement, double displacement), endothermic/exothermic, oxidation-reduction (redox), corrosion, and rancidity.',
        summaryMr:
          'रासायनिक समीकरणे संतुलित करणे, अभिक्रियांचे प्रकार, ऑक्सिडीकरण व क्षपण (Redox), क्षरण आणि खवटपणा.',
        keyPoints: [
          'Oxidation = gain of oxygen / loss of hydrogen / loss of electrons.',
          'Reduction = loss of oxygen / gain of hydrogen / gain of electrons.',
          'Rust formula: Fe₂O₃·H₂O; Rancidity is prevented using antioxidants or airtight containers.',
        ],
        keyPointsMr: [
          'ऑक्सिडीकरण: ऑक्सिजन मिळवणे किंवा इलेक्ट्रॉन गमावणे.',
          'क्षरण रोखण्यासाठी गॅल्व्हनायझिंग किंवा रंग देणे वापरतात.',
        ],
        textbookQA: [
          {
            question: 'Identify the type of reaction: CuSO4(aq) + Fe(s) → FeSO4(aq) + Cu(s).',
            answer:
              'It is a Displacement reaction because more reactive iron (Fe) displaces copper (Cu) from copper sulphate solution.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Explain oxidation and reduction with balanced chemical equations.',
        ],
      },
      {
        id: 's1-4',
        subjectId: 'science-1',
        number: 4,
        title: '4. Effects of Electric Current',
        titleMr: '४. विद्युतधारेचे परिणाम',
        difficulty: 'Hard',
        summary:
          'Joule’s law of heating, electric fuse, right-hand thumb rule, Fleming’s left-hand rule (DC motor) and right-hand rule (AC/DC generator), and electromagnetic induction.',
        summaryMr:
          'जूलचा उष्णता नियम, वितळतार (Fuse), फ्लेमिंगचे डाव्या व उजव्या हाताचे नियम, विद्युत चलित्र व जनित्र.',
        keyPoints: [
          'Heat H = I²Rt; Electric Power P = V·I = I²R = V²/R.',
          '1 kWh (1 unit) = 3.6 × 10⁶ Joules.',
          'Electric motor converts electrical energy → mechanical energy; Generator converts mechanical → electrical.',
        ],
        keyPointsMr: [
          'उष्णता H = I²Rt; 1 kWh = 3.6 × 10⁶ जूल.',
          'विद्युत चलित्र (Motor) आणि विद्युत जनित्र (Generator) यांचे कार्य व रचना.',
        ],
        textbookQA: [
          {
            question: 'Why is tungsten used to make the filament of an electric bulb?',
            answer:
              'Tungsten has a very high melting point (nearly 3422°C), so it can become white hot and emit bright light without melting when current passes through it.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Explain construction and working of an Electric Motor with diagram.',
          'State Fleming’s Left-Hand Rule and Right-Hand Rule.',
        ],
      },
      {
        id: 's1-5',
        subjectId: 'science-1',
        number: 5,
        title: '5. Heat',
        titleMr: '५. उष्णता',
        difficulty: 'Medium',
        summary:
          'Latent heat of fusion and vaporization, regelation, anomalous behaviour of water (Hope’s apparatus, survival of aquatic life in cold regions), dew point, humidity, and specific heat capacity.',
        summaryMr:
          'अप्रकट उष्मा, पुनर्हिमायन, पाण्याचे असंगत आचरण (होपचे उपकरण), दवबिंदू, आर्द्रता आणि विशिष्ट उष्माधारकता.',
        keyPoints: [
          'Water shows anomalous behaviour between 0°C and 4°C (maximum density at 4°C).',
          'Heat exchanged Q = m · c · ΔT.',
        ],
        keyPointsMr: [
          'पाण्याचे असंगत आचरण ०°C ते ४°C दरम्यान दिसून येते; ४°C ला घनता सर्वाधिक असते.',
        ],
        textbookQA: [
          {
            question: 'How do aquatic animals survive in cold regions when lakes freeze on top?',
            answer:
              'Due to the anomalous behaviour of water, ice forms only on the top surface (below 4°C it floats) while water at the bottom remains at 4°C, keeping aquatic life alive.',
            marks: 3,
          },
        ],
        importantQuestions: [
          'Explain Hope’s apparatus experiment with temperature-time graph.',
        ],
      },
      {
        id: 's1-6',
        subjectId: 'science-1',
        number: 6,
        title: '6. Refraction of Light & 7. Lenses',
        titleMr: '६. प्रकाशाचे अपवर्तन व ७. भिंगे व त्यांचे उपयोग',
        difficulty: 'Hard',
        summary:
          'Laws of refraction, Snell’s law, dispersion of light, rainbow formation, convex & concave lenses, lens formula, magnification, human eye defects (myopia, hypermetropia, presbyopia) and correction.',
        summaryMr:
          'स्नेलचा नियम, प्रकाशाचे अपस्करण, बहिर्वक्र व अंतर्वक्र भिंग, भिंगाचे सूत्र, मानवी डोळ्यातील दृष्टीदोष (निकटदृष्टिता, दूरदृष्टिता) व त्यांचे निराकरण.',
        keyPoints: [
          'Snell’s Law: sin i / sin r = n (refractive index).',
          'Lens formula: 1/f = 1/v − 1/u; Power P = 1/f (in metres), unit Dioptre (D).',
          'Myopia (nearsightedness) corrected by Concave lens; Hypermetropia (farsightedness) corrected by Convex lens.',
        ],
        keyPointsMr: [
          'भिंग सूत्र: 1/f = 1/v − 1/u; भिंगाची शक्ती P = 1/f (डायऑप्टर).',
          'निकटदृष्टिता (Myopia) → अंतर्वक्र भिंग; दूरदृष्टिता (Hypermetropia) → बहिर्वक्र भिंग.',
        ],
        textbookQA: [
          {
            question: 'Calculate the power of a convex lens of focal length 25 cm.',
            answer:
              'f = +25 cm = +0.25 m. Power P = 1 / f = 1 / 0.25 = +4 D.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Explain Myopia and Hypermetropia with ray diagrams and corrective lenses.',
          'Draw ray diagrams for image formation by a convex lens.',
        ],
      },
      {
        id: 's1-7',
        subjectId: 'science-1',
        number: 8,
        title: '8. Metallurgy, 9. Carbon Compounds & 10. Space Missions',
        titleMr: '८. धातुविज्ञान, ९. कार्बनी संयुगे व १०. अवकाश मोहिमा',
        difficulty: 'Medium',
        summary:
          'Reactivity series & extraction of Aluminium (Bayer’s & Hall-Heroult process), functional groups & IUPAC nomenclature of carbon compounds, plus ISRO satellites, orbits (LEO, MEO, HEO), and escape velocity.',
        summaryMr:
          'अॅल्युमिनियमचे निष्कर्षण, कार्बनी संयुगांचे IUPAC नामकरण, आणि कृत्रिम उपग्रह, कक्षेचे प्रकार (LEO, MEO, HEO) व अवकाश मोहिमा.',
        keyPoints: [
          'Alumina extraction: Bayer’s process (concentration of bauxite) → Hall-Heroult electrolytic reduction.',
          'Alkanes: CnH2n+2; Alkenes: CnH2n; Alkynes: CnH2n−2.',
          'High Earth Orbit (HEO ≥ 35,780 km) holds geostationary satellites; LEO = 180–2000 km.',
        ],
        keyPointsMr: [
          'बॉक्साइटपासून अॅल्युमिनियम मिळवण्यासाठी बायरची व हॉल-हेरॉल्ट पद्धती.',
          'भूस्थिर उपग्रहांची कक्षा (HEO) ३५,७८० किमी उंचीवर असते.',
        ],
        textbookQA: [
          {
            question: 'Why are geostationary satellites not useful for studies of polar regions?',
            answer:
              'Geostationary satellites orbit directly above the equator in the equatorial plane, so they cannot observe polar regions properly.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Describe the electrolytic reduction of alumina with labelled diagram.',
          'Write IUPAC names and structural formulas for ethanol, ethanoic acid, and propanone.',
        ],
      },
    ],
  },
  {
    id: 'science-2',
    name: 'Science and Technology Part 2',
    nameMr: 'विज्ञान आणि तंत्रज्ञान भाग २',
    shortName: 'Science 2',
    mediumNote: 'Biology & Environment — Balbharati Std 10',
    boardCode: '72B',
    totalMarks: 50,
    writtenMarks: 40,
    internalMarks: 10,
    accentColor: '#16A34A',
    description:
      'Heredity and evolution, cellular respiration & cell division, reproduction, environmental conservation, green energy, animal classification, microbiology, and biotechnology.',
    chapters: [
      {
        id: 's2-1',
        subjectId: 'science-2',
        number: 1,
        title: '1. Heredity and Evolution',
        titleMr: '१. आनुवंशिकता व उत्क्रांती',
        difficulty: 'Medium',
        summary:
          'Central dogma (Transcription, Translation, Translocation), mutation, Darwin’s theory of natural selection, Lamarckism, and anatomical/paleontological/embryological evidences of evolution.',
        summaryMr:
          'प्रथिन संश्लेषण (प्रतिलेखन, भाषांतरण, स्थानांतरण), उत्परिवर्तन, डार्विनचा नैसर्गिक निवडीचा सिद्धांत आणि उत्क्रांतीचे पुरावे.',
        keyPoints: [
          'Transcription: DNA → mRNA; Translation: mRNA → polypeptide chain via tRNA anticodons.',
          'Evidences: Morphological, Anatomical (homologous bones), Vestigial organs (appendix, wisdom teeth), Paleontological (carbon dating), Embryological.',
        ],
        keyPointsMr: [
          'DNA वरून mRNA तयार होणे म्हणजे प्रतिलेखन (Transcription).',
          'उत्क्रांतीचे पुरावे: बाह्यरूपी, शरीरशास्त्रीय, अवशेषांगे, जीवाश्म व भ्रूणविज्ञान.',
        ],
        textbookQA: [
          {
            question: 'What are vestigial organs? Give two human examples.',
            answer:
              'Degenerated or underdeveloped useless organs of organisms are called vestigial organs. Examples in humans: appendix, tailbone (coccyx), wisdom teeth, and ear muscles.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Explain Darwin’s theory of Natural Selection and its objections.',
          'Describe the process of protein synthesis (transcription & translation).',
        ],
      },
      {
        id: 's2-2',
        subjectId: 'science-2',
        number: 2,
        title: '2. Life Processes in Living Organisms Part – 1',
        titleMr: '२. सजीवांतील जीवनप्रक्रिया भाग १',
        difficulty: 'Hard',
        summary:
          'Aerobic respiration (Glycolysis, Krebs cycle, Electron Transfer Chain yielding 38 ATP), anaerobic respiration (fermentation), and cell division (Mitosis vs Meiosis).',
        summaryMr:
          'ऑक्सिश्वसन (ग्लायकोलायसीस, क्रेब्ज चक्र, ETC — ३८ ATP), विनॉक्सिश्वसन आणि पेशी विभाजन (सूत्री व अर्धसूत्री विभाजन).',
        keyPoints: [
          'Glycolysis occurs in cytoplasm (glucose → 2 pyruvic acid); Krebs cycle occurs in mitochondria.',
          'Mitosis produces 2 diploid daughter cells (growth & repair); Meiosis produces 4 haploid gametes.',
        ],
        keyPointsMr: [
          'ग्लायकोलायसीस पेशीद्रव्यात तर क्रेब्ज चक्र तंतुकणिकेत (Mitochondria) घडते.',
          'सूत्री विभाजनातून २ द्विगुणित तर अर्धसूत्री विभाजनातून ४ एकगुणित पेशी तयार होतात.',
        ],
        textbookQA: [
          {
            question: 'Why is ATP called the energy currency of the cell?',
            answer:
              'ATP (Adenosine Triphosphate) stores energy in its phosphate bonds and releases energy immediately whenever cellular work is needed.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Distinguish between Mitosis and Meiosis.',
          'Explain Glycolysis and Krebs cycle.',
        ],
      },
      {
        id: 's2-3',
        subjectId: 'science-2',
        number: 3,
        title: '3. Life Processes in Living Organisms Part – 2',
        titleMr: '३. सजीवांतील जीवनप्रक्रिया भाग २',
        difficulty: 'Medium',
        summary:
          'Asexual reproduction (fission, budding, fragmentation, regeneration, vegetative propagation), sexual reproduction in flowering plants (double fertilization), human reproductive system, IVF, and twins.',
        summaryMr:
          'अलैंगिक प्रजनन, सपुष्प वनस्पतींमधील दुहेरी फलन, मानवी प्रजनन संस्था, IVF व जुळ्यांचे प्रकार.',
        keyPoints: [
          'Flower essential whorls: Androecium (male) and Gynoecium (female).',
          'Double fertilization: One male gamete + egg → zygote; Second male gamete + 2 polar nuclei → endosperm.',
        ],
        keyPointsMr: [
          'फुलातील आवश्यक मंडळे: पुमंग (नर) आणि जायांग (मादी).',
          'दुहेरी फलन: युग्मनज (2n) आणि भ्रूणपोष (3n) तयार होतात.',
        ],
        textbookQA: [
          {
            question: 'What is double fertilization in flowering plants?',
            answer:
              'Of the two male gametes entering the embryo sac, one fuses with the egg cell to form the diploid zygote while the other fuses with two polar nuclei to form the triploid endosperm.',
            marks: 3,
          },
        ],
        importantQuestions: [
          'Draw a neat labelled diagram of a flower or human male/female reproductive system.',
        ],
      },
      {
        id: 's2-4',
        subjectId: 'science-2',
        number: 4,
        title: '4. Environmental Management & 5. Towards Green Energy',
        titleMr: '४. पर्यावरणीय व्यवस्थापन व ५. हरित ऊर्जेच्या दिशेने',
        difficulty: 'Easy',
        summary:
          'Ecosystem biodiversity, endangered species conservation, Wildlife Protection Act 1972, plus comparison of thermal/nuclear power plants with green energy (hydroelectric, wind, solar photovoltaic & solar thermal).',
        summaryMr:
          'परिसंस्था व जैवविविधता संवर्धन, वन्यजीव संरक्षण कायदा १९७२ आणि हरित ऊर्जा (जलविद्युत, पवन व सौर ऊर्जा).',
        keyPoints: [
          'Jadav Payeng ("Forest Man of India") created Molai Kathoni forest in Assam.',
          'Photovoltaic cells convert solar energy directly into DC electrical energy using silicon semiconductors.',
        ],
        keyPointsMr: [
          'जादव मोलाई पायेंग यांनी आसाममध्ये १,३६० एकरवर जंगल निर्माण केले.',
          'सौर घट सौर ऊर्जेचे थेट दिष्ट विद्युत ऊर्जेत (DC) रूपांतर करतात.',
        ],
        textbookQA: [
          {
            question: 'Why is solar energy called green energy?',
            answer:
              'Generating electricity from solar radiation does not burn fossil fuels, emits no greenhouse gases or smoke, and relies on an inexhaustible natural source.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Explain the role of an individual in environmental conservation.',
          'Explain the working of a hydroelectric or wind energy power plant.',
        ],
      },
      {
        id: 's2-5',
        subjectId: 'science-2',
        number: 6,
        title: '6. Animal Classification, 7. Microbiology & 8. Biotechnology',
        titleMr: '६. प्राण्यांचे वर्गीकरण, ७. सूक्ष्मजीवशास्त्र व ८. जैवतंत्रज्ञान',
        difficulty: 'Hard',
        summary:
          'Criteria of animal classification (symmetry, coelom, germ layers), Non-chordates & Chordates, industrial microbiology (probiotics, antibiotics, bio-fuels), stem cells, GM crops, and DNA fingerprinting.',
        summaryMr:
          'प्राण्यांच्या वर्गीकरणाचे आधारभूत मुद्दे, असंपृष्ठरज्जू व संपृष्ठरज्जू प्राणी, सूक्ष्मजीवशास्त्र, मूलपेशी (Stem cells) आणि जैवतंत्रज्ञानाचे उपयोग.',
        keyPoints: [
          '10 Phyla of Non-Chordates (Porifera to Echinodermata) and Phylum Chordata (Urochordata, Cephalochordata, Vertebrata).',
          'Lactobacillus converts milk lactose to lactic acid (yoghurt); Saccharomyces cerevisiae is used in bread & ethanol.',
          'Stem cells: Pluripotent cells useful in regenerative therapy and organ transplantation.',
        ],
        keyPointsMr: [
          'दही तयार करण्यासाठी लॅक्टोबॅसिलाय जीवाणू वापरतात.',
          'मूलपेशींचा उपयोग पुनरुज्जीवन उपचारांत व अवयव प्रत्यारोपणात होतो.',
        ],
        textbookQA: [
          {
            question: 'State any four uses of Biotechnology in agriculture.',
            answer:
              'Hybrid seeds, Genetically Modified (GM) crops such as Bt Cotton and Golden Rice, biofertilizers like Rhizobium/Azotobacter, and tissue culture for rapid disease-free propagation.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Write characteristics of Phylum Arthropoda / Class Mammalia.',
          'Explain uses of stem cells and DNA fingerprinting.',
        ],
      },
      {
        id: 's2-6',
        subjectId: 'science-2',
        number: 9,
        title: '9. Social Health & 10. Disaster Management',
        titleMr: '९. सामाजिक आरोग्य व १०. आपत्ती व्यवस्थापन',
        difficulty: 'Easy',
        summary:
          'Factors affecting social health (stress, addictions, cyber crimes), stress management strategies, types of disasters, disaster management cycle, mock drills, and first aid.',
        summaryMr:
          'सामाजिक आरोग्यावर परिणाम करणारे घटक (ताणतणाव, व्यसनाधीनता, सायबर गुन्हे) आणि आपत्ती व्यवस्थापनाची उद्दिष्टे, अभिरूप सराव (Mock Drill) व प्रथमोपचार.',
        keyPoints: [
          'Cyber safety: Never share PIN/OTP or personal images with unknown sources; IT Act 2000.',
          'Mock drills test alertness, coordination, and evacuation speed during emergencies.',
        ],
        keyPointsMr: [
          'सायबर गुन्हे रोखण्यासाठी वैयक्तिक माहिती व पासवर्ड गोपनीय ठेवणे आवश्यक आहे.',
          'आपत्ती व्यवस्थापनासाठी सज्जता, प्रतिसाद व पुनर्वसन महत्त्वाचे असते.',
        ],
        textbookQA: [
          {
            question: 'What are the objectives of a Mock Drill?',
            answer:
              'To evaluate emergency response readiness, improve coordination among disaster control departments, identify gaps in rescue plans, and train citizens to evacuate calmly without panic.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Suggest ways to overcome mental stress and reduce mobile addiction.',
        ],
      },
    ],
  },
  {
    id: 'history-polsci',
    name: 'History and Political Science',
    nameMr: 'इतिहास व राज्यशास्त्र',
    shortName: 'History & Pol. Sci.',
    mediumNote: 'Applied History & Indian Democracy — Balbharati Std 10',
    boardCode: '73A',
    totalMarks: 50,
    writtenMarks: 40,
    internalMarks: 10,
    accentColor: '#D97706',
    description:
      'Historiography traditions, applied history, Indian arts, mass media, tourism & heritage management, alongside Indian Constitution, elections, parties, and democracy.',
    chapters: [
      {
        id: 'his-1',
        subjectId: 'history-polsci',
        number: 1,
        title: '1. Historiography : Development in the West & 2. Indian Tradition',
        titleMr: '१. इतिहासलेखन : पाश्चात्त्य परंपरा व २. भारतीय परंपरा',
        difficulty: 'Medium',
        summary:
          'Critical methods of historiography from Herodotus, Voltaire, Hegel, Karl Marx, and Annales School to ancient Indian inscriptions, Ziauddin Barani, Bakhar literature, Colonial, Nationalist, and Subaltern history.',
        summaryMr:
          'हेरोडोटस, व्हॉल्टेअर, कार्ल मार्क्स, अॅनाल्स प्रणाली ते भारतीय शिलालेख, बखर वाङ्मय, राष्ट्रवादी व वंचितांचा इतिहास (Subaltern).',
        keyPoints: [
          'Voltaire: Father of modern historiography (emphasized social traditions, trade, economy).',
          'Karl Marx: History is the story of class struggle (Das Kapital).',
          'Ranajit Guha popularized Subaltern historiography in India; Tarabai Shinde wrote "Stripurush Tulana".',
        ],
        keyPointsMr: [
          'व्हॉल्टेअर यांना आधुनिक इतिहासलेखनाचे जनक मानतात.',
          'रणजित गुहा यांनी वंचितांच्या इतिहासलेखनात महत्त्वाची भूमिका बजावली.',
        ],
        textbookQA: [
          {
            question: 'What is Feminist Historiography?',
            answer:
              'Restructuring historical writing from the perspective of women, highlighting their contributions and rethinking their historical roles (pioneered by Simone de Beauvoir and Indian thinkers like Tarabai Shinde & Pandita Ramabai).',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Explain Karl Marx’s Class Theory of History.',
          'Write short notes on Annales School and Bakhar literature.',
        ],
      },
      {
        id: 'his-2',
        subjectId: 'history-polsci',
        number: 3,
        title: '3. Applied History & 9. Heritage Management',
        titleMr: '३. उपयोजित इतिहास व ९. ऐतिहासिक ठेव्यांचे जतन',
        difficulty: 'Easy',
        summary:
          'How historical knowledge informs present-day policy, museums, archives, libraries, and conservation of tangible (monuments, manuscripts) and intangible cultural heritage.',
        summaryMr:
          'वर्तमानकाळातील नियोजनासाठी इतिहासाचा उपयोग, संग्रहालय, अभिलेखागार आणि मूर्त व अमूर्त सांस्कृतिक वारशाचे जतन.',
        keyPoints: [
          'National Archives of India is located in New Delhi.',
          'Louvre Museum (Paris) & British Museum (London); Chhatrapati Shivaji Maharaj Vastusangrahalay (Mumbai).',
        ],
        keyPointsMr: [
          'भारताचे राष्ट्रीय अभिलेखागार नवी दिल्ली येथे आहे.',
          'मूर्त वारसा (वास्तू, शिलालेख) व अमूर्त वारसा (परंपरा, लोकगीते).',
        ],
        textbookQA: [
          {
            question: 'Why is it essential to preserve historical heritage?',
            answer:
              'Heritage inspires future generations, preserves cultural identity, supports historical research, and generates employment through tourism.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Differentiate between Tangible and Intangible Cultural Heritage.',
        ],
      },
      {
        id: 'his-3',
        subjectId: 'history-polsci',
        number: 4,
        title: '4. Indian Arts, 5. Mass Media, 7. Sports & 8. Tourism',
        titleMr: '४. भारतीय कला, ५. प्रसारमाध्यमे, ७. खेळ व ८. पर्यटन',
        difficulty: 'Easy',
        summary:
          'Folk and classical styles (Warli painting, Maratha paintings, Hemadpanti temples), history of Indian newspapers (Bengal Gazette, Darpan, Kesari), sports literature, and types of tourism.',
        summaryMr:
          'वारली चित्रकला, हेमाडपंती स्थापत्य, भारतीय वृत्तपत्रे (बेंगाल गॅझेट, दर्पण, केसरी), खेळ व पर्यटनाचे प्रकार.',
        keyPoints: [
          'Balshastri Jambhekar started "Darpan" (1832) — the first Marathi newspaper.',
          'James Augustus Hickey started "Bengal Gazette" (1780) — India’s first English newspaper.',
          'Major Dhyan Chand’s birthday (29 August) is celebrated as National Sports Day in India.',
        ],
        keyPointsMr: [
          'बाळशास्त्री जांभेकर यांनी १८३२ मध्ये ‘दर्पण’ हे पहिले मराठी वृत्तपत्र सुरू केले.',
          '२९ ऑगस्ट हा मेजर ध्यानचंद यांचा जन्मदिवस राष्ट्रीय क्रीडा दिन म्हणून साजरा केला जातो.',
        ],
        textbookQA: [
          {
            question: 'What are the characteristics of Warli painting?',
            answer:
              'Warli painting uses simple geometric shapes (circles, triangles, squares) drawn with white rice paste on mud walls depicting daily rural life, farming, and folk dances.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Write a note on the contribution of Balshastri Jambhekar to Marathi journalism.',
        ],
      },
      {
        id: 'pol-1',
        subjectId: 'history-polsci',
        number: 5,
        title: 'Political Science: 1. Constitution, 2. Elections & 3. Political Parties',
        titleMr: 'राज्यशास्त्र: १. संविधान, २. निवडणूक प्रक्रिया व ३. राजकीय पक्ष',
        difficulty: 'Medium',
        summary:
          'India’s constitutional journey (RTI 2005, 73rd/74th Amendments, voting age reduced from 21 to 18), role of the Election Commission of India (Article 324), EVM, Code of Conduct, and National vs Regional parties.',
        summaryMr:
          'भारतीय संविधानाची वाटचाल (माहितीचा अधिकार २००५, ७३/७४ वी घटनादुरुस्ती), निवडणूक आयोग (कलम ३२४), आचारसंहिता आणि राष्ट्रीय व प्रादेशिक पक्ष.',
        keyPoints: [
          'Voting age was lowered from 21 to 18 by the 61st Constitutional Amendment.',
          '73rd & 74th Amendments reserved 33% seats for women in local self-government bodies (50% in Maharashtra).',
          'Election Commission conducts free and fair Lok Sabha, Vidhan Sabha, President & Vice-President elections.',
        ],
        keyPointsMr: [
          '६१ व्या घटनादुरुस्तीने मतदानाचे वय २१ वरून १८ वर्षे करण्यात आले.',
          'स्थानिक स्वराज्य संस्थांमध्ये महाराष्ट्रात महिलांसाठी ५०% आरक्षण आहे.',
        ],
        textbookQA: [
          {
            question: 'What is the Code of Conduct during elections?',
            answer:
              'Rules announced by the Election Commission before elections to prevent malpractices, misuse of government machinery, or money/muscle power, ensuring free and fair elections.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Explain the functions of the Election Commission of India.',
          'What changes occurred due to the Right to Information Act (2005)?',
        ],
      },
      {
        id: 'pol-2',
        subjectId: 'history-polsci',
        number: 6,
        title: 'Political Science: 4. Social Movements & 5. Challenges to Democracy',
        titleMr: 'राज्यशास्त्र: ४. सामाजिक चळवळी व ५. लोकशाहीसमोरील आव्हाने',
        difficulty: 'Medium',
        summary:
          'Tribal, Farmers, Labour, Women’s, and Environmental movements in India, plus major challenges to democracy—communalism, terrorism, corruption, and criminalization of politics.',
        summaryMr:
          'आदिवासी, शेतकरी, कामगार, स्त्री-मुक्ती व पर्यावरण चळवळी तसेच जातीयवाद, दहशतवाद, भ्रष्टाचार आणि गुन्हेगारीकरण ही लोकशाहीसमोरील आव्हाने.',
        keyPoints: [
          'Dr. Rajendrasinh Rana ("Waterman of India") led water conservation movements in Rajasthan.',
          'Strengthening democracy requires transparent funding, citizen participation, and independent judiciary.',
        ],
        keyPointsMr: [
          'डॉ. राजेंद्रसिंह राणा यांना भारताचे ‘जलपुरुष’ म्हणून ओळखले जाते.',
          'लोकशाही बळकट करण्यासाठी नागरिकांचा सक्रिय सहभाग आवश्यक असतो.',
        ],
        textbookQA: [
          {
            question: 'What is a Social Movement? Why are movements important in a democracy?',
            answer:
              'An organized collective effort aimed at solving social issues or bringing policy change. Movements voice public grievances and keep governments accountable.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Explain the steps required to make Indian democracy more successful.',
        ],
      },
    ],
  },
  {
    id: 'geography',
    name: 'Geography',
    nameMr: 'भूगोल (भारत आणि ब्राझील तुलनात्मक अभ्यास)',
    shortName: 'Geography',
    mediumNote: 'Comparative Geography of India & Brazil — Balbharati Std 10',
    boardCode: '73B',
    totalMarks: 50,
    writtenMarks: 40,
    internalMarks: 10,
    accentColor: '#0891B2',
    description:
      'Field visits and comparative study of India and Brazil: location, physiography, drainage, climate, vegetation & wildlife, population, settlements, economy, and transport.',
    chapters: [
      {
        id: 'geo-1',
        subjectId: 'geography',
        number: 1,
        title: '1. Field Visit & 2. Location and Extent',
        titleMr: '१. क्षेत्रभेट व २. स्थान व विस्तार',
        difficulty: 'Easy',
        summary:
          'Preparing questionnaires and safety kits for geographical field visits, plus comparing the latitudinal/longitudinal extent and hemispheres of India (Northern & Eastern) and Brazil (mostly Southern & Western).',
        summaryMr:
          'क्षेत्रभेटीचे नियोजन व प्रश्नावली आणि भारत (उत्तर व पूर्व गोलार्ध) व ब्राझील (दक्षिण व पश्चिम गोलार्ध) यांचे स्थान व विस्तार.',
        keyPoints: [
          'India: 8°4′N to 37°6′N and 68°7′E to 97°25′E; Southernmost point is Indira Point.',
          'Brazil: Mostly in Southern Hemisphere; Equator passes through north and Tropic of Capricorn through south.',
          'India Independence: 15 Aug 1947; Brazil Independence: 7 Sep 1822.',
        ],
        keyPointsMr: [
          'भारताचे सर्वात दक्षिणेकडील टोक इंदिरा पॉईंट (६°४५′ उ.) आहे.',
          'ब्राझीलमधून विषुववृत्त व मकरवृत्त ही दोन्ही वृत्ते जातात.',
        ],
        textbookQA: [
          {
            question: 'What items should you carry during a geographical field visit?',
            answer:
              'Notebook, pen, questionnaire, compass, camera, measuring tape, sample bags, map of the route, first-aid kit, and drinking water.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Compare the hemispheres and latitudinal/longitudinal extent of India and Brazil.',
        ],
      },
      {
        id: 'geo-2',
        subjectId: 'geography',
        number: 3,
        title: '3. Physiography and Drainage',
        titleMr: '३. प्राकृतिक रचना व जलप्रणाली',
        difficulty: 'Medium',
        summary:
          'Five physiographic divisions of India (Himalayas, North Indian Plains, Peninsula, Coastal Plains, Islands) vs Brazil (Highlands, Great Escarpment, Coastal Region, Plains, Islands) and Amazon vs Ganga/Godavari basins.',
        summaryMr:
          'भारताचे पाच प्राकृतिक विभाग व ब्राझीलचे प्राकृतिक विभाग, तसेच अॅमेझॉन आणि गंगा-गोदावरी नदी प्रणाली.',
        keyPoints: [
          'India’s highest peak (within India-administered territory): Kanchenjunga; Brazil’s highest peak: Pico de Neblina (3014 m).',
          'Brazil’s Great Escarpment acts as a barrier to Southeast Trade Winds, causing a rain-shadow zone (Drought Quadrilateral).',
          'Amazon carries huge sediment directly into the Atlantic—no large delta forms; Ganga-Brahmaputra forms Sundarbans delta.',
        ],
        keyPointsMr: [
          'ब्राझीलचे सर्वोच्च शिखर: पिको दी नेब्लिना (३०१४ मी).',
          'ब्राझीलमधील अजस्र कड्यामुळे ईशान्येस आवर्षण चतुष्कोन प्रदेश तयार होतो.',
        ],
        textbookQA: [
          {
            question: 'Why are there no deltas at the mouth of the Amazon River?',
            answer:
              'High-speed discharge and strong Atlantic ocean currents wash away the sediments quickly, forming islands in the mouth rather than a protruding delta.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Compare the physiography and river systems of India and Brazil.',
        ],
      },
      {
        id: 'geo-3',
        subjectId: 'geography',
        number: 4,
        title: '4. Climate & 5. Natural Vegetation and Wildlife',
        titleMr: '४. हवामान व ५. नैसर्गिक वनस्पती व प्राणी',
        difficulty: 'Medium',
        summary:
          'Tropical monsoon climate of India vs Equatorial/Tropical climate of Brazil; Evergreen Amazon rainforests ("Lungs of the World"), Pantanal wetlands, thorny caatinga, and Indian Himalayan/Deciduous/Mangrove forests.',
        summaryMr:
          'भारताचे मान्सून हवामान विरुद्ध ब्राझीलचे विषुववृत्तीय व उष्णकटिबंधीय हवामान, अॅमेझॉन सदाहरित वने ("जगाची फुप्फुसे") आणि पँटनाल दलदलीचा प्रदेश.',
        keyPoints: [
          'India experiences a Monsoon type of climate; Mawsynram & Cherrapunji receive the highest rainfall.',
          'Brazil lacks snow and rarely faces tropical cyclones because of warm ocean waters and wind patterns.',
          'Amazon rainforests are called "Lungs of the World" as they absorb vast CO2 and release oxygen.',
        ],
        keyPointsMr: [
          'भारतात मोसमी (मान्सून) प्रकारचे हवामान आढळते.',
          'अॅमेझॉन वर्षावनांना ‘जगाची फुप्फुसे’ म्हणतात.',
        ],
        textbookQA: [
          {
            question: 'Why does India receive rainfall mainly from Southwest Monsoon winds?',
            answer:
              'Summer heating creates low pressure over North India while the Indian Ocean has high pressure, drawing moisture-laden winds from the southwest over the land.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Give geographical reasons: Snowfall does not always occur in Brazil.',
          'Compare wildlife conservation challenges in India and Brazil.',
        ],
      },
      {
        id: 'geo-4',
        subjectId: 'geography',
        number: 6,
        title: '6. Population, 7. Human Settlements, 8. Economy & 9. Transport',
        titleMr: '६. लोकसंख्या, ७. मानवी वस्ती, ८. अर्थव्यवस्था व ९. पर्यटन व वाहतूक',
        difficulty: 'Medium',
        summary:
          'Population density & sex ratio trends, nucleated vs dispersed settlements (São Paulo, Ganga plains), mixed developing economies (agriculture, coffee "Coffee Pot of the World", IT, mining), and transport networks.',
        summaryMr:
          'लोकसंख्येची घनता व लिंगगुणोत्तर, केंद्रित व विखुरलेल्या वस्त्या, भारत व ब्राझीलची मिश्र अर्थव्यवस्था आणि रस्ते, लोहमार्ग व टाइम झोन (BRT vs IST).',
        keyPoints: [
          'Brazil is called the "Coffee Pot of the World" (Minas Gerais & São Paulo).',
          'Both India and Brazil have Mixed Economies; India has higher contribution from Services & Agriculture.',
          'Indian Standard Time (IST, 82°30′E) is 5 hrs 30 min ahead of GMT; Brazil spans 4 time zones (Brasilia BRT is GMT−3, so IST is 8 hrs 30 min ahead of BRT).',
        ],
        keyPointsMr: [
          'ब्राझीलला ‘जगाचा कॉफीचा पेला’ म्हणतात.',
          'भारताची प्रमाणवेळ (IST) ही ग्रीनविच वेळेपेक्षा ५ तास ३० मिनिटे पुढे आहे, तर ब्राझीलच्या वेळेपेक्षा ८ तास ३० मिनिटे पुढे आहे.',
        ],
        textbookQA: [
          {
            question: 'Why is population sparsely distributed in the Amazon Basin and Himalayan high mountains?',
            answer:
              'Dense equatorial rainforests, heavy rainfall, humid climate, and lack of transport in the Amazon Basin—and extreme cold and steep terrain in the high Himalayas—limit human settlement.',
            marks: 2,
          },
        ],
        importantQuestions: [
          'Explain why Brazil’s eastern coastal region has dense population and transport.',
          'Explain the time difference between Indian Standard Time (IST) and Brasilia Time (BRT).',
        ],
      },
    ],
  },
];

export const SSC_QUESTIONS_SEED: QuestionBankItem[] = [
  {
    id: 'q-m1-1',
    subjectId: 'maths-1',
    chapterId: 'm1-1',
    chapterTitle: 'Linear Equations in Two Variables',
    difficulty: 'Easy',
    kind: 'mcq',
    marks: 1,
    question: 'To draw the graph of 4x + 5y = 19, find y when x = 1.',
    options: ['4', '3', '2', '−3'],
    correctOptionIndex: 1,
    solution: 'Substitute x = 1: 4(1) + 5y = 19 ⇒ 5y = 15 ⇒ y = 3.',
  },
  {
    id: 'q-m1-2',
    subjectId: 'maths-1',
    chapterId: 'm1-2',
    chapterTitle: 'Quadratic Equations',
    difficulty: 'Medium',
    kind: 'mcq',
    marks: 1,
    question: 'If the roots of x² + kx + k = 0 are real and equal, what are the possible values of k?',
    options: ['0 only', '4 only', '0 or 4', '2 or −2'],
    correctOptionIndex: 2,
    solution: 'Δ = b² − 4ac = k² − 4(1)(k) = 0 ⇒ k(k − 4) = 0 ⇒ k = 0 or k = 4.',
  },
  {
    id: 'q-m1-3',
    subjectId: 'maths-1',
    chapterId: 'm1-3',
    chapterTitle: 'Arithmetic Progression',
    difficulty: 'Easy',
    kind: 'mcq',
    marks: 1,
    question: 'For an A.P., if a = 3.5, d = 0, and n = 101, then what is tn?',
    options: ['0', '3.5', '103.5', '104.5'],
    correctOptionIndex: 1,
    solution: 'tn = a + (n − 1)d = 3.5 + (100)(0) = 3.5.',
  },
  {
    id: 'q-m1-4',
    subjectId: 'maths-1',
    chapterId: 'm1-4',
    chapterTitle: 'Financial Planning',
    difficulty: 'Easy',
    kind: 'mcq',
    marks: 1,
    question: 'If the rate of GST on an article is 18%, what are the rates of CGST and SGST respectively?',
    options: ['18% and 18%', '9% and 9%', '12% and 6%', '6% and 12%'],
    correctOptionIndex: 1,
    solution: 'CGST and SGST divide the total GST equally: 18% / 2 = 9% each.',
  },
  {
    id: 'q-m1-5',
    subjectId: 'maths-1',
    chapterId: 'm1-5',
    chapterTitle: 'Probability',
    difficulty: 'Medium',
    kind: 'mcq',
    marks: 1,
    question: 'Which of the following numbers CANNOT represent a probability?',
    options: ['2/3', '15%', '0.7', '1.5'],
    correctOptionIndex: 3,
    solution: 'Probability of any event lies between 0 and 1 inclusive; 1.5 > 1 is impossible.',
  },
  {
    id: 'q-m1-6',
    subjectId: 'maths-1',
    chapterId: 'm1-2',
    chapterTitle: 'Quadratic Equations',
    difficulty: 'Hard',
    kind: 'long',
    marks: 4,
    question: 'Solve the quadratic equation 3x² − 2√6 x + 2 = 0 by factorization.',
    solution:
      'Split middle term: 3x² − √6 x − √6 x + 2 = 0 ⇒ √3 x(√3 x − √2) − √2(√3 x − √2) = 0 ⇒ (√3 x − √2)² = 0 ⇒ x = √(2/3) (equal roots).',
  },
  {
    id: 'q-m2-1',
    subjectId: 'maths-2',
    chapterId: 'm2-1',
    chapterTitle: 'Similarity',
    difficulty: 'Easy',
    kind: 'mcq',
    marks: 1,
    question: 'If ΔABC ~ ΔPQR and ∠A = 45°, ∠Q = 60°, what is ∠C?',
    options: ['45°', '60°', '75°', '90°'],
    correctOptionIndex: 2,
    solution: 'Since ΔABC ~ ΔPQR, ∠B = ∠Q = 60°. Thus ∠C = 180° − (45° + 60°) = 75°.',
  },
  {
    id: 'q-m2-2',
    subjectId: 'maths-2',
    chapterId: 'm2-2',
    chapterTitle: 'Pythagoras Theorem',
    difficulty: 'Easy',
    kind: 'mcq',
    marks: 1,
    question: 'Out of the following, which is a Pythagorean triplet?',
    options: ['(1, 5, 10)', '(3, 4, 5)', '(2, 2, 2)', '(5, 5, 2)'],
    correctOptionIndex: 1,
    solution: '3² + 4² = 9 + 16 = 25 = 5², satisfying Pythagoras theorem.',
  },
  {
    id: 'q-m2-3',
    subjectId: 'maths-2',
    chapterId: 'm2-3',
    chapterTitle: 'Circle',
    difficulty: 'Medium',
    kind: 'mcq',
    marks: 1,
    question: 'Two circles of radii 5.5 cm and 3.3 cm touch each other externally. What is the distance between their centres?',
    options: ['2.2 cm', '8.8 cm', '4.4 cm', '11.0 cm'],
    correctOptionIndex: 1,
    solution: 'For externally touching circles, distance between centres = r1 + r2 = 5.5 + 3.3 = 8.8 cm.',
  },
  {
    id: 'q-m2-4',
    subjectId: 'maths-2',
    chapterId: 'm2-6',
    chapterTitle: 'Trigonometry',
    difficulty: 'Medium',
    kind: 'mcq',
    marks: 1,
    question: 'What is the value of sin θ · cosec θ?',
    options: ['0', '1', '1/2', 'tan θ'],
    correctOptionIndex: 1,
    solution: 'cosec θ = 1 / sin θ, therefore sin θ · cosec θ = 1.',
  },
  {
    id: 'q-m2-5',
    subjectId: 'maths-2',
    chapterId: 'm2-3',
    chapterTitle: 'Circle',
    difficulty: 'Hard',
    kind: 'long',
    marks: 3,
    question: 'Prove that opposite angles of a cyclic quadrilateral are supplementary.',
    solution:
      'Let □ABCD be cyclic. ∠ADC intercepts arc ABC and ∠ABC intercepts arc ADC. By Inscribed Angle Theorem, ∠ADC = ½ m(arc ABC) and ∠ABC = ½ m(arc ADC). Adding: ∠ADC + ∠ABC = ½ [m(arc ABC) + m(arc ADC)] = ½ × 360° = 180°.',
  },
  {
    id: 'q-s1-1',
    subjectId: 'science-1',
    chapterId: 's1-1',
    chapterTitle: 'Gravitation',
    difficulty: 'Easy',
    kind: 'mcq',
    marks: 1,
    question: 'What is the SI unit of the Universal Gravitational Constant G?',
    options: ['N·m/kg', 'N·m²/kg²', 'm/s²', 'kg·m/s²'],
    correctOptionIndex: 1,
    solution: 'From F = G·m1·m2 / d², G = F·d² / (m1·m2), giving unit N·m²/kg².',
  },
  {
    id: 'q-s1-2',
    subjectId: 'science-1',
    chapterId: 's1-2',
    chapterTitle: 'Periodic Classification of Elements',
    difficulty: 'Easy',
    kind: 'mcq',
    marks: 1,
    question: 'According to Mendeleev’s periodic law, properties of elements are a periodic function of their:',
    options: ['Atomic numbers', 'Atomic masses', 'Neutron counts', 'Valencies'],
    correctOptionIndex: 1,
    solution: 'Mendeleev arranged elements in increasing order of atomic masses (Modern table uses atomic numbers).',
  },
  {
    id: 'q-s1-3',
    subjectId: 'science-1',
    chapterId: 's1-6',
    chapterTitle: 'Refraction of Light & Lenses',
    difficulty: 'Medium',
    kind: 'mcq',
    marks: 1,
    question: 'Which lens is used to correct Myopia (nearsightedness)?',
    options: ['Convex lens', 'Concave lens', 'Bifocal only', 'Cylindrical lens'],
    correctOptionIndex: 1,
    solution: 'In myopia, the image forms in front of the retina; a diverging (concave) lens focuses it back onto the retina.',
  },
  {
    id: 'q-s1-4',
    subjectId: 'science-1',
    chapterId: 's1-5',
    chapterTitle: 'Heat',
    difficulty: 'Medium',
    kind: 'mcq',
    marks: 1,
    question: 'At what temperature does water attain its maximum density?',
    options: ['0°C', '4°C', '100°C', '−4°C'],
    correctOptionIndex: 1,
    solution: 'Due to anomalous expansion between 0°C and 4°C, water has minimum volume and maximum density at 4°C.',
  },
  {
    id: 'q-s1-5',
    subjectId: 'science-1',
    chapterId: 's1-4',
    chapterTitle: 'Effects of Electric Current',
    difficulty: 'Hard',
    kind: 'short',
    marks: 2,
    question: 'An electric iron of 1100 W is operated for 2 hours daily. How much electrical energy is consumed in units (kWh) in 1 day?',
    solution:
      'Power P = 1100 W = 1.1 kW. Time t = 2 h. Energy = P × t = 1.1 × 2 = 2.2 kWh (2.2 units).',
  },
  {
    id: 'q-s2-1',
    subjectId: 'science-2',
    chapterId: 's2-1',
    chapterTitle: 'Heredity and Evolution',
    difficulty: 'Easy',
    kind: 'mcq',
    marks: 1,
    question: 'The process of synthesis of mRNA as per the nucleotide sequence on DNA is called:',
    options: ['Translation', 'Transcription', 'Translocation', 'Mutation'],
    correctOptionIndex: 1,
    solution: 'Transcription copies genetic information from DNA strand onto an mRNA strand inside the nucleus.',
  },
  {
    id: 'q-s2-2',
    subjectId: 'science-2',
    chapterId: 's2-2',
    chapterTitle: 'Life Processes in Living Organisms Part – 1',
    difficulty: 'Medium',
    kind: 'mcq',
    marks: 1,
    question: 'How many molecules of ATP are formed during complete aerobic oxidation of one molecule of glucose?',
    options: ['2 ATP', '18 ATP', '38 ATP', '4 ATP'],
    correctOptionIndex: 2,
    solution: 'Complete aerobic respiration (Glycolysis + Krebs cycle + ETC) produces 38 ATP molecules per glucose.',
  },
  {
    id: 'q-s2-3',
    subjectId: 'science-2',
    chapterId: 's2-5',
    chapterTitle: 'Animal Classification, Microbiology & Biotechnology',
    difficulty: 'Easy',
    kind: 'mcq',
    marks: 1,
    question: 'Which bacterium is commonly used in dairy industries to convert milk into yoghurt?',
    options: ['Rhizobium', 'Lactobacillus', 'Saccharomyces', 'Acetobacter'],
    correctOptionIndex: 1,
    solution: 'Lactobacillus ferments lactose sugar in milk into lactic acid, coagulating milk proteins into yoghurt.',
  },
  {
    id: 'q-s2-4',
    subjectId: 'science-2',
    chapterId: 's2-4',
    chapterTitle: 'Environmental Management & Towards Green Energy',
    difficulty: 'Medium',
    kind: 'short',
    marks: 2,
    question: 'Give two advantages of hydroelectric power generation over coal-based thermal power plants.',
    solution:
      '1) No fuel is burned, so there is zero air pollution or greenhouse gas emission. 2) Water is a renewable resource replenished naturally by the water cycle.',
  },
  {
    id: 'q-his-1',
    subjectId: 'history-polsci',
    chapterId: 'his-1',
    chapterTitle: 'Historiography',
    difficulty: 'Easy',
    kind: 'mcq',
    marks: 1,
    question: 'Who is regarded as the founder of modern historiography for emphasizing human society, trade, and economy?',
    options: ['Herodotus', 'Voltaire', 'René Descartes', 'Leopold von Ranké'],
    correctOptionIndex: 1,
    solution: 'French thinker Voltaire opined that historiography should consider social traditions, trade, economy, and agriculture alongside objective truth.',
  },
  {
    id: 'q-his-2',
    subjectId: 'history-polsci',
    chapterId: 'his-3',
    chapterTitle: 'Mass Media and History',
    difficulty: 'Easy',
    kind: 'mcq',
    marks: 1,
    question: 'Who started "Darpan", the first Marathi newspaper, in 1832?',
    options: ['Lokmanya Tilak', 'Gopal Ganesh Agarkar', 'Balshastri Jambhekar', 'Mahatma Phule'],
    correctOptionIndex: 2,
    solution: 'Balshastri Jambhekar started Darpan in Mumbai in 1832 and is celebrated as the Father of Marathi Journalism.',
  },
  {
    id: 'q-his-3',
    subjectId: 'history-polsci',
    chapterId: 'pol-1',
    chapterTitle: 'Working of the Constitution',
    difficulty: 'Medium',
    kind: 'mcq',
    marks: 1,
    question: 'Which Constitutional Amendment lowered the minimum voting age in India from 21 years to 18 years?',
    options: ['42nd Amendment', '61st Amendment', '73rd Amendment', '86th Amendment'],
    correctOptionIndex: 1,
    solution: 'The 61st Constitutional Amendment Act (1988) reduced the voting age from 21 to 18 years, expanding youth participation.',
  },
  {
    id: 'q-geo-1',
    subjectId: 'geography',
    chapterId: 'geo-2',
    chapterTitle: 'Physiography and Drainage',
    difficulty: 'Easy',
    kind: 'mcq',
    marks: 1,
    question: 'Which is the highest peak in Brazil?',
    options: ['Mount Everest', 'Kanchenjunga', 'Pico de Neblina', 'Aconcagua'],
    correctOptionIndex: 2,
    solution: 'Pico de Neblina (3,014 metres) near the Brazil–Venezuela border in the Guiana Highlands is Brazil’s highest peak.',
  },
  {
    id: 'q-geo-2',
    subjectId: 'geography',
    chapterId: 'geo-4',
    chapterTitle: 'Economy & Transport',
    difficulty: 'Medium',
    kind: 'mcq',
    marks: 1,
    question: 'Indian Standard Time (IST) is how much ahead of Brasilia Time (BRT)?',
    options: ['5 hours 30 minutes', '3 hours', '8 hours 30 minutes', '2 hours 30 minutes'],
    correctOptionIndex: 2,
    solution: 'IST is GMT +5:30 and Brasilia BRT is GMT −3:00; total difference = 5:30 + 3:00 = 8 hours 30 minutes ahead.',
  },
  {
    id: 'q-eng-1',
    subjectId: 'english',
    chapterId: 'eng-1',
    chapterTitle: 'Where the Mind is Without Fear',
    difficulty: 'Easy',
    kind: 'mcq',
    marks: 1,
    question: 'Identify the figure of speech in: "Where the clear stream of reason has not lost its way into the dreary desert sand of dead habit."',
    options: ['Simile', 'Metaphor', 'Onomatopoeia', 'Oxymoron'],
    correctOptionIndex: 1,
    solution: 'Reason is implicitly compared to a clear stream, and dead habit is compared to dreary desert sand (Metaphor).',
  },
  {
    id: 'q-eng-2',
    subjectId: 'english',
    chapterId: 'eng-6',
    chapterTitle: 'Grammar & Writing Skills',
    difficulty: 'Medium',
    kind: 'mcq',
    marks: 1,
    question: 'Choose the correct Question Tag: "Let us help the needy, ____?"',
    options: ['will you', 'shall we', 'aren’t we', 'don’t we'],
    correctOptionIndex: 1,
    solution: 'Imperative sentences starting with "Let us / Let’s" take the question tag "shall we?".',
  },
  {
    id: 'q-mar-1',
    subjectId: 'marathi',
    chapterId: 'mar-2',
    chapterTitle: 'आजी : कुटुंबाचं आगळ',
    difficulty: 'Easy',
    kind: 'mcq',
    marks: 1,
    question: '‘आजी : कुटुंबाचं आगळ’ या पाठाचे लेखक कोण आहेत?',
    options: ['डॉ. नीलिमा गुंडी', 'महेंद्र कदम', 'द. भा. धामणस्कर', 'संत रामदास'],
    correctOptionIndex: 1,
    solution: '‘आजी : कुटुंबाचं आगळ’ हा पाठ महेंद्र कदम यांनी लिहिला आहे.',
  },
  {
    id: 'q-hin-1',
    subjectId: 'hindi',
    chapterId: 'hin-3',
    chapterTitle: 'मन (हाइकु)',
    difficulty: 'Easy',
    kind: 'mcq',
    marks: 1,
    question: '‘हाइकु’ काव्य विधा में तीन पंक्तियों में कुल कितने वर्ण होते हैं?',
    options: ['12 (4+4+4)', '17 (5+7+5)', '14 (5+5+4)', '21 (7+7+7)'],
    correctOptionIndex: 1,
    solution: 'जापानी हाइकु कविता की तीन पंक्तियों में क्रमशः 5 + 7 + 5 = 17 वर्ण होते हैं।',
  },
];

export const SSC_SAMPLE_PAPERS_SEED: SamplePaper[] = [
  {
    id: 'sp-maths-1-board-sim',
    title: 'Maths Part 1 (Algebra) — SSC Practice Set A',
    subjectId: 'maths-1',
    difficulty: 'Medium',
    durationMinutes: 30,
    totalMarks: 10,
    yearLabel: 'SSC Pattern Practice',
    description:
      'Covers Linear Equations, Quadratic Equations, Arithmetic Progression, Financial Planning, and Probability.',
    questionIds: ['q-m1-1', 'q-m1-2', 'q-m1-3', 'q-m1-4', 'q-m1-5', 'q-m1-6'],
    createdAt: 1765000000000,
  },
  {
    id: 'sp-maths-2-board-sim',
    title: 'Maths Part 2 (Geometry) — Theorems & MCQs',
    subjectId: 'maths-2',
    difficulty: 'Medium',
    durationMinutes: 30,
    totalMarks: 10,
    yearLabel: 'SSC Pattern Practice',
    description:
      'Covers Similarity, Pythagoras Theorem, Circle, Cyclic Quadrilateral proof, and Trigonometry basics.',
    questionIds: ['q-m2-1', 'q-m2-2', 'q-m2-3', 'q-m2-4', 'q-m2-5'],
    createdAt: 1765000100000,
  },
  {
    id: 'sp-science-1-board-sim',
    title: 'Science & Technology Part 1 — Physics & Chemistry Drill',
    subjectId: 'science-1',
    difficulty: 'Medium',
    durationMinutes: 25,
    totalMarks: 10,
    yearLabel: 'SSC Pattern Practice',
    description:
      'Gravitation, Periodic Table, Heat anomalous behaviour, Lenses, and Electric Power numericals.',
    questionIds: ['q-s1-1', 'q-s1-2', 'q-s1-3', 'q-s1-4', 'q-s1-5'],
    createdAt: 1765000200000,
  },
  {
    id: 'sp-science-2-board-sim',
    title: 'Science & Technology Part 2 — Biology & Green Energy',
    subjectId: 'science-2',
    difficulty: 'Easy',
    durationMinutes: 20,
    totalMarks: 10,
    yearLabel: 'SSC Pattern Practice',
    description:
      'Transcription, ATP yield in aerobic respiration, Microbiology, and Green Energy advantages.',
    questionIds: ['q-s2-1', 'q-s2-2', 'q-s2-3', 'q-s2-4'],
    createdAt: 1765000300000,
  },
  {
    id: 'sp-languages-social-sim',
    title: 'Languages & Social Science — Rapid Revision Paper',
    subjectId: 'history-polsci',
    difficulty: 'Easy',
    durationMinutes: 20,
    totalMarks: 10,
    yearLabel: 'SSC Pattern Practice',
    description:
      'Combined quick-check covering History, Political Science, Geography, English, Marathi, and Hindi core concepts.',
    questionIds: ['q-his-1', 'q-his-2', 'q-his-3', 'q-geo-1', 'q-geo-2', 'q-eng-1', 'q-eng-2', 'q-mar-1', 'q-hin-1'],
    createdAt: 1765000400000,
  },
];

export const SSC_DAILY_UPDATES_SEED: DailyEducationalUpdates = {
  dateLabel: 'Daily SSC Edition',
  wordOfTheDay: {
    word: 'Perseverance',
    partOfSpeech: 'Noun',
    pronunciation: '/ˌpɜː.sɪˈvɪə.rəns/',
    meaning: 'Persistence in doing something despite difficulty or delay in achieving success.',
    marathiMeaning: 'चिकाटी, सातत्यपूर्ण प्रयत्न',
    example: 'Through daily revision and perseverance, she mastered every Geometry theorem.',
  },
  scienceFact: {
    title: 'Why Water Expands When Cooled Below 4°C',
    detail:
      'Between 4°C and 0°C, hydrogen bonds arrange water molecules into an open hexagonal lattice, lowering its density so ice floats and protects aquatic life underneath.',
    sscLink: 'Science & Technology Part 1 — Chapter 5: Heat (Anomalous Behaviour of Water)',
  },
  generalKnowledge: {
    title: 'National Archives of India',
    detail:
      'Located in New Delhi, the National Archives of India is the custodian of non-current records of the Government of India and is the largest archival repository in South Asia.',
  },
  studyTip: {
    title: 'Active Recall + 25-Minute Sprint Technique',
    detail:
      'Close your Balbharati textbook after reading a theorem or Science cycle, write the steps from memory on blank paper, and log your confidence rating in StudySprint.',
  },
  currentAffairs: [
    {
      id: 'ca-1',
      title: 'Maharashtra Balbharati Digital Textbook Access',
      summary:
        'Students across English, Marathi, and Hindi mediums can access official e-textbooks for all Std 10 subjects freely on books.ebalbharati.in.',
      category: 'Study Resource',
      date: '2026-12-17',
    },
    {
      id: 'ca-2',
      title: 'Official SCERT Prashnapedhi Practice Banks',
      summary:
        'SCERT Maharashtra publishes chapter-wise question banks for SSC board candidates to practise objective and descriptive answer formats.',
      category: 'Exam Prep',
      date: '2026-12-17',
    },
  ],
  dailyQuiz: [
    {
      id: 'dq-1',
      subjectLabel: 'Science 1',
      question: 'Which optical defect of vision is corrected using a concave lens of suitable power?',
      options: ['Hypermetropia', 'Myopia', 'Presbyopia only', 'Cataract'],
      correctIndex: 1,
      explanation: 'Myopia (nearsightedness) causes distant rays to focus in front of the retina; a concave lens diverges rays onto the retina.',
    },
    {
      id: 'dq-2',
      subjectLabel: 'Maths 1',
      question: 'What is the value of the determinant |[4, 3], [2, 7]|?',
      options: ['22', '34', '14', '−22'],
      correctIndex: 0,
      explanation: 'Determinant = (4 × 7) − (3 × 2) = 28 − 6 = 22.',
    },
    {
      id: 'dq-3',
      subjectLabel: 'History & Pol. Sci.',
      question: 'Which Amendment Act lowered the voting age in India from 21 to 18?',
      options: ['42nd Amendment', '61st Amendment', '73rd Amendment', '44th Amendment'],
      correctIndex: 1,
      explanation: 'The 61st Constitutional Amendment Act reduced the voting age from 21 to 18.',
    },
    {
      id: 'dq-4',
      subjectLabel: 'Geography',
      question: 'Which river basin in Brazil forms no major delta at its mouth into the Atlantic Ocean?',
      options: ['Parana', 'Amazon', 'Sao Francisco', 'Uruguay'],
      correctIndex: 1,
      explanation: 'Strong currents and steep discharge carry Amazon sediments outward, creating islands rather than a fan-shaped delta.',
    },
  ],
};

export const INITIAL_PLATFORM_CONTENT: PlatformContent = {
  subjects: SSC_SUBJECTS_SEED,
  questions: SSC_QUESTIONS_SEED,
  samplePapers: SSC_SAMPLE_PAPERS_SEED,
  tutorials: [], // Admin adds verified YouTube URLs — zero fabricated links
  dailyUpdates: SSC_DAILY_UPDATES_SEED,
  announcements: [
    {
      id: 'ann-1',
      title: 'Check Official MSBSHSE Timetable & Notifications Directly',
      body: 'Always verify official SSC Class 10 board exam dates, hall tickets, and circulars directly on the Maharashtra State Board portal.',
      tag: 'Exam Alert',
      date: '2026-12-17',
      linkUrl: 'https://www.mahahsscboard.in/',
      linkLabel: 'Visit mahahsscboard.in',
    },
    {
      id: 'ann-2',
      title: 'Download Free Official Balbharati Std 10 Textbooks',
      body: 'Access official Class 10 PDF textbooks for English, Marathi, Hindi, Maths, Science, History, and Geography directly from eBalbharati.',
      tag: 'Study Resource',
      date: '2026-12-17',
      linkUrl: 'https://books.ebalbharati.in/',
      linkLabel: 'Open eBalbharati',
    },
  ],
  updatedAt: Date.now(),
};

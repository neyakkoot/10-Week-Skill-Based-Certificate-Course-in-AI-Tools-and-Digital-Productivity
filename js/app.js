// ==========================================
// 10 வாரத் திறன் மேம்பாட்டுப் பயிற்சி - முழுமையான தரவு & இயக்கம் (app.js)
// ==========================================

const COURSE_WEEKS = [
  {
    week: 1,
    part: 'பகுதி 1 • மாதம் 1 (சனவரி)',
    title: 'வாரம் 1: செய்யறிவு அறிமுகம் (AI, GenAI, LLM & Chatbots)',
    shortTitle: 'செய்யறிவு அறிமுகம் (AI & LLM)',
    theory: [
      '<strong>செய்யறிவு (Artificial Intelligence - AI):</strong> மனித மூளையின் சிந்திக்கும், கற்கும், முடிவெடுக்கும் திறன்களைக் கணினி மென்பொருள்களுக்கு வழங்கும் தொழில்நுட்பம் (எ.கா: கூகுள் வரைபடம் வழி காட்டுதல், யூடியூப் பரிந்துரைகள்).',
      '<strong>உருவாக்கச் செய்யறிவு (Generative AI - GenAI):</strong> ஏற்கெனவே உள்ள தரவுகளைக் கொண்டு புதிய உரை (Text), படங்கள் (Images), ஒலி (Audio), காணொளி (Video), கணினி நிரல்களை (Code) உருவாக்கும் செய்யறிவுப் பிரிவு.',
      '<strong>பெரிய மொழி மாதிரிகள் (Large Language Models - LLM):</strong> கோடிக்கணக்கான நூல்கள், இணையதளக் கட்டுரைகளைப் படித்து மொழியின் இலக்கணத்தையும் பொருளையும் புரிந்துகொண்டு மனிதர்களைப் போலப் பதிலளிக்கும் அடிப்படை மாதிரிகள் (எ.கா: GPT-4o, Gemini, Claude).',
      '<strong>உரையாடல் செயலிகள் (Chatbots):</strong> LLM தொழில்நுட்பத்தைப் பயன்படுத்திப் பயனர்களுடன் நேரடியாக உரையாடும் கருவிகள் (எ.கா: ChatGPT, Google Gemini, Microsoft Copilot).',
      '<strong>வரம்புகளும் அறநெறிகளும் (Limitations & Ethics):</strong> செய்யறிவு சில நேரங்களில் தவறான தகவல்களை உண்மை போல உருவாக்கலாம் (Hallucination). எனவே, கல்வி மற்றும் ஆய்வில் சான்றுகளைச் சரிபார்ப்பது அவசியம்; பிறருடைய படைப்புகளை அப்படியே நகலெடுத்துச் சமர்ப்பிப்பதைத் (Plagiarism) தவிர்க்க வேண்டும்.'
    ],
    labSteps: [
      { step: 'படி 1 (10 நிமிடம்) – கணக்குத் தொடக்கம்', desc: 'ஆய்வகக் கணினிகளில் மாணவர்களின் மின்னஞ்சல் வழியாக Google Gemini (gemini.google.com), ChatGPT (chatgpt.com), Microsoft Copilot ஆகியவற்றில் உள்நுழைதல்.' },
      { step: 'படி 2 (15 நிமிடம்) – இருமொழி ஒப்பீடு', desc: 'ஒரே கேள்வியைத் தமிழிலும் ஆங்கிலத்திலும் கேட்டு விடைகளின் தெளிவையும் மொழிநடையையும் ஒப்பிடுதல்.' },
      { step: 'படி 3 (15 நிமிடம்) – கருவிகள் ஒப்பீட்டுப் பதிவு', desc: 'ஒரே தலைப்பை Gemini மற்றும் ChatGPT ஆகிய இரண்டு கருவிகளிலும் கேட்டு, எது எளிமையாகவும் துல்லியமாகவும் விளக்குகிறது என்பதை e-Portfolio-வில் பதிவு செய்தல்.' }
    ],
    prompts: [
      { label: 'தமிழ் மாதிரிக் கட்டளை', text: 'செய்யறிவு (AI) என்றால் என்ன? கல்லூரி மாணவர்களுக்குப் புரியும் வகையில் 5 எளிய வரிகளில் விளக்குக.' },
      { label: 'ஆங்கில மாதிரிக் கட்டளை', text: 'What is Artificial Intelligence? Explain in 5 simple sentences for a Tamil-medium background college student.' }
    ],
    quiz: [
      {
        q: '1. செய்யறிவு சில நேரங்களில் இல்லாத அல்லது தவறான தகவல்களை உண்மை போல உருவாக்கும் குறைபாடு எவ்வாறு அழைக்கப்படுகிறது?',
        options: ['Plagiarism', 'Hallucination', 'Automation', 'Compilation'],
        ans: 1
      },
      {
        q: '2. புதிய உரை, படம், ஒலி, கணினி நிரல்களை உருவாக்கும் செய்யறிவுப் பிரிவு எது?',
        options: ['Generative AI (GenAI)', 'Traditional Database', 'Spreadsheet Formula', 'Operating System'],
        ans: 0
      }
    ],
    portfolioTask: 'Gemini மற்றும் ChatGPT ஆகிய இரு கருவிகளிலும் ஒரே பாடத் தலைப்பைத் தமிழிலும் ஆங்கிலத்திலும் கேட்டுப் பெற்ற விடைகளின் ஒப்பீட்டு அட்டவணையை e-Portfolio-வில் பதிவேற்றுதல்.'
  },
  {
    week: 2,
    part: 'பகுதி 1 • மாதம் 1 (சனவரி)',
    title: 'வாரம் 2: செய்யறிவுடன் உரையாடுதல் (Prompt Engineering)',
    shortTitle: 'கட்டளை வடிவமைப்பு (R-C-T-F)',
    theory: [
      '<strong>கட்டளை வடிவமைப்பு (Prompt Engineering):</strong> செய்யறிவுக் கருவியிடமிருந்து நமக்குத் தேவையான துல்லியமான விடையைப் பெறுவதற்குக் கேள்விகளை முறையாக வடிவமைக்கும் கலை.',
      '<strong>R – Role (பாத்திரம்):</strong> AI யாராகச் செயல்பட வேண்டும்? (எ.கா: ஆங்கிலப் பேராசிரியர், மென்பொருள் வல்லுநர்).',
      '<strong>C – Context (பின்னணி):</strong> யாருக்காக, எந்தச் சூழலுக்காக இந்த விடை தேவை? (எ.கா: தமிழ்வழிப் பின்னணி கொண்ட முதலாமாண்டு மாணவர்).',
      '<strong>T – Task (பணி):</strong> என்ன செய்ய வேண்டும்? (எ.கா: விளக்க வேண்டும், மொழிபெயர்க்க வேண்டும், சுருக்க வேண்டும்).',
      '<strong>F – Format (வடிவம்):</strong> விடை எந்த வடிவில் வேண்டும்? (எ.கா: அட்டவணை, 5 புள்ளி விவரங்கள், எளிய பத்திகள்).'
    ],
    labSteps: [
      { step: 'படி 1 (15 நிமிடம்) – சாதாரணக் கட்டளை vs மேம்படுத்தப்பட்ட கட்டளை', desc: 'சாதாரணக் கட்டளை ("Explain Photosynthesis") தரும் விடையையும், R-C-T-F முறையில் வடிவமைத்த கட்டளை தரும் விடையையும் ஒப்பிடுதல்.' },
      { step: 'படி 2 (15 நிமிடம்) – இருமொழிப் பாலம் (Bilingual Prompting)', desc: 'மாணவர்கள் தங்களுக்குத் தெரிந்த தமிழில் கருத்தை உள்ளிட்டு, அதனை முறையான கல்விசார் ஆங்கிலமாக மாற்றும் பயிற்சி.' },
      { step: 'படி 3 (10 நிமிடம்) – முதன்மைப் பாடக் கட்டளைகள்', desc: 'ஒவ்வொரு மாணவரும் தங்களின் முதன்மைப் பாடத்திலிருந்து (Major Subject) ஒரு தலைப்பைத் தேர்ந்தெடுத்து R-C-T-F முறையில் 3 கட்டளைகளை உருவாக்கிச் சேமித்தல்.' }
    ],
    prompts: [
      { label: 'R-C-T-F மேம்படுத்தப்பட்ட கட்டளை', text: 'Act as a friendly science professor (Role). I am a Tamil-medium student studying B.Sc. in English medium (Context). Explain "Photosynthesis" in simple English with Tamil meanings for difficult words (Task). Present it in 5 bullet points with one daily-life example (Format).' },
      { label: 'இருமொழிப் பாலம் கட்டளை', text: 'நான் கீழே தமிழில் எழுதியுள்ள கருத்தைப் படித்து, கல்லூரித் தேர்வில் எழுதுவதற்கு ஏற்ற எளிய, இலக்கணப் பிழையற்ற ஆங்கிலப் பத்தியாக மாற்றித் தரவும்: [மாணவரின் தமிழ் உரை]' }
    ],
    quiz: [
      {
        q: '1. சிறந்த கட்டளை வடிவமைப்பிற்கான R-C-T-F சூத்திரத்தில் "C" எதைக் குறிக்கிறது?',
        options: ['Code (நிரல்)', 'Context (பின்னணி/சூழல்)', 'Copy (நகல்)', 'Chart (வரைபடம்)'],
        ans: 1
      },
      {
        q: '2. விடை அட்டவணை வடிவிலோ அல்லது 5 புள்ளிகளாகவோ வேண்டும் என்பதை R-C-T-F-இன் எந்தப் பகுதியில் குறிப்பிட வேண்டும்?',
        options: ['Role', 'Context', 'Task', 'Format'],
        ans: 3
      }
    ],
    portfolioTask: 'முதன்மைப் பாடத் தலைப்பு ஒன்றிற்கு சாதாரண Prompt மற்றும் R-C-T-F Prompt ஆகிய இரண்டிற்கும் கிடைத்த வெளியீடுகளின் வேறுபாட்டை ஆதாரத்துடன் பதிவேற்றுதல்.'
  },
  {
    week: 3,
    part: 'பகுதி 1 • மாதம் 1 (சனவரி)',
    title: 'வாரம் 3: செய்யறிவு வழி ஆங்கிலத் திறன் மேம்பாடு',
    shortTitle: 'ஆங்கிலத் திறன் மேம்பாடு',
    theory: [
      '<strong>இலக்கணமும் வாக்கிய அமைப்பும் (Grammar & Sentence Structure):</strong> ஆங்கிலத்தில் எழுதும்போது ஏற்படும் காலப் பிழைகள் (Tenses), ஒருமை-பன்மைப் பிழைகளை AI கொண்டு திருத்தி, ஏன் அந்தத் திருத்தம் செய்யப்பட்டது என்பதைத் தமிழில் கற்றுக்கொள்ளுதல்.',
      '<strong>சொற்களஞ்சியம் (Vocabulary Building):</strong> கடினமான ஆங்கிலச் சொற்களுக்குப் பதிலாக எளிய சொற்களையும், துறைசார் கலைச்சொற்களையும் (Technical Terms) சூழலுக்கு ஏற்பப் பயன்படுத்துதல்.',
      '<strong>உரையாடல் பயிற்சி (Conversational Practice):</strong> தயக்கமின்றி ஆங்கிலத்தில் உரையாட AI-யைப் பயிற்சியாளராகப் பயன்படுத்துதல்.'
    ],
    labSteps: [
      { step: 'படி 1 (15 நிமிடம்) – பிழை திருத்தமும் தமிழ் விளக்கமும்', desc: 'மாணவர் தாமாக எழுதிய 5 ஆங்கில வரிகளை உள்ளிட்டு, இலக்கணப் பிழைகளைத் திருத்தி ஒவ்வொரு திருத்தத்திற்கும் தமிழில் காரணம் பெறுதல்.' },
      { step: 'படி 2 (15 நிமிடம்) – கல்விசார் சொற்களஞ்சியப் பெருக்கம்', desc: 'கல்லூரிக் கருத்தரங்குகளில் பயன்படும் 10 முக்கிய ஆங்கிலச் சொற்களையும் அவற்றின் தமிழ் அர்த்தம் மற்றும் வாக்கியப் பயன்பாட்டையும் பெறுதல்.' },
      { step: 'படி 3 (10 நிமிடம்) – AI உடன் ஆங்கில உரையாடல்', desc: '"My College Life" என்ற தலைப்பில் AI ஒரு கேள்வி வீதம் கேட்க, மாணவர் பதிலளித்து உரையாடும் பயிற்சி.' }
    ],
    prompts: [
      { label: 'இலக்கணப் பிழை திருத்தக் கட்டளை', text: 'Check the grammar in the following English paragraph written by me. Correct the mistakes, rewrite it clearly, and explain each correction in Tamil so I can learn from my mistakes: [மாணவர் எழுதிய 5 வரிகள்]' },
      { label: 'சொற்களஞ்சியப் பெருக்கக் கட்டளை', text: 'Give me 10 important English academic words used in college seminars. For each word, provide: 1) Tamil meaning, 2) A simple English sentence, and 3) How to use it in a classroom.' },
      { label: 'ஆங்கில உரையாடல் பயிற்சி', text: 'Let us have a 5-minute conversation in simple English about "My College Life". Ask me one question at a time. Wait for my reply, gently correct my English if needed, and then ask the next question.' }
    ],
    quiz: [
      {
        q: '1. ஆங்கில இலக்கணப் பிழைகளை AI மூலம் திருத்தும்போது கற்றலுக்கு எது மிகவும் பயனுள்ள முறை?',
        options: ['திருத்திய பத்தியை மட்டும் நகலெடுப்பது', 'ஒவ்வொரு திருத்தத்திற்கும் தமிழில் இலக்கண விளக்கம் கேட்டுப் புரிந்துகொள்வது', 'பிழைகளைக் கவனிக்காமல் விடுவது', 'ஆங்கிலம் எழுதுவதைத் தவிர்ப்பது'],
        ans: 1
      }
    ],
    portfolioTask: 'மாணவர் எழுதிய மூல ஆங்கிலப் பத்தி, AI திருத்திய வடிவம் மற்றும் மாணவர் கற்றுக்கொண்ட 10 புதிய ஆங்கிலச் சொற்களின் பட்டியலைப் பதிவேற்றுதல்.'
  },
  {
    week: 4,
    part: 'பகுதி 1 • மாதம் 1 (சனவரி)',
    title: 'வாரம் 4: பாடம் கற்றலும் தேர்வுத் தயாரிப்பும்',
    shortTitle: 'பாடம் கற்றல் & தேர்வுத் தயாரிப்பு',
    theory: [
      '<strong>பாட எளிமைப்படுத்தல் (Concept Simplification):</strong> ஆங்கிலப் பாடநூல்களில் உள்ள சிக்கலான கோட்பாடுகளைத் தாய்மொழி ஒப்புமைகளுடன் (Analogies) எளிமையாகப் புரிந்துகொள்ளும் முறை.',
      '<strong>சுருக்கக் குறிப்புகளும் வினாத்தாள் உருவாக்கமும் (Summarization & Self-Testing):</strong> பெரிய பாடப்பகுதிகளைத் தேர்வுக்கு ஏற்ற முக்கியக் குறிப்புகளாக மாற்றுதல், மனவரைபடக் குறிப்புகள் (Mind Map) மற்றும் சுயமதிப்பீட்டு வினாக்கள் மூலம் நினைவாற்றலைச் சோதித்தல்.'
    ],
    labSteps: [
      { step: 'படி 1 (15 நிமிடம்) – கடினமான பாடத்தை எளிமைப்படுத்தல்', desc: 'பாடநூலிலிருந்து ஒரு பத்தியை உள்ளிட்டு, முதலில் எளிய தமிழில் மையக் கருத்தையும், பின்னர் பருவத் தேர்வில் எழுத 5 முக்கிய ஆங்கிலக் குறிப்புகளையும் பெறுதல்.' },
      { step: 'படி 2 (15 நிமிடம்) – மாதிரி வினாவிடை உருவாக்கம் (Quiz)', desc: 'படித்த பாடத் தலைப்பிலிருந்து 5 MCQ வினாக்களையும் 2 குறுவினாக்களையும் (5 மதிப்பெண்) விடைகளுடன் உருவாக்கிச் சுயபரிசோதனை செய்தல்.' },
      { step: 'படி 3 (10 நிமிடம்) – தேர்வுக் குறிப்புச் சேமிப்பு', desc: 'உருவாக்கப்பட்ட குறிப்புகளையும் வினாவிடைகளையும் பாடநூலுடன் சரிபார்த்து ஒரு கோப்பாகச் சேமித்தல்.' }
    ],
    prompts: [
      { label: 'பாட எளிமைப்படுத்தல் கட்டளை', text: 'Read the following textbook passage. First, explain the core concept in simple Tamil. Next, give 5 key points in simple English that I can write in my semester exam: [பாடப்பகுதி உரை]' },
      { label: 'மாதிரி வினாவிடை உருவாக்கம்', text: 'Based on the topic "[பாடத் தலைப்பு]", create 5 Multiple Choice Questions (MCQs) and 2 short-answer questions (5 marks) for exam practice. Provide the answers and brief explanations at the end.' }
    ],
    quiz: [
      {
        q: '1. பாடநூல் பத்தியை AI மூலம் சுருக்கிய பிறகு மாணவர் செய்ய வேண்டிய மிக முக்கியப் பணி எது?',
        options: ['சரிபார்க்காமல் அப்படியே மனப்பாடம் செய்வது', 'மூலப் பாடநூலுடன் ஒப்பிட்டு முக்கியத் தகவல்கள் விடுபடவில்லை என்பதைச் சரிபார்ப்பது', 'ஆதாரத்தை அழித்துவிடுவது', 'புதிய தலைப்பை மாற்றுவது'],
        ans: 1
      }
    ],
    portfolioTask: 'ஒரு பாடப்பகுதியின் தமிழ் விளக்கம், 5 தேர்வுக் குறிப்புகள் மற்றும் 5 சுயமதிப்பீட்டு வினாவிடைகளைப் பாடநூல் சரிபார்ப்புக் குறிப்புடன் பதிவேற்றுதல்.'
  },
  {
    week: 5,
    part: 'பகுதி 2 • மாதம் 2 (பிப்ரவரி)',
    title: 'வாரம் 5: ஆய்வுத் திறனும் தகவமைப்பும் (Research & NotebookLM)',
    shortTitle: 'ஆய்வுத் திறன் & NotebookLM',
    theory: [
      '<strong>தகவல் தேடலும் சான்று சரிபார்ப்பும்:</strong> இணையத்தில் உள்ள தகவல்களின் நம்பகத்தன்மையைச் சரிபார்த்தல், ஆய்வுக் கட்டுரைகளின் சுருக்கத்தைப் புரிந்துகொள்ளுதல்.',
      '<strong>Google NotebookLM அறிமுகம்:</strong> நாம் பதிவேற்றும் PDF கோப்புகள், பாடக்குறிப்புகளை மட்டுமே அடிப்படையாகக் கொண்டு (Hallucination இன்றி, மூல மேற்கோள் எண்களுடன்) பதிலளிக்கும் கூகுளின் சிறப்பு ஆய்வுக் கருவி.'
    ],
    labSteps: [
      { step: 'படி 1 (10 நிமிடம்) – Notebook உருவாக்கம்', desc: 'கணினி ஆய்வகத்தில் notebooklm.google.com தளத்தைத் திறந்து புதிய Notebook ஒன்றை உருவாக்குதல்.' },
      { step: 'படி 2 (15 நிமிடம்) – PDF பதிவேற்றமும் ஆய்வும்', desc: 'ஒரு பாடத்தின் PDF கோப்பை அல்லது இணையதள இணைப்பைப் பதிவேற்றி (Upload Sources), அதிலிருந்து சுருக்கமும் கலைச்சொல் அகராதியும் பெறுதல்.' },
      { step: 'படி 3 (15 நிமிடம்) – Study Guide & Audio Overview', desc: 'NotebookLM-இல் உள்ள Study Guide வசதியைப் பயன்படுத்திப் பாட வழிகாட்டியை உருவாக்குதல் மற்றும் Audio Overview ஒலி வடிவத்தைக் கேட்டுப் புரிந்துகொள்ளுதல்.' }
    ],
    prompts: [
      { label: 'NotebookLM ஆய்வுக் கட்டளை', text: 'Summarize the uploaded document into 3 main sections in simple English and provide a glossary of 10 key terms with Tamil meanings.' }
    ],
    quiz: [
      {
        q: '1. Google NotebookLM கருவியின் தனிச்சிறப்பு என்ன?',
        options: ['இணையத்தில் உள்ள வதந்திகளைத் தேடுவது', 'பயனர் பதிவேற்றும் PDF/ஆதாரங்களை மட்டுமே அடிப்படையாகக் கொண்டு மேற்கோள்களுடன் பதிலளிப்பது', 'காணொளி விளையாட்டுகளை உருவாக்குவது', 'கணினியை வடிவமைப்பது'],
        ans: 1
      }
    ],
    portfolioTask: 'NotebookLM-இல் பதிவேற்றிய PDF-இலிருந்து உருவாக்கப்பட்ட 3 பிரிவுச் சுருக்கம் மற்றும் 10 கலைச்சொற்கள் கொண்ட Study Guide திரையச்சு/பதிவைச் சமர்ப்பித்தல்.'
  },
  {
    week: 6,
    part: 'பகுதி 2 • மாதம் 2 (பிப்ரவரி)',
    title: 'வாரம் 6: அலுவலக மென்பொருள்களும் காட்சிப்படுத்தலும் (Docs, Sheets & Slides)',
    shortTitle: 'Docs, Sheets & Slides திறன்',
    theory: [
      '<strong>ஆவண உருவாக்கம் (Documentation):</strong> திட்ட அறிக்கைகள் (Project Reports), கருத்தரங்கக் கட்டுரைகளை (Seminar Papers) முறையான கட்டமைப்புடன் உருவாக்குதல்.',
      '<strong>விளக்கக்காட்சி வடிவமைப்பு (Presentation Design):</strong> வகுப்பறையில் கருத்துகளைத் தெளிவாக வழங்க Slide-களில் சுருக்கமான குறிப்புகளையும் (Bullet points) பேச்சுக் குறிப்புகளையும் (Speaker Notes) தயாரித்தல்.',
      '<strong>தரவுப் பகுப்பாய்வு (Spreadsheets):</strong> Excel / Google Sheets-இல் கணக்கீடுகளுக்கான சூத்திரங்களை (Formulas) எளிய ஆங்கிலத்தில் கேட்டுப் பெற்று இயக்குதல்.'
    ],
    labSteps: [
      { step: 'படி 1 (20 நிமிடம்) – கருத்தரங்க விளக்கக்காட்சி (PPT Content) உருவாக்கம்', desc: '6 Slide-கள் கொண்ட கருத்தரங்க உள்ளடக்கத்தையும் தமிழ் கலந்த ஆங்கிலப் பேச்சுக் குறிப்புகளையும் (Speaker Notes) உருவாக்கி Google Slides / PowerPoint-இல் வடிவமைத்தல்.' },
      { step: 'படி 2 (20 நிமிடம்) – Excel / Google Sheets சூத்திரப் பயிற்சி', desc: 'மாணவர் மதிப்பெண் பட்டியலுக்கு மொத்தம் (SUM), சராசரி (AVERAGE), தேர்ச்சி நிலை (IF Formula) ஆகியவற்றை AI உதவியுடன் உருவாக்கிச் சோதித்தல்.' }
    ],
    prompts: [
      { label: '6-Slide PPT உருவாக்கக் கட்டளை', text: 'Create a 6-slide presentation outline on the topic "[தலைப்பு]" for a college seminar. For each slide, give: 1) Slide Title, 2) 4 short bullet points in simple English, and 3) Speaker notes in Tamil-mixed English to help me present confidently.' },
      { label: 'Google Sheets சூத்திரக் கட்டளை', text: 'I have student marks in Google Sheets from column B2 to F2. Give me the exact formulas to calculate: 1) Total marks, 2) Average percentage, and 3) "Pass" if average is 40 or above, else "Fail".' }
    ],
    quiz: [
      {
        q: '1. Google Sheets-இல் B2 முதல் F2 வரையுள்ள மதிப்பெண்களின் சராசரி 40 அல்லது அதற்கு மேல் இருந்தால் "Pass" எனக் காட்ட உதவும் சரியான சூத்திரம் எது?',
        options: ['=SUM(B2:F2)', '=IF(AVERAGE(B2:F2)>=40, "Pass", "Fail")', '=COUNT(B2:F2)', '=MAX(B2:F2)'],
        ans: 1
      }
    ],
    portfolioTask: 'உருவாக்கிய 6-Slide விளக்கக்காட்சியின் கோப்பு/இணைப்பு மற்றும் Google Sheets சூத்திரம் இயங்கியதற்கான ஆதாரத்தைப் பதிவேற்றுதல்.'
  },
  {
    week: 7,
    part: 'பகுதி 2 • மாதம் 2 (பிப்ரவரி)',
    title: 'வாரம் 7: வணிகம் & கணினித் திறன் மேம்பாடு',
    shortTitle: 'மின்னஞ்சல், வணிகம் & HTML/Python',
    theory: [
      '<strong>தொழில்முறை மின்னஞ்சல் தொடர்பாடல் (Professional Email Writing):</strong> கல்லூரி முதல்வர், நிறுவனங்கள், பணி வழங்குநர்களுக்கு முறையான (Formal) ஆங்கிலத்தில் Subject, Salutation, Body, Sign-off அமைப்புடன் மின்னஞ்சல் எழுதும் நெறிமுறைகள்.',
      '<strong>சிறு தொழில் திட்டமிடல் (Business Ideation):</strong> குறைந்த முதலீட்டுத் தொழில் யோசனைகளைச் செயல்படுத்தும் திட்டமாக (Business Proposal) மாற்றுதல்.',
      '<strong>அடிப்படை நிரலாக்கம் (Basic Coding Logic):</strong> கணினி அறிவியல் பின்னணி இல்லாத மாணவர்களும் எளிய HTML இணையப்பக்கம் அல்லது Python நிரல்களை AI உதவியுடன் உருவாக்கி இயக்கிப் பார்த்தல்.'
    ],
    labSteps: [
      { step: 'படி 1 (15 நிமிடம்) – முறையான மின்னஞ்சல் எழுதுதல்', desc: 'மென்பொருள் நிறுவன HR மேலாளருக்கு 2 வாரப் பயிற்சி (Internship) அனுமதி கேட்டு முறையான ஆங்கில மின்னஞ்சல் எழுதுதல்.' },
      { step: 'படி 2 (10 நிமிடம்) – சிறு தொழில் திட்டம்', desc: 'கோயமுத்தூர் கல்லூரி மாணவர்களுக்கு ஏற்ற 3 குறைந்த முதலீட்டுத் தொழில் யோசனைகளையும் 4-புள்ளிச் செயல் திட்டத்தையும் உருவாக்குதல்.' },
      { step: 'படி 3 (15 நிமிடம்) – எளிய HTML இணையப்பக்க உருவாக்கம்', desc: 'மாணவரின் தனிப்பட்ட சுயவிவர இணையப்பக்கத்திற்கான (Portfolio Webpage) HTML குறியீட்டை உருவாக்கி, Notepad-இல் .html ஆகச் சேமித்து உலாவியில் (Browser) திறந்து பார்த்தல்.' }
    ],
    prompts: [
      { label: 'முறையான மின்னஞ்சல் கட்டளை', text: 'Write a formal email to the HR Manager of a software company requesting permission for a 2-week internship. Keep the tone polite, clear, and concise.' },
      { label: 'சிறு தொழில் திட்டக் கட்டளை', text: 'Suggest 3 low-investment small business ideas suitable for college students in Coimbatore. Provide a 4-point action plan for the best idea.' },
      { label: 'எளிய HTML நிரல் கட்டளை', text: 'Write a simple HTML code for a student personal portfolio webpage with Name, Department, Skills, and Contact details. Explain each tag in simple Tamil.' }
    ],
    quiz: [
      {
        q: '1. AI உதவியுடன் உருவாக்கிய HTML அல்லது Python நிரலை e-Portfolio-வில் சமர்ப்பிப்பதற்கு முன் என்ன செய்ய வேண்டும்?',
        options: ['இயக்கிப் பார்க்காமலேயே சமர்ப்பிக்க வேண்டும்', 'உலாவியில் அல்லது நிரல் சூழலில் இயக்கிப் பிழையின்றிச் செயல்படுகிறதா எனச் சரிபார்க்க வேண்டும்', 'குறியீட்டை அழித்துவிட வேண்டும்', 'பிறர் பெயரை இட வேண்டும்'],
        ans: 1
      }
    ],
    portfolioTask: 'முறையான ஆங்கில மின்னஞ்சல் வரைவு மற்றும் உலாவியில் இயக்கிச் சரிபார்க்கப்பட்ட மாணவர் சுயவிவர HTML கோப்பைப் பதிவேற்றுதல்.'
  },
  {
    week: 8,
    part: 'பகுதி 2 • மாதம் 2 (பிப்ரவரி)',
    title: 'வாரம் 8: வேலைவாய்ப்புத் திறனும் இறுதி மதிப்பீடும் (Career Readiness)',
    shortTitle: 'ATS Resume & Mock Interview',
    theory: [
      '<strong>சுயவிவரக் குறிப்பு (Resume & ATS):</strong> நிறுவனங்களின் மென்பொருள் வடிகட்டிகளுக்கு (Applicant Tracking System - ATS) ஏற்றவாறு திறன்களையும் (Skills) செயல்பாடுகளையும் எளிய வடிவமைப்பில் (Single-column, Action Verbs) துல்லியமாகப் பதிவு செய்தல்.',
      '<strong>நேர்காணல் தயாரிப்பு (Interview Preparation):</strong> "உங்களைப் பற்றிச் சொல்லுங்கள்" (Tell me about yourself) போன்ற பொதுவான கேள்விகளுக்குத் தன்னம்பிக்கையுடன் பதிலளிக்கும் உத்திகள்.'
    ],
    labSteps: [
      { step: 'படி 1 (20 நிமிடம்) – ATS சுயவிவரக் குறிப்பு (Resume) உருவாக்கம்', desc: 'மாணவரின் கல்வித் தகுதி, மதிப்பெண் விழுக்காடு, கணினித் திறன்கள், பயிலரங்குகளை உள்ளிட்டு 1-பக்க ATS-friendly Resume தயாரித்தல்.' },
      { step: 'படி 2 (20 நிமிடம்) – மாதிரி நேர்காணல் (Mock Interview) & தொகுப்பு', desc: 'AI-யை நேர்காணலராகப் பயன்படுத்தி 3 கேள்விகளுக்குப் பதிலளித்து பின்னூட்டம் (Feedback) பெறுதல் மற்றும் 8 வார e-Portfolio ஆவணங்களைத் தொகுத்தல்.' }
    ],
    prompts: [
      { label: 'ATS Resume உருவாக்கக் கட்டளை', text: 'Act as a career counselor. Help me create a clean, ATS-friendly 1-page resume for a fresher. Here are my details: [பெயர், துறை, மதிப்பெண் விழுக்காடு, கணினித் திறன்கள், பங்கேற்ற பயிலரங்குகள்]. Use strong action verbs.' },
      { label: 'மாதிரி நேர்காணல் (Mock Interview)', text: 'Conduct a mock interview for an entry-level executive role. Ask me 3 questions one by one. After I answer all 3, give me feedback on my English clarity, confidence, and areas for improvement.' }
    ],
    quiz: [
      {
        q: '1. வேலைவாய்ப்புத் துறையில் "ATS" என்பதன் விரிவாக்கம் என்ன?',
        options: ['Automated Text System', 'Applicant Tracking System', 'Advanced Tamil Software', 'Academic Training Schedule'],
        ans: 1
      }
    ],
    portfolioTask: '1-பக்க ATS-க்கு ஏற்ற Resume கோப்பு, Mock Interview பின்னூட்டம் மற்றும் 1 முதல் 8 வாரங்கள் வரையிலான முழுமையான e-Portfolio தொகுப்பைச் சமர்ப்பித்தல்.'
  },
  {
    week: 9,
    part: 'மதிப்பீட்டுப் பகுதி • அக மதிப்பீடு (10 மதிப்பெண்கள்)',
    title: 'வாரம் 9: அக மதிப்பீடு – கருத்தரங்கம் & செயல்விளக்கம்',
    shortTitle: 'வாரம் 9: கருத்தரங்க மதிப்பீடு',
    theory: [
      '<strong>கருத்தரங்க நோக்கம்:</strong> மாணவர்கள் 1 முதல் 8 வாரங்கள் வரை கற்றுக்கொண்ட செய்யறிவுக் கருவிகளின் பயன்பாடு, Prompt Engineering, கல்விப் பயன்பாடு, ஆய்வுத் திறன், ஆவண உருவாக்கம் மற்றும் வேலைவாய்ப்புத் திறன்களை வகுப்பறையில் செயல்விளக்கமாக வழங்குதல்.',
      '<strong>மதிப்பீட்டு அளவுகோல்கள் (10 மதிப்பெண்கள்):</strong> பாடப்பொருள் புரிதல் (2), AI கருவிப் பயன்பாடு (2), e-Portfolio ஆதாரங்கள் (2), விளக்கத் திறன் (2), கேள்விகளுக்குப் பதிலளித்தல் (2).'
    ],
    labSteps: [
      { step: 'படி 1 – செயல்பாடுத் தேர்வு', desc: 'ஒவ்வொரு மாணவரும் தங்களது e-Portfolio-வில் இடம்பெற்றுள்ள 8 செயல்பாடுகளில் சிறந்த ஒன்றைத் தேர்ந்தெடுத்தல்.' },
      { step: 'படி 2 – நேரடிச் செயல்விளக்கம்', desc: 'பயன்படுத்திய AI கருவி, உருவாக்கிய Prompt, கிடைத்த வெளியீடு, மூல ஆதாரச் சரிபார்ப்பு மற்றும் இறுதித் திருத்தங்களை விளக்குதல்.' },
      { step: 'படி 3 – ரூப்ரிக்ஸ் மதிப்பீடு', desc: 'பயிற்றுநர்கள் 10 மதிப்பெண்களுக்கான ரூப்ரிக்ஸ் அடிப்படையில் மதிப்பெண் வழங்குதல்.' }
    ],
    prompts: [
      { label: 'கருத்தரங்க உரைத் தயாரிப்புக் கட்டளை', text: 'Help me prepare a 3-minute seminar presentation script in simple Tamil-mixed English explaining how I used AI tools, verified the facts with my textbook, and corrected the output for my e-Portfolio task: [செயல்பாட்டின் தலைப்பு]' }
    ],
    quiz: [
      {
        q: '1. ஒன்பதாம் வாரக் கருத்தரங்க மதிப்பீட்டிற்கு மொத்தம் எத்தனை மதிப்பெண்கள் ஒதுக்கப்பட்டுள்ளன?',
        options: ['5 மதிப்பெண்கள்', '10 மதிப்பெண்கள்', '20 மதிப்பெண்கள்', '30 மதிப்பெண்கள்'],
        ans: 1
      }
    ],
    portfolioTask: 'வாரம் 9 கருத்தரங்கில் வழங்கிய செயல்விளக்கக் குறிப்புகளையும் இறுதி செய்யப்பட்ட 8 வார e-Portfolio இணைப்பையும் உறுதிப்படுத்துதல்.'
  },
  {
    week: 10,
    part: 'மதிப்பீட்டுப் பகுதி • புற மதிப்பீடு (60 மதிப்பெண்கள்)',
    title: 'வாரம் 10: புற மதிப்பீடு – செயல்முறைத் தேர்வு & வாய்மொழித் தேர்வு (Viva)',
    shortTitle: 'வாரம் 10: இறுதிச் செயல்முறை & Viva',
    theory: [
      '<strong>புற மதிப்பீட்டு அமைப்பு (60 மதிப்பெண்கள்):</strong> பத்தாம் வாரத்தில் நேரடிச் செயல்முறைத் தேர்வு (50 மதிப்பெண்கள்) மற்றும் வாய்மொழித் தேர்வு – Viva Voce (10 மதிப்பெண்கள்) நடத்தப்படும்.',
      '<strong>செயல்முறைப் பணிகள்:</strong> 1) வழங்கப்பட்ட பாடப்பகுதியை எளிமைப்படுத்தி PPT உருவாக்குதல் (20), 2) முறையான மின்னஞ்சல் உருவாக்குதல் (10), 3) ATS அடிப்படையிலான Resume தயாரித்தல் (10), 4) R-C-T-F Prompt உருவாக்கம் & ஆதாரச் சரிபார்ப்பு (10).',
      '<strong>தேர்ச்சி விதி:</strong> புற மதிப்பீட்டில் குறைந்தபட்சம் 24/60 மதிப்பெண்களும், மொத்தத்தில் 50/100 மதிப்பெண்களும் பெற வேண்டும்.'
    ],
    labSteps: [
      { step: 'பணி 1 – பாட எளிமைப்படுத்தல் & PPT (20 மதிப்பெண்)', desc: 'தேர்வில் வழங்கப்படும் பாடப்பகுதியை எளிமைப்படுத்தி, மூலத்துடன் சரிபார்த்துச் சுருக்கமான PPT உருவாக்குதல்.' },
      { step: 'பணி 2 – முறையான மின்னஞ்சல் (10 மதிப்பெண்)', desc: 'கொடுக்கப்படும் சூழலுக்கு ஏற்பப் பிழையற்ற தொழில்முறை ஆங்கில மின்னஞ்சல் எழுதுதல்.' },
      { step: 'பணி 3 – ATS Resume & AI சரிபார்ப்பு (20 மதிப்பெண்)', desc: 'ATS-க்கு ஏற்ற Resume தயாரித்தல் மற்றும் R-C-T-F Prompt வழி பெற்ற வெளியீட்டைச் சரிபார்த்துத் திருத்துதல்.' },
      { step: 'பணி 4 – வாய்மொழித் தேர்வு / Viva Voce (10 மதிப்பெண்)', desc: 'e-Portfolio பதிவுகள், AI அறநெறிகள், தகவல் சரிபார்ப்பு முறை குறித்துத் தேர்வாளரின் வினாக்களுக்குப் பதிலளித்தல்.' }
    ],
    prompts: [
      { label: 'Viva Voce பயிற்சி வினாக்கள்', text: 'Ask me 5 Viva Voce questions in Tamil and English about Prompt Engineering (R-C-T-F), AI Hallucination, Fact Verification, and Academic Integrity to prepare for my final practical exam.' }
    ],
    quiz: [
      {
        q: '1. சான்றிதழ் பெறுவதற்குப் புற மதிப்பீட்டில் (60 மதிப்பெண்களுக்கு) குறைந்தபட்சம் எத்தனை மதிப்பெண்கள் பெற வேண்டும்?',
        options: ['16 மதிப்பெண்கள்', '20 மதிப்பெண்கள்', '24 மதிப்பெண்கள்', '30 மதிப்பெண்கள்'],
        ans: 2
      }
    ],
    portfolioTask: 'பத்தாம் வார நேரடிச் செயல்முறைத் தேர்வில் உருவாக்கிய PPT, மின்னஞ்சல், Resume கோப்புகளை மதிப்பீட்டாளரிடம் சமர்ப்பித்தல்.'
  }
];

let currentWeekIdx = 0;
let currentFontSize = 1.06;
let currentRightSubTab = 'prompts';
let isSpeaking = false;

// 1. தாவல் மாற்றம் (பாடக்குறிப்புகள் / e-Portfolio / மதிப்பீட்டு ரூப்ரிக்ஸ்)
function switchViewTab(tabName) {
  document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.nav-pill').forEach(el => el.classList.remove('active'));

  const targetSec = document.getElementById(`view-${tabName}`);
  const targetBtn = document.getElementById(`tab-${tabName}`);
  if (targetSec) targetSec.classList.add('active');
  if (targetBtn) targetBtn.classList.add('active');

  if (tabName === 'evaluation') {
    calculateCourseResult();
  }
  if (tabName === 'submissions') {
    renderSubmissionsTable();
  }
  if (tabName === 'certificate') {
    renderCertRequestsTable();
  }
}

// 2. Hero அட்டை வழியே குறிப்பிட்ட வாரத்திற்குச் செல்லுதல்
function jumpToWeek(weekIndex, cardEl) {
  switchViewTab('lessons');
  document.querySelectorAll('.mini-genre-card').forEach(c => c.classList.remove('active'));
  if (cardEl) cardEl.classList.add('active');
  selectWeek(weekIndex);
  const ws = document.getElementById('course-workspace');
  if (ws) ws.scrollIntoView({ behavior: 'smooth' });
}

// 3. இடதுபுற 10 வாரப் பட்டியலை வரைதல் & தேடுதல்
function renderWeekList(items = COURSE_WEEKS, query = '') {
  const ul = document.getElementById('weekList');
  if (!ul) return;
  ul.innerHTML = '';

  items.forEach(item => {
    const actualIdx = item.week - 1;
    const li = document.createElement('li');
    li.className = 'story-item' + (actualIdx === currentWeekIdx ? ' active' : '');
    const snippetHtml = query
      ? `<div class="story-snippet">பொருத்தம்: ${item.part}</div>`
      : '';
    li.innerHTML = `
      <div class="story-item-top">
        <span class="story-num">வாரம் ${String(item.week).padStart(2, '0')}</span>
        <span>${item.shortTitle}</span>
      </div>
      ${snippetHtml}
    `;
    li.onclick = () => selectWeek(actualIdx);
    ul.appendChild(li);
  });
}

function filterWeeks() {
  const q = (document.getElementById('searchInput').value || '').trim().toLowerCase();
  if (!q) {
    document.getElementById('weekCountStatus').textContent = 'மொத்தம் 10 வாரங்கள்';
    renderWeekList(COURSE_WEEKS);
    return;
  }
  const filtered = COURSE_WEEKS.filter(w => {
    const blob = [w.title, w.shortTitle, ...w.theory, ...w.labSteps.map(s => s.desc), ...w.prompts.map(p => p.text)].join(' ').toLowerCase();
    return blob.includes(q);
  });
  document.getElementById('weekCountStatus').textContent = `${filtered.length} வாரங்கள் பொருந்தின`;
  renderWeekList(filtered, q);
}

// 4. தேர்ந்தெடுக்கப்பட்ட வாரத்தின் பாடக்குறிப்புகளைத் திரையில் காட்டுதல்
function selectWeek(idx) {
  if (idx < 0 || idx >= COURSE_WEEKS.length) return;
  stopSpeaking();
  currentWeekIdx = idx;
  const w = COURSE_WEEKS[idx];

  document.getElementById('weekBadge').textContent = `${w.part} • வாரம் ${w.week}`;
  document.getElementById('weekTitle').textContent = w.title;
  document.getElementById('weekIndicator').textContent = `வாரம் ${w.week} / 10`;
  const pBar = document.getElementById('weekProgressBar');
  if (pBar) pBar.style.width = `${w.week * 10}%`;
  document.getElementById('prevWeekBtn').disabled = idx === 0;
  document.getElementById('nextWeekBtn').disabled = idx === COURSE_WEEKS.length - 1;

  const theoryHtml = w.theory.map(t => `<li>${t}</li>`).join('');
  const labHtml = w.labSteps.map(s => `
    <div class="step-box">
      <strong class="step-title">${s.step}</strong>
      <div>${s.desc}</div>
    </div>
  `).join('');

  document.getElementById('weekContent').innerHTML = `
    <div class="lesson-block">
      <h3>1. கருத்தியல் விளக்கம் (20 நிமிடங்கள்)</h3>
      <ul>${theoryHtml}</ul>
    </div>
    <div class="lesson-block">
      <h3>2. கணினி ஆய்வகச் செயல்முறைப் பயிற்சி (40 நிமிடங்கள்)</h3>
      ${labHtml}
    </div>
  `;

  renderWeekList();
  renderRightPanel();
  const panel = document.querySelector('.reader-panel');
  if (panel) panel.scrollTop = 0;
}

function changeWeek(delta) {
  selectWeek(currentWeekIdx + delta);
}

// 5. வலதுபுறப் பலகை (ஆய்வக Prompts / வாராந்திர MCQ / e-Portfolio பணி)
const WEEKLY_MCQS_BANK = {
  1: [
    { q: '1. மனித நுண்ணறிவைப் போலச் சிந்தித்துச் செயல்படும் கணினித் தொழில்நுட்பத்தின் பொதுவான பெயர் என்ன?', opts: ['Artificial Intelligence (AI)', 'MS Paint', 'Calculator', 'Bluetooth'], ans: 0 },
    { q: '2. புதிய உரை, படம் அல்லது குறியீட்டை உருவாக்கும் செய்யறிவுப் பிரிவு எது?', opts: ['Database', 'Generative AI (உருவாக்கச் செய்யறிவு)', 'Hardware', 'Router'], ans: 1 },
    { q: '3. LLM என்பதன் விரிவாக்கம் என்ன?', opts: ['Local Learning Machine', 'Large Language Model', 'Linear Logic Method', 'Light Level Monitor'], ans: 1 },
    { q: '4. கீழ்க்கண்டவற்றில் எது ஒரு Large Language Model (LLM) அடிப்படையிலான கருவி?', opts: ['Google Gemini', 'VLC Media Player', 'Notepad', 'WinRAR'], ans: 0 },
    { q: '5. AI, Generative AI, LLM ஆகியவற்றின் சரியான படிநிலை எது?', opts: ['LLM → AI → GenAI', 'AI → Generative AI → LLM', 'GenAI → LLM → AI', 'மூன்றும் ஒன்றே'], ans: 1 },
    { q: '6. செய்யறிவு (AI) இல்லாத உண்மைத் தகவல்களைக் கற்பனையாக உருவாக்கித் தரும் பிழை எவ்வாறு அழைக்கப்படுகிறது?', opts: ['Hallucination (மாயத்தோற்றப் பிழை)', 'Compilation', 'Encryption', 'Formatting'], ans: 0 },
    { q: '7. AI வழங்கிய பதிலை நம்புவதற்கு முன் மாணவர் கட்டாயம் என்ன செய்ய வேண்டும்?', opts: ['அப்படியே நகலெடுக்க வேண்டும்', 'பாடநூல் அல்லது நம்பகமான ஆதாரத்துடன் சரிபார்க்க வேண்டும்', 'யாருக்கும் காட்டக் கூடாது', 'பயன்படுத்துவதை நிறுத்த வேண்டும்'], ans: 1 },
    { q: '8. பொது AI கருவிகளில் (ChatGPT / Gemini) எவற்றைப் பதிவேற்றக் கூடாது?', opts: ['பொது அறிவுக் கேள்விகள்', 'ஆதார் எண், வங்கி விவரங்கள், கடவுச்சொற்கள்', 'இலக்கண விதிகள்', 'பாடத் தலைப்புகள்'], ans: 1 },
    { q: '9. மின்னஞ்சலில் தேவையற்ற விளம்பரங்களைப் பிரிக்கும் Spam Filter எந்தத் தொழில்நுட்பம்?', opts: ['பாரம்பரிய AI (Traditional AI)', '3D Printing', 'USB', 'Scanner'], ans: 0 },
    { q: '10. AI-ஐ மாணவர்கள் எதற்காகப் பயன்படுத்துவது கல்வி நேர்மைக்கு உகந்தது?', opts: ['தேர்வில் காப்பியடிக்க', 'கருத்துகளைப் புரிந்துகொள்ளவும் சுயமாகக் கற்கவும்', 'மற்றவர் கட்டுரையைத் திருட', 'ஆசிரியரை ஏமாற்ற'], ans: 1 }
  ],
  2: [
    { q: '1. AI கருவிக்கு நாம் வழங்கும் கட்டளை அல்லது வினா எவ்வாறு அழைக்கப்படுகிறது?', opts: ['Prompt (கட்டளை)', 'Pixel', 'Modem', 'Cache'], ans: 0 },
    { q: '2. R-C-T-F கட்டளை வடிவமைப்பில் "R" எதைக் குறிக்கிறது?', opts: ['Result', 'Role (பாத்திரம்)', 'Random', 'Repeat'], ans: 1 },
    { q: '3. R-C-T-F கட்டமைப்பில் "C" எதைக் குறிக்கிறது?', opts: ['Context (பின்னணி / சூழல்)', 'Copy', 'Code', 'Color'], ans: 0 },
    { q: '4. R-C-T-F கட்டமைப்பில் "T" எதைக் குறிக்கிறது?', opts: ['Time', 'Task (பணி)', 'Table', 'Text'], ans: 1 },
    { q: '5. R-C-T-F கட்டமைப்பில் "F" எதைக் குறிக்கிறது?', opts: ['File', 'Format (வெளியீட்டு வடிவம்)', 'Font', 'Folder'], ans: 1 },
    { q: '6. "Act as a friendly college professor" என்பது R-C-T-F-இல் எந்தப் பகுதி?', opts: ['Role', 'Context', 'Task', 'Format'], ans: 0 },
    { q: '7. "Present in 5 bullet points with a table" என்பது R-C-T-F-இல் எந்தப் பகுதி?', opts: ['Role', 'Context', 'Task', 'Format'], ans: 3 },
    { q: '8. இருமொழிப் பாலம் (Bilingual Bridge) கட்டளையின் முக்கியப் பயன் என்ன?', opts: ['ஆங்கிலப் பாடத்தைத் தமிழ் விளக்கத்துடன் எளிதாகப் புரிந்துகொள்ளல்', 'கணினியை அணைத்தல்', 'படங்களை அழித்தல்', 'இணைய வேகத்தைக் குறைத்தல்'], ans: 0 },
    { q: '9. முதல் கட்டளையில் திருப்தியான விடை கிடைக்காவிட்டால் என்ன செய்ய வேண்டும்?', opts: ['பயன்படுத்துவதை நிறுத்த வேண்டும்', 'Follow-up Prompt மூலம் கட்டளையைத் திருத்தி மேம்படுத்த வேண்டும்', 'கணினியை மறுதொடக்கம் செய்ய வேண்டும்', 'ஒரே சொல்லை மீண்டும் இட வேண்டும்'], ans: 1 },
    { q: '10. தெளிவான Prompt-இன் முக்கியப் பண்பு எது?', opts: ['மிகக் குழப்பமாக இருத்தல்', 'குறிப்பிட்ட இலக்கு, சூழல் மற்றும் வடிவம் கொண்டிருத்தல்', 'ஒரே ஒரு எழுத்து மட்டும் இருத்தல்', 'பின்னணித் தகவல் இல்லாதிருத்தல்'], ans: 1 }
  ],
  3: [
    { q: '1. ஆங்கிலப் பத்தியில் உள்ள இலக்கணப் பிழைகளைத் திருத்த AI-க்கு என்ன கட்டளை இடலாம்?', opts: ['Check grammar and explain mistakes in Tamil', 'Delete all words', 'Play music', 'Draw a circle'], ans: 0 },
    { q: '2. புதிய ஆங்கிலக் கலைச்சொற்களைக் கற்க எந்த வடிவம் மிகவும் பயனுள்ளது?', opts: ['சொல் – தமிழ் பொருள் – எடுத்துக்காட்டு வாக்கியம் கொண்ட அட்டவணை', 'எண்கள் மட்டும்', 'படங்கள் மட்டும்', 'காலியான பக்கம்'], ans: 0 },
    { q: '3. ஆங்கில உரையாடல் பயிற்சிக்கு (Speaking Practice) AI-ஐ எவ்வாறு பயன்படுத்தலாம்?', opts: ['Role-play நேர்காணல் அல்லது உரையாடல் துணையாக', 'கால்குலேட்டராக', 'வால்பேப்பராக', 'கடிகாரமாக'], ans: 0 },
    { q: '4. "Paraphrasing" என்றால் என்ன?', opts: ['பொருள் மாறாமல் எளிய, தெளிவான நடையில் மாற்றி எழுதுதல்', 'முழுவதுமாக நீக்குதல்', 'எழுத்துருவைப் பெரிதாக்குதல்', 'அச்சிடுதல்'], ans: 0 },
    { q: '5. கல்லூரித் தேர்வில் எழுதுவதற்கு ஏற்ற ஆங்கில நடை எது?', opts: ['Academic & Clear English (தெளிவான கல்வி நடை)', 'SMS சுருக்கெழுத்துகள் (u, r, plz)', 'பேச்சு வழக்கு மட்டும்', 'குறியீடுகள் மட்டும்'], ans: 0 },
    { q: '6. AI தரும் ஆங்கில மொழிபெயர்ப்பில் கவனிக்க வேண்டிய முக்கியக் கூறு எது?', opts: ['துறைசார் கலைச்சொற்களின் சரியான பொருள்', 'எழுத்தின் நிறம்', 'கோப்பின் அளவு', 'திரையின் வெளிச்சம்'], ans: 0 },
    { q: '7. வாரத்திற்கு எத்தனை புதிய ஆங்கிலச் சொற்களைக் கற்று வாக்கியத்தில் அமைப்பது சிறந்தது?', opts: ['15–20 சொற்கள்', '0 சொற்கள்', '1000 சொற்கள் ஒரே நாளில்', 'எழுத்துகள் மட்டும்'], ans: 0 },
    { q: '8. சாதாரண ஆங்கில வாக்கியத்தை முறையான (Formal) வாக்கியமாக மாற்ற எந்தச் சொல் உதவும்?', opts: ['Rewrite in polite formal academic English', 'Make it funny slang', 'Translate to Morse code', 'Remove verbs'], ans: 0 },
    { q: '9. AI உதவியுடன் கற்ற ஆங்கிலச் சொற்களை நினைவில் நிறுத்தச் சிறந்த வழி எது?', opts: ['சொந்தமாக 2 வாக்கியங்களில் எழுதிப் பழகுதல்', 'ஒருமுறை மட்டும் பார்த்து மூடுதல்', 'சேமிக்காமல் விடுதல்', 'மற்றவரிடம் கொடுத்துவிடுதல்'], ans: 0 },
    { q: '10. மொழித்திறன் பயிற்சியில் AI எவ்வாறு செயல்படுகிறது?', opts: ['தனிப்பட்ட மொழிப் பயிற்சியாளராக (Personal Tutor)', 'தேர்வு எழுதும் நபராக', 'கணினி வைரஸாக', 'இணைய உலாவியாக'], ans: 0 }
  ],
  4: [
    { q: '1. கடினமான பாடப்பகுதியை எளிமையாகப் புரிந்துகொள்ள AI-இடம் எவ்வாறு கேட்கலாம்?', opts: ['Explain this concept in simple Tamil with a daily-life example', 'Write 5000 complex words', 'Hide the answer', 'Only give dates'], ans: 0 },
    { q: '2. "Feynman Technique" (ஃபெய்ன்மேன் முறை) என்பது எதைக் குறிக்கிறது?', opts: ['ஒரு கருத்தை மிக எளிமையாகப் பிறருக்கு விளக்குவது போல் கற்றல்', 'மனப்பாடம் மட்டும் செய்தல்', 'படிக்காமல் தேர்வு எழுதுதல்', 'வேகமாகத் தட்டச்சு செய்தல்'], ans: 0 },
    { q: '3. தேர்வுக்கு முன் விரைவாகத் திருப்புதல் (Revision) செய்ய AI-இல் எதை உருவாக்கலாம்?', opts: ['5 முக்கியக் குறிப்புகள் & Mind Map சுருக்கம்', 'விளம்பரப் பதாகை', 'பாடல் வரிகள்', 'கணினி நிரல்'], ans: 0 },
    { q: '4. சுயமதிப்பீட்டிற்காக AI-இடம் எத்தகைய வினாக்களை உருவாக்கச் சொல்லலாம்?', opts: ['பதில்கள் மற்றும் விளக்கத்துடன் கூடிய 5 MCQ வினாக்கள்', 'விடை இல்லாத கேள்விகள் மட்டும்', 'தொடர்பில்லாத வினாக்கள்', 'வெற்றுத் தாள்'], ans: 0 },
    { q: '5. AI உருவாக்கிய பாடக் குறிப்புகளை எதனுடன் ஒப்பிட்டுச் சரிபார்க்க வேண்டும்?', opts: ['பல்கலைக்கழகப் பாடத்திட்டம் மற்றும் பாடநூல்', 'சமூக வலைத்தள வதந்திகள்', 'விளையாட்டுச் செய்திகள்', 'திரைப்பட விமர்சனங்கள்'], ans: 0 },
    { q: '6. இரு கோட்பாடுகளுக்கு இடையேயான வேறுபாட்டைக் கற்கச் சிறந்த வடிவம் எது?', opts: ['ஒப்பீட்டு அட்டவணை (Comparison Table)', 'நீளமான ஒரே பத்தி', 'புள்ளிகள் இல்லாத உரை', 'எண்கள் மட்டும்'], ans: 0 },
    { q: '7. "Mnemonic" (நினைவுக் குறிப்பு) உருவாக்க AI எவ்வாறு உதவுகிறது?', opts: ['முதல் எழுத்துகளை இணைத்து எளிய நினைவுச் சொற்கள் உருவாக்கித் தரும்', 'பாடத்தை நீக்கும்', 'கணினியை மூடும்', 'ஒலியை நிறுத்தும்'], ans: 0 },
    { q: '8. தேர்வு தயாரிப்பில் AI-ஐ நம்பிச் செய்யக் கூடாத தவறு எது?', opts: ['பாடநூலைப் படிக்காமல் AI சுருக்கத்தை மட்டும் நம்புதல்', 'மாதிரி வினாக்களைத் தீர்த்துப் பார்த்தல்', 'சந்தேகங்களைக் கேட்டுத் தெளிவுபெறுதல்', 'குறிப்புகளைத் தமிழில் மொழிபெயர்த்துப் புரிந்துகொள்ளுதல்'], ans: 0 },
    { q: '9. 10 மதிப்பெண் கட்டுரை வினாவிற்கு AI-இடம் எதைக் கேட்பது சிறந்தது?', opts: ['முன்னுரை, துணைத் தலைப்புகள், முடிவுரை கொண்ட கட்டமைப்பு (Outline)', 'ஒரே ஒரு வரி பதில்', 'படம் மட்டும்', 'கவிதை மட்டும்'], ans: 0 },
    { q: '10. கற்றல் திறனை மேம்படுத்த AI-இடம் கேட்க வேண்டிய சிறந்த தொடர் கேள்வி எது?', opts: ['இப்போது என்னை 3 கேள்விகள் கேட்டு என் புரிதலைச் சோதிக்கவும்', 'எனக்குப் பதில் சொல்லாதே', 'பாடத்தை மாற்று', 'திரையை மூடு'], ans: 0 }
  ],
  5: [
    { q: '1. Google NotebookLM கருவியின் மிக முக்கியச் சிறப்பு என்ன?', opts: ['நாம் பதிவேற்றும் PDF/ஆதாரங்களை மட்டுமே அடிப்படையாகக் கொண்டு விடையளித்தல்', 'இணைய விளையாட்டுகளை இயக்குதல்', 'புகைப்படங்களைத் திருத்துதல்', 'வீடியோ அழைப்பு செய்தல்'], ans: 0 },
    { q: '2. NotebookLM-இல் ஒரு பதிலுக்கு அருகில் தோன்றும் சிறிய எண்கள் (1, 2, 3...) எதைக் குறிக்கின்றன?', opts: ['மூல ஆவணத்தின் எந்தப் பகுதியிலிருந்து தகவல் எடுக்கப்பட்டது என்ற சான்று (Citation)', 'பக்கத்தின் எண் மட்டும்', 'வினாவின் மதிப்பெண்', 'தவறான பதில்கள்'], ans: 0 },
    { q: '3. NotebookLM-இல் உள்ள "Audio Overview" வசதியின் பயன் என்ன?', opts: ['பதிவேற்றிய பாடக்குறிப்புகளை இருவர் உரையாடும் ஒலிச் சுருக்கமாகக் (Podcast) கேட்டல்', 'பாடல்களைப் பதிவிறக்குதல்', 'ஒலியைப் பதிவு செய்தல்', 'அலாரம் வைத்தல்'], ans: 0 },
    { q: '4. NotebookLM கருவியில் எவற்றை மூல ஆதாரங்களாக (Sources) இணைக்க முடியும்?', opts: ['PDF கோப்புகள், Google Docs, வலைத்தள இணைப்புகள், YouTube இணைப்புகள்', 'MP3 பாடல்கள் மட்டும்', 'படங்கள் மட்டும்', 'எதையும் இணைக்க முடியாது'], ans: 0 },
    { q: '5. ஆய்வுக் கட்டுரை எழுதும்போது Hallucination பிழையைத் தவிர்க்கச் சிறந்த கருவி எது?', opts: ['Google NotebookLM (Source-grounded AI)', 'சாதாரண விளையாட்டுச் செயலி', 'கால்குலேட்டர்', 'கடிகாரம்'], ans: 0 },
    { q: '6. NotebookLM-இல் "Study Guide" பொத்தானை அழுத்தினால் என்ன உருவாகும்?', opts: ['வினாவிடை, கலைச்சொல் அகராதி மற்றும் கட்டுரைத் தலைப்புகள்', 'புதிய கணினி நிரல்', 'புகைப்பட ஆல்பம்', 'வங்கி அறிக்கை'], ans: 0 },
    { q: '7. பிறர் எழுதிய ஆய்வுக் கருத்துகளை நம் கட்டுரையில் பயன்படுத்தும்போது என்ன செய்ய வேண்டும்?', opts: ['மேற்கோள் (Citation / Reference) குறிப்பிட வேண்டும்', 'நம் பெயரை மட்டும் போட வேண்டும்', 'ஆதாரத்தை மறைக்க வேண்டும்', 'மாற்றாமல் நகலெடுக்க வேண்டும்'], ans: 0 },
    { q: '8. பல PDF கோப்புகளை ஒப்பிட்டு ஆய்வு செய்ய NotebookLM-இல் எத்தனை ஆதாரங்களைச் சேர்க்கலாம்?', opts: ['ஒரே நோட்புக்கில் பல ஆதாரங்களை (Multi-source) இணைக்கலாம்', 'ஒன்று மட்டுமே', 'எதுவும் முடியாது', 'படங்கள் மட்டுமே'], ans: 0 },
    { q: '9. கலைச்சொல் அகராதி (Bilingual Glossary) என்றால் என்ன?', opts: ['கலைச்சொற்களும் அவற்றின் தமிழ்–ஆங்கிலப் பொருள்களும் கொண்ட தொகுப்பு', 'படங்களின் பட்டியல்', 'எண்களின் வரிசை', 'மின்னஞ்சல் முகவரி'], ans: 0 },
    { q: '10. ஆய்வுத் திறனில் AI-இன் சரியான பங்கு எது?', opts: ['ஆதாரங்களைத் தொகுக்கவும் சுருக்கவும் உதவும் ஆய்வுத் துணைவன்', 'ஆய்வாளருக்குப் பதிலாகப் பட்டம் பெறுபவர்', 'தரவுகளை அழிப்பவர்', 'தேவையற்ற கருவி'], ans: 0 }
  ],
  6: [
    { q: '1. கருத்தரங்க விளக்கக்காட்சி (PPT / Google Slides) உருவாக்கும்போது ஒரு ஸ்லைடில் எவ்வளவு தகவல் இருக்க வேண்டும்?', opts: ['சுருக்கமான 4–5 புள்ளிகள் (Bullet Points) மற்றும் தெளிவான தலைப்பு', 'முழுப் பக்கக் கட்டுரை', 'மிகச் சிறிய எழுத்துகள்', 'தலைப்பு இல்லாத பத்திகள்'], ans: 0 },
    { q: '2. Google Sheets-இல் உள்ள எண்களின் கூட்டுத்தொகையைக் காணப் பயன்படும் சூத்திரம் (Formula) எது?', opts: ['=SUM(A1:A10)', '=ADD(A1:A10)', '=TOTAL(A1:A10)', '=PLUS(A1:A10)'], ans: 0 },
    { q: '3. மதிப்பெண்களின் சராசரியைக் கணக்கிட Google Sheets-இல் பயன்படும் சூத்திரம் எது?', opts: ['=AVERAGE(B2:B10)', '=MEAN(B2:B10)', '=MID(B2:B10)', '=DIVIDE(B2:B10)'], ans: 0 },
    { q: '4. தேர்ச்சி (Pass) அல்லது தோல்வி (Fail) என்பதைத் தானாகக் கணக்கிட உதவும் தருக்கச் சூத்திரம் எது?', opts: ['=IF(C2>=50, "Pass", "Fail")', '=SUM(C2)', '=COUNT(C2)', '=MAX(C2)'], ans: 0 },
    { q: '5. Google Docs-இல் "Voice Typing" வசதியின் பயன் என்ன?', opts: ['தமிழில் அல்லது ஆங்கிலத்தில் பேசுவதை நேரடியாக எழுத்தாக மாற்றுதல்', 'படம் வரைதல்', 'அட்டவணை அழித்தல்', 'கோப்பைப் பூட்டுதல்'], ans: 0 },
    { q: '6. விளக்கக்காட்சியில் (Presentation) "Speaker Notes" எதற்காகப் பயன்படுகிறது?', opts: ['பேசுபவர் நினைவில் கொள்ள வேண்டிய விளக்கக் குறிப்புகளை எழுதி வைக்க', 'ஸ்லைடை மறைக்க', 'படத்தை நீக்க', 'எழுத்தை அழிக்க'], ans: 0 },
    { q: '7. AI உருவாக்கித் தரும் Google Sheets சூத்திரத்தை என்ன செய்ய வேண்டும்?', opts: ['உண்மையான தரவுகளில் இட்டு விடை சரியாக வருகிறதா எனச் சரிபார்க்க வேண்டும்', 'சோதிக்காமல் சமர்ப்பிக்க வேண்டும்', 'மாற்றி எழுத வேண்டும்', 'அழித்துவிட வேண்டும்'], ans: 0 },
    { q: '8. தரவுகளைக் காட்சிப்படுத்த (Data Visualization) Google Sheets-இல் எதைப் பயன்படுத்தலாம்?', opts: ['Charts (பட்டை வரைபடம் / வட்ட வரைபடம்)', 'Audio', 'Video', 'Timer'], ans: 0 },
    { q: '9. 6 ஸ்லைடுகள் கொண்ட கருத்தரங்கில் முதல் ஸ்லைடில் என்ன இடம்பெற வேண்டும்?', opts: ['தலைப்பு, மாணவர் பெயர், துறை, கல்லூரிப் பெயர்', 'நன்றி உரை மட்டும்', 'அட்டவணை மட்டும்', 'மூல ஆதாரம் மட்டும்'], ans: 0 },
    { q: '10. Google Workspace (Docs, Sheets, Slides) கருவிகளின் முக்கிய நன்மை எது?', opts: ['மேகக்கணினியில் (Cloud) தானாகச் சேமிக்கப்பட்டு எங்கிருந்தும் பகிர முடியும்', 'இணையம் இல்லாமல் மட்டுமே இயங்கும்', 'ஒரு கணினியில் மட்டுமே திறக்கும்', 'சேமிக்க முடியாது'], ans: 0 }
  ],
  7: [
    { q: '1. முறையான மின்னஞ்சலில் (Formal Email) மிக முக்கியமான முதல் பகுதி எது?', opts: ['தெளிவான பொருள் வரி (Subject Line)', 'நகைச்சுவை', 'படங்கள்', 'எமோஜிகள் மட்டும்'], ans: 0 },
    { q: '2. உள்ளிருப்புப் பயிற்சி (Internship) விண்ணப்ப மின்னஞ்சலில் எவற்றை இணைக்க வேண்டும்?', opts: ['சுயவிவரக் குறிப்பு (Resume) மற்றும் நோக்கக் கடிதம்', 'விளையாட்டுப் படங்கள்', 'பாடல் கோப்புகள்', 'எதுவும் தேவையில்லை'], ans: 0 },
    { q: '3. வலைப்பக்கங்களை (Webpages) உருவாக்கப் பயன்படும் அடிப்படைக் குறியீட்டு மொழி எது?', opts: ['HTML (HyperText Markup Language)', 'MP4', 'JPEG', 'PDF'], ans: 0 },
    { q: '4. HTML-இல் மிகப்பெரிய தலைப்பைக் காட்டப் பயன்படும் ஒட்டு (Tag) எது?', opts: ['<h1>', '<p>', '<br>', '<hr>'], ans: 0 },
    { q: '5. HTML-இல் ஒரு பத்தியை (Paragraph) உருவாக்கப் பயன்படும் ஒட்டு எது?', opts: ['<p>', '<img>', '<table>', '<link>'], ans: 0 },
    { q: '6. AI உதவியுடன் உருவாக்கிய HTML குறியீட்டை எவ்வாறு இயக்கப் பார்க்கலாம்?', opts: ['index.html எனச் சேமித்து இணைய உலாவியில் (Browser) திறந்து பார்க்கலாம்', 'MS Paint-இல் திறக்கலாம்', 'ஒலி கோப்பாக மாற்றலாம்', 'அச்சிட மட்டுமே முடியும்'], ans: 0 },
    { q: '7. சிறு வணிகத்திற்கான விளம்பர வாசகங்கள் (Marketing Copy) உருவாக்கும்போது AI-க்கு எதைக் குறிப்பிட வேண்டும்?', opts: ['இலக்கு வாடிக்கையாளர்கள் (Target Audience) மற்றும் பொருளின் தனிச்சிறப்பு', 'கணினியின் விலை', 'கடவுச்சொல்', 'தேவையற்ற எண்கள்'], ans: 0 },
    { q: '8. முறையான மின்னஞ்சலின் இறுதியில் எவ்வாறு முடிப்பது சிறந்தது?', opts: ['Sincerely / Yours faithfully மற்றும் பெயர், தொடர்பு எண்', 'Bye bro', 'See you', 'கையொப்பம் இல்லாமல்'], ans: 0 },
    { q: '9. HTML கோப்பில் வலைப்பக்கத்தின் வடிவமைப்பு மற்றும் வண்ணங்களை மாற்றப் பயன்படுவது எது?', opts: ['CSS (Cascading Style Sheets)', 'SQL', 'ZIP', 'TXT'], ans: 0 },
    { q: '10. வணிகத் தொடர்பாடலில் AI-ஐப் பயன்படுத்தும்போது தவிர்க்க வேண்டியது எது?', opts: ['வாடிக்கையாளரின் தனிப்பட்ட தரவுகளைப் பொது AI-இல் இடுவது', 'இலக்கணப் பிழைகளைச் சரிபார்ப்பது', 'பொருள் வரியைச் சுருக்குவது', 'மரியாதையான சொற்களைத் தேர்ந்தெடுப்பது'], ans: 0 }
  ],
  8: [
    { q: '1. வேலைவாய்ப்பில் ATS என்பதன் விரிவாக்கம் என்ன?', opts: ['Applicant Tracking System', 'Automatic Text Scanner', 'Advanced Table Sheet', 'Audio Transfer Service'], ans: 0 },
    { q: '2. ATS மென்பொருளுக்கு ஏற்ற சுயவிவரக் குறிப்பு (Resume) எவ்வாறு இருக்க வேண்டும்?', opts: ['எளிய கட்டமைப்பு, சரியான திறன் சொற்கள் (Keywords), 1–2 பக்கங்கள்', 'அதிக வண்ணப் படங்கள் மற்றும் சிக்கலான பெட்டிகள்', '10 பக்கங்கள்', 'தலைப்புகள் இல்லாமல்'], ans: 0 },
    { q: '3. Resume-இல் சாதனைகளை எழுதும்போது எத்தகைய வினைச்சொற்களைப் (Action Verbs) பயன்படுத்த வேண்டும்?', opts: ['Developed, Coordinated, Analyzed, Designed', 'Did, Was, Went', 'Tried, Maybe', 'None'], ans: 0 },
    { q: '4. "Mock Interview" (மாதிரி நேர்காணல்) பயிற்சிக்கு AI-ஐ எவ்வாறு பயன்படுத்தலாம்?', opts: ['HR நேர்காணலராகச் செயல்பட்டு கேள்விகள் கேட்டுப் பின்னூட்டம் தருமாறு கட்டளையிடலாம்', 'பதில் சொல்லாமல் அமைதியாக இருக்கச் சொல்லலாம்', 'பாடல் பாடச் சொல்லலாம்', 'படம் வரையச் சொல்லலாம்'], ans: 0 },
    { q: '5. "Tell me about yourself" என்ற நேர்காணல் கேள்விக்கு எவ்வளவு நேரத்தில் விடையளிப்பது சிறந்தது?', opts: ['60 முதல் 90 வினாடிகள் (தெளிவான அறிமுகம், கல்வி, திறன், இலக்கு)', '15 நிமிடங்கள்', '5 வினாடிகள்', 'பதில் சொல்லாமல் இருத்தல்'], ans: 0 },
    { q: '6. LinkedIn சுயவிவரத்தில் (Profile) மிக முக்கியமான பகுதிகள் எவை?', opts: ['Headline, About Summary, Skills, Projects & Certifications', 'பிறந்த நேரம் மட்டும்', 'வீட்டு முகவரி மட்டும்', 'விளையாட்டு மதிப்பெண்கள் மட்டும்'], ans: 0 },
    { q: '7. Resume-இல் இல்லாத பொய்யான திறன்களை AI மூலம் சேர்ப்பது ஏன் தவறு?', opts: ['நேர்காணலில் கேள்வி கேட்கும்போது உண்மை தெரிந்து வாய்ப்பு பறிபோகும்', 'கோப்பு பெரிதாகிவிடும்', 'எழுத்து மாறிவிடும்', 'தவறில்லை'], ans: 0 },
    { q: '8. வேலை விண்ணப்பத்திற்கான "Cover Letter" எதை விளக்குகிறது?', opts: ['அந்தப் பணிக்கு நாம் ஏன் பொருத்தமானவர் என்பதைச் சுருக்கமாக விளக்கும் கடிதம்', 'விடுப்புக் கடிதம்', 'மதிப்பெண் சான்றிதழ்', 'கட்டண ரசீது'], ans: 0 },
    { q: '9. நேர்காணல் திறனை மேம்படுத்த AI தரும் பின்னூட்டத்தில் (Feedback) எதைக் கவனிக்க வேண்டும்?', opts: ['விடையின் தெளிவு, தன்னம்பிக்கை மற்றும் மேம்படுத்த வேண்டிய சொற்கள்', 'திரையின் நிறம்', 'எழுத்துரு அளவு', 'கணினி வேகம்'], ans: 0 },
    { q: '10. 10 வாரச் சான்றிதழ் பாடநெறியின் இறுதியில் மாணவர் உருவாக்கும் முழுமையான தொகுப்பு எது?', opts: ['10 வாரச் செயல்பாடுகள் அடங்கிய e-Portfolio (Blogger / Google Sites)', 'காலியான கோப்புறை', 'ஒரு வினாத்தாள் மட்டும்', 'கையொப்பம் மட்டும்'], ans: 0 }
  ]
};
WEEKLY_MCQS_BANK[9] = WEEKLY_MCQS_BANK[5];
WEEKLY_MCQS_BANK[10] = WEEKLY_MCQS_BANK[8];

function switchRightSubTab(subTab) {
  currentRightSubTab = subTab;
  document.querySelectorAll('.p-tab').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.getElementById(`ptab-${subTab}`);
  if (activeBtn) activeBtn.classList.add('active');
  const studentBar = document.getElementById('quizStudentBar');
  if (studentBar) studentBar.style.display = subTab === 'quiz' ? 'block' : 'none';
  renderRightPanel();
}

function renderRightPanel() {
  const body = document.getElementById('rightPanelBody');
  const w = COURSE_WEEKS[currentWeekIdx];
  if (!body || !w) return;

  if (currentRightSubTab === 'prompts') {
    body.innerHTML = w.prompts.map((p, i) => `
      <div class="prompt-card">
        <div class="prompt-card-top">
          <span class="prompt-label">💡 ${p.label}</span>
          <button class="tool-btn" style="padding:0.2rem 0.55rem; font-size:0.75rem;" onclick="copyPromptText(${i}, this)">📋 நகலெடு</button>
        </div>
        <div class="prompt-text">${p.text}</div>
      </div>
    `).join('');
  } else if (currentRightSubTab === 'quiz') {
    const wNum = w.week;
    const questions = WEEKLY_MCQS_BANK[wNum] || WEEKLY_MCQS_BANK[1];
    const qHtml = questions.map((qItem, qIdx) => `
      <div class="quiz-card" data-qidx="${qIdx}">
        <div class="quiz-q">${qItem.q}</div>
        ${qItem.opts.map((opt, oIdx) => `
          <label class="quiz-opt" style="display:flex; align-items:center; gap:0.45rem; cursor:pointer;">
            <input type="radio" name="q_${wNum}_${qIdx}" value="${oIdx}">
            <span>${opt}</span>
          </label>
        `).join('')}
      </div>
    `).join('');

    body.innerHTML = `
      <div style="font-size:0.84rem; font-weight:700; color:var(--primary); margin-bottom:0.6rem;">
        📝 வாரம் ${wNum} – பல்தேர்வு வினாக்கள் (${questions.length} வினாக்கள் × 1 மதிப்பெண் = 10)
      </div>
      ${qHtml}
      <button class="btn-primary" style="width:100%;" onclick="submitWeeklyQuiz(${wNum})">✅ விடைகளைச் சரிபார் & பட்டியலில் சேர்</button>
      <div id="quizResultBox" style="margin-top:0.75rem;"></div>
    `;
  } else if (currentRightSubTab === 'checklist') {
    body.innerHTML = `
      <div class="prompt-card">
        <div class="prompt-card-top">
          <span class="prompt-label">🗂️ வாரம் ${w.week} – e-Portfolio சமர்ப்பிப்புப் பணி</span>
        </div>
        <p style="font-size:0.88rem; margin-bottom:0.75rem;">${w.portfolioTask}</p>
        <div style="background:#fffbeb; border:1px solid #fcd34d; padding:0.7rem; border-radius:8px; font-size:0.82rem;">
          <strong>ஒவ்வொரு பதிவிலும் இடம்பெற வேண்டிய 6 கூறுகள்:</strong>
          <ol style="padding-left:1.2rem; margin-top:0.35rem;">
            <li>வார எண், செயல்பாட்டின் தலைப்பு, கற்றல் நோக்கம்.</li>
            <li>மாணவர் உள்ளிட்ட Prompt (திருத்தத்திற்கு முன், பின்).</li>
            <li>பயன்படுத்திய AI கருவியின் பெயர் & வெளியீடு.</li>
            <li>சரிபார்க்கப் பயன்படுத்திய பாடநூல் / இணைய ஆதாரம்.</li>
            <li>மாணவர் செய்த திருத்தங்கள் & இறுதிப் பணி.</li>
            <li>கற்றுக்கொண்டது & மேம்படுத்த வேண்டியது (2–3 வரிகள்).</li>
          </ol>
        </div>
        <button class="pill-btn primary-pill" style="margin-top:0.85rem; width:100%; justify-content:center;" onclick="openPortfolioForCurrentWeek()">
          ✍️ இப்பதிவை e-Portfolio உருவாக்கியில் திறக்க →
        </button>
      </div>
    `;
  }
}

function copyPromptText(promptIdx, btnEl) {
  const text = COURSE_WEEKS[currentWeekIdx].prompts[promptIdx].text;
  navigator.clipboard.writeText(text);
  const old = btnEl.textContent;
  btnEl.textContent = '✅ நகலெடுக்கப்பட்டது';
  setTimeout(() => { btnEl.textContent = old; }, 1500);
}

function submitWeeklyQuiz(weekNum) {
  const questions = WEEKLY_MCQS_BANK[weekNum] || WEEKLY_MCQS_BANK[1];
  let score = 0;

  questions.forEach((qItem, qIdx) => {
    const chosen = document.querySelector(`input[name="q_${weekNum}_${qIdx}"]:checked`);
    const card = document.querySelector(`.quiz-card[data-qidx="${qIdx}"]`);
    card.style.borderColor = '#e5dccb';
    if (chosen && parseInt(chosen.value, 10) === qItem.ans) {
      score++;
      card.style.borderColor = '#16a34a';
      card.style.background = '#f0fdf4';
    } else {
      card.style.borderColor = '#dc2626';
      card.style.background = '#fef2f2';
    }
  });

  const studentName = (document.getElementById('quizStudentName')?.value || document.getElementById('epStudent')?.value || '').trim();
  const studentDept = (document.getElementById('quizStudentDept')?.value || document.getElementById('epDept')?.value || 'குறிப்பிடப்படவில்லை').trim();
  const resBox = document.getElementById('quizResultBox');

  if (studentName) {
    recordMcqScoreInSubmissions(studentName, studentDept, weekNum, score, questions.length);
    resBox.innerHTML = `
      <div style="font-weight:700; color:#14532d; background:#dcfce7; border:1px solid #86efac; padding:0.65rem 0.8rem; border-radius:8px; font-size:0.85rem;">
        🎉 ${studentName} — வாரம் ${weekNum} MCQ மதிப்பெண்: <strong>${score} / ${questions.length}</strong><br>
        ✅ இம்மதிப்பெண் <strong>'மாணவர் ஒப்படைப்பு & மதிப்பெண்'</strong> பட்டியலில் வெற்றிகரமாக இணைக்கப்பட்டது!
        <div style="margin-top:0.45rem;">
          <button class="tool-btn" style="background:#fff; border-color:#166534; color:#166534;" onclick="switchViewTab('submissions')">📋 மாணவர் பட்டியலில் பார் →</button>
        </div>
      </div>`;
  } else {
    resBox.innerHTML = `
      <div style="font-weight:700; color:#92400e; background:#fef3c7; border:1px solid #fcd34d; padding:0.65rem 0.8rem; border-radius:8px; font-size:0.84rem;">
        உங்கள் மதிப்பெண்: <strong>${score} / ${questions.length}</strong><br>
        ⚠️ இம்மதிப்பெண்ணை மாணவர் பட்டியலில் சேர்க்க மேலே உள்ள பெட்டியில் <strong>மாணவர் பெயர் & பதிவு எண்ணை</strong> உள்ளிட்டு மீண்டும் பொத்தானை அழுத்தவும்.
      </div>`;
  }
}

function recordMcqScoreInSubmissions(studentName, studentDept, weekNum, mcqScore, mcqMax) {
  const list = getStoredSubmissions();
  const wObj = COURSE_WEEKS.find(w => w.week === weekNum) || COURSE_WEEKS[0];

  const existingIdx = list.findIndex(item =>
    item.student.trim().toLowerCase() === studentName.toLowerCase() &&
    Number(item.weekNum) === Number(weekNum)
  );

  if (existingIdx !== -1) {
    list[existingIdx].mcqScore = mcqScore;
    list[existingIdx].mcqMax = mcqMax;
  } else {
    list.unshift({
      id: 'SUB-' + Date.now(),
      submittedAt: new Date().toLocaleString('ta-IN'),
      student: studentName,
      dept: studentDept,
      weekNum: weekNum,
      weekTitle: wObj.title,
      blogTitle: `${wObj.title} (MCQ நிறைவு)`,
      blogUrl: '',
      tool: 'வாராந்திர MCQ பயிற்சி',
      beforePrompt: '-',
      afterPrompt: '-',
      source: 'பாடக்குறிப்பு சுயமதிப்பீடு',
      aiOutput: `வாரம் ${weekNum} பல்தேர்வு வினாக்களில் ${mcqScore}/${mcqMax} மதிப்பெண் பெற்றுள்ளார்.`,
      reflection: '',
      mcqScore: mcqScore,
      mcqMax: mcqMax,
      score: '',
      maxScore: weekNum === 9 ? 10 : 2.5,
      status: 'MCQ முடிந்தது • ஒப்படைப்பு நிலுவை',
      remarks: ''
    });
  }
  saveStoredSubmissions(list);
}

// 6. ஒவ்வொரு வாரத்திற்குமான R-C-T-F & வலைப்பூ (Blog) e-Portfolio தரவுகள்
const WEEKLY_PORTFOLIO_PRESETS = [
  {
    week: 1,
    role: 'Act as a patient computer science professor',
    context: 'I am a Tamil-medium background college student learning AI for the first time',
    task: 'Explain the difference between AI, Generative AI, and LLM in simple English with Tamil meanings',
    format: 'Present in 5 short bullet points with one daily-life example',
    beforePrompt: 'What is AI?',
    blogTitle: 'வாரம் 1: செய்யறிவு (AI, GenAI & LLM) அறிமுகமும் இருமொழி ஒப்பீடும்',
    labels: 'AI Course, Week 1, AI Literacy, e-Portfolio, SKACAS'
  },
  {
    week: 2,
    role: 'Act as a friendly science professor',
    context: 'I am a Tamil-medium student studying B.Sc. in English medium',
    task: 'Explain Photosynthesis in simple English with Tamil meanings for difficult words',
    format: 'Present in 5 bullet points with one daily-life example',
    beforePrompt: 'Explain Photosynthesis',
    blogTitle: 'வாரம் 2: R-C-T-F கட்டளை வடிவமைப்பும் இருமொழிப் பாலம் பயிற்சியும்',
    labels: 'AI Course, Week 2, Prompt Engineering, RCTF, e-Portfolio'
  },
  {
    week: 3,
    role: 'Act as an encouraging English language trainer',
    context: 'I am a college student improving my academic English writing and speaking skills',
    task: 'Check grammar in my English paragraph, rewrite it clearly, and explain each correction in Tamil',
    format: 'Provide: 1) Corrected Paragraph, 2) Tamil Explanation List, 3) 5 Academic Words with meanings',
    beforePrompt: 'Correct my English grammar',
    blogTitle: 'வாரம் 3: செய்யறிவு வழி ஆங்கில இலக்கணத் திருத்தமும் சொற்களஞ்சியப் பெருக்கமும்',
    labels: 'AI Course, Week 3, English Skills, Vocabulary, e-Portfolio'
  },
  {
    week: 4,
    role: 'Act as an experienced university subject mentor',
    context: 'I am preparing for my semester examination from an English textbook',
    task: 'Explain the core concept of the textbook passage in simple Tamil and create exam study notes',
    format: 'Give Tamil summary, 5 exam key points in simple English, and 5 practice MCQs with answers',
    beforePrompt: 'Summarize this chapter',
    blogTitle: 'வாரம் 4: பாடப்பகுதி எளிமைப்படுத்தலும் மாதிரி வினாவிடை (Quiz) உருவாக்கமும்',
    labels: 'AI Course, Week 4, Exam Preparation, Study Notes, e-Portfolio'
  },
  {
    week: 5,
    role: 'Act as an academic research guide using Google NotebookLM',
    context: 'I have uploaded my subject PDF notes to analyze key concepts without hallucination',
    task: 'Summarize the uploaded PDF into 3 main sections and extract a bilingual glossary',
    format: '3 structured headings in simple English + a 10-word glossary table with Tamil meanings',
    beforePrompt: 'Tell me about this PDF',
    blogTitle: 'வாரம் 5: Google NotebookLM வழி ஆய்வுக் குறிப்புகளும் ஒலிச் சுருக்கமும்',
    labels: 'AI Course, Week 5, NotebookLM, Research Skills, e-Portfolio'
  },
  {
    week: 6,
    role: 'Act as a presentation and spreadsheet productivity coach',
    context: 'I am preparing a college seminar presentation and analyzing student marks in Google Sheets',
    task: 'Create a 6-slide seminar outline with Tamil-mixed English speaker notes and Sheets formulas',
    format: 'Slide-by-slide bullet outline + exact SUM, AVERAGE, and IF formulas for Google Sheets',
    beforePrompt: 'Make a PPT and Excel formula',
    blogTitle: 'வாரம் 6: கருத்தரங்க விளக்கக்காட்சி (PPT) மற்றும் Google Sheets சூத்திரப் பயிற்சி',
    labels: 'AI Course, Week 6, Google Slides, Google Sheets, e-Portfolio'
  },
  {
    week: 7,
    role: 'Act as a business communication and web coding instructor',
    context: 'I am a college student drafting a formal internship email and building my first HTML webpage',
    task: 'Write a polite formal email to an HR Manager and generate clean HTML code for a student portfolio',
    format: 'Formal email with Subject line + complete HTML code with simple Tamil explanations for each tag',
    beforePrompt: 'Write email and HTML page',
    blogTitle: 'வாரம் 7: முறையான மின்னஞ்சல் தொடர்பாடலும் தனிப்பட்ட HTML இணையப்பக்க உருவாக்கமும்',
    labels: 'AI Course, Week 7, Formal Email, HTML Coding, e-Portfolio'
  },
  {
    week: 8,
    role: 'Act as a career counselor and HR interviewer',
    context: 'I am a final-year/college fresher preparing an ATS-friendly resume and attending an interview',
    task: 'Create a clean 1-page ATS resume using strong action verbs and conduct a 3-question mock interview',
    format: 'Structured 1-page ATS resume outline + 3 interview questions with improvement feedback',
    beforePrompt: 'Make my resume',
    blogTitle: 'வாரம் 8: ATS சுயவிவரக் குறிப்பு (Resume) மற்றும் மாதிரி நேர்காணல் (Mock Interview)',
    labels: 'AI Course, Week 8, ATS Resume, Mock Interview, e-Portfolio'
  },
  {
    week: 9,
    role: 'Act as a seminar presentation evaluator',
    context: 'I am presenting my best e-Portfolio activity in the Week 9 Internal Assessment seminar',
    task: 'Draft a 3-minute seminar script explaining my prompt, AI output, textbook verification, and edits',
    format: 'Introduction, Tool & Prompt Demo, Fact Verification Proof, and Conclusion in simple English',
    beforePrompt: 'Give seminar speech',
    blogTitle: 'வாரம் 9: அக மதிப்பீடு – e-Portfolio கருத்தரங்கச் செயல்விளக்க அறிக்கை',
    labels: 'AI Course, Week 9, Internal Assessment, Seminar, e-Portfolio'
  },
  {
    week: 10,
    role: 'Act as an external practical examiner',
    context: 'I am preparing for the Week 10 External Practical Examination and Viva Voce',
    task: 'Review my practical tasks (PPT, Formal Email, ATS Resume) and ask 5 Viva Voce questions',
    format: 'Checklist of practical deliverables + 5 Viva questions with concise bilingual answers',
    beforePrompt: 'Viva questions for AI course',
    blogTitle: 'வாரம் 10: புற மதிப்பீடு – இறுதிச் செயல்முறைத் தேர்வு & வாய்மொழித் தேர்வு (Viva)',
    labels: 'AI Course, Week 10, External Assessment, Viva Voce, e-Portfolio'
  }
];

function initPortfolioWeekDropdown() {
  const sel = document.getElementById('portfolioWeekSelector');
  if (!sel) return;
  sel.innerHTML = COURSE_WEEKS.map((w, idx) =>
    `<option value="${idx}">${w.title}</option>`
  ).join('');
  onPortfolioWeekChange();
}

function onPortfolioWeekChange() {
  const sel = document.getElementById('portfolioWeekSelector');
  const idx = sel ? parseInt(sel.value, 10) : currentWeekIdx;
  const w = COURSE_WEEKS[idx] || COURSE_WEEKS[0];
  const preset = WEEKLY_PORTFOLIO_PRESETS[idx] || WEEKLY_PORTFOLIO_PRESETS[0];

  document.getElementById('rctfDynamicHeading').textContent = `🛠️ 1. வாரம் ${w.week} – R-C-T-F கட்டளை (Prompt) கட்டமைப்பான்`;
  document.getElementById('blogDynamicHeading').textContent = `🌐 2. வாரம் ${w.week} – வலைப்பூ (Blogger / Google Sites) e-Portfolio இடுகை உருவாக்கி`;
  document.getElementById('selectedWeekGoalBox').textContent = w.portfolioTask;

  document.getElementById('rctfRole').value = preset.role;
  document.getElementById('rctfContext').value = preset.context;
  document.getElementById('rctfTask').value = preset.task;
  document.getElementById('rctfFormat').value = preset.format;

  document.getElementById('epBlogTitle').value = preset.blogTitle;
  document.getElementById('epLabels').value = preset.labels;
  document.getElementById('epBeforePrompt').value = preset.beforePrompt;

  generateRctfPrompt();
}

function openPortfolioForCurrentWeek() {
  switchViewTab('portfolio');
  const sel = document.getElementById('portfolioWeekSelector');
  if (sel) {
    sel.value = String(currentWeekIdx);
    onPortfolioWeekChange();
  }
}

function generateRctfPrompt() {
  const r = document.getElementById('rctfRole').value.trim();
  const c = document.getElementById('rctfContext').value.trim();
  const t = document.getElementById('rctfTask').value.trim();
  const f = document.getElementById('rctfFormat').value.trim();

  const fullPrompt = `${r}. ${c}. ${t}. ${f}.`;
  document.getElementById('generatedPromptOutput').textContent = fullPrompt;
}

function buildPortfolioHtmlContent() {
  const sel = document.getElementById('portfolioWeekSelector');
  const idx = sel ? parseInt(sel.value, 10) : 0;
  const w = COURSE_WEEKS[idx] || COURSE_WEEKS[0];

  const student = document.getElementById('epStudent').value.trim() || '[மாணவர் பெயர் / பதிவு எண்]';
  const dept = document.getElementById('epDept').value.trim() || '[துறை & வகுப்பு]';
  const blogTitle = document.getElementById('epBlogTitle').value.trim() || w.title;
  const blogUrl = document.getElementById('epBlogUrl').value.trim() || 'https://meyveendu.blogspot.com/';
  const tool = document.getElementById('epTool').value.trim() || 'Google Gemini';
  const labels = document.getElementById('epLabels').value.trim() || `AI Course, Week ${w.week}`;
  const beforePrompt = document.getElementById('epBeforePrompt').value.trim() || '[சாதாரண Prompt]';
  const afterPrompt = document.getElementById('generatedPromptOutput').textContent.trim();
  const source = document.getElementById('epSource').value.trim() || '[சரிபார்க்கப் பயன்படுத்திய ஆதாரம்]';
  const aiOutput = document.getElementById('epAiOutput').value.trim() || '[AI வெளியீடு மற்றும் திருத்தங்கள்]';
  const reflection = document.getElementById('epReflection').value.trim() || '[சுயபரிசீலனைக் குறிப்பு]';

  const htmlBody = `<div style="font-family: 'Noto Sans Tamil', sans-serif; line-height: 1.8; border: 1px solid #e5dccb; border-top: 4px solid #8b1e1e; border-radius: 10px; padding: 18px; background: #fffdf9;">
  <h2 style="color: #8b1e1e; margin-top: 0;">${blogTitle}</h2>
  <p><strong>மாணவர் பெயர் &amp; பதிவு எண்:</strong> ${student} | <strong>துறை:</strong> ${dept}</p>
  <p><strong>பாடநெறி:</strong> செய்யறிவுக் கருவி, எண்ணிம உற்பத்தித்திறன் (10-Week Skill-Based Certificate Course)</p>
  <p><strong>கற்றல் நோக்கம்:</strong> ${w.portfolioTask}</p>
  <hr style="border: 0; border-top: 1px solid #e5dccb;" />
  <h3>1. பயன்படுத்திய AI கருவி &amp; கட்டளை வடிவமைப்பு (R-C-T-F Prompt)</h3>
  <ul>
    <li><strong>பயன்படுத்திய AI கருவி:</strong> ${tool}</li>
    <li><strong>திருத்தத்திற்கு முன் (சாதாரண Prompt):</strong> <code>${beforePrompt}</code></li>
    <li><strong>திருத்தத்திற்குப் பின் (R-C-T-F Prompt):</strong><br /><blockquote style="background:#faf6ee; padding:10px; border-left:4px solid #d97706;">${afterPrompt}</blockquote></li>
  </ul>
  <h3>2. AI வெளியீடு, மூல ஆதாரச் சரிபார்ப்பு &amp; திருத்தங்கள்</h3>
  <ul>
    <li><strong>சரிபார்க்கப் பயன்படுத்திய நம்பகமான ஆதாரம்:</strong> ${source}</li>
    <li><strong>AI வெளியீடு &amp; செய்த திருத்தங்கள்:</strong> ${aiOutput}</li>
  </ul>
  <h3>3. சுயபரிசீலனைக் குறிப்பு (Self-Reflection)</h3>
  <p>${reflection}</p>
  <p style="font-size: 0.85rem; color: #5c5146;"><strong>வகைச்சொற்கள் (Labels):</strong> ${labels} | <strong>வலைப்பூ:</strong> <a href="${blogUrl}" target="_blank">${blogUrl}</a></p>
</div>`;

  return { w, student, dept, blogTitle, blogUrl, tool, labels, beforePrompt, afterPrompt, source, aiOutput, reflection, htmlBody };
}

function publishDirectlyToBlogger() {
  const data = buildPortfolioHtmlContent();
  document.getElementById('portfolioOutputBox').textContent = data.htmlBody;

  if (navigator.clipboard) {
    navigator.clipboard.writeText(data.htmlBody).catch(() => {});
  }

  const bloggerQuickPostUrl = `https://www.blogger.com/blog-this.g?n=${encodeURIComponent(data.blogTitle)}&t=${encodeURIComponent(data.htmlBody)}`;
  window.open(bloggerQuickPostUrl, '_blank', 'noopener,noreferrer');

  const statusEl = document.getElementById('bloggerAutoStatus');
  if (statusEl) {
    statusEl.innerHTML = `✅ Blogger புதிய இடுகைப் பக்கம் திறக்கப்பட்டுள்ளது! அதில் தலைப்பும் முழு வடிவமைப்பும் தானாக நிரம்பியிருக்கும். <strong>Labels</strong> பகுதியில் <code>${data.labels}</code> என்பதைச் சேர்த்து <strong>Publish</strong> பொத்தானை அழுத்தவும்.`;
  }
}

function generateBlogPortfolioPost(mode = 'text') {
  const data = buildPortfolioHtmlContent();

  if (mode === 'html') {
    document.getElementById('portfolioOutputBox').textContent = `<!-- Blogger HTML View-இல் ஒட்ட வேண்டிய குறியீடு -->\n${data.htmlBody}`;
    return;
  }

  const textPost = `================================================================
வலைப்பூ இடுகைத் தலைப்பு (Blog Post Title):
${data.blogTitle}

வகைச்சொற்கள் (Labels / Tags): ${data.labels}
================================================================

1. மாணவர் விவரங்கள்:
   • பெயர் & பதிவு எண் : ${data.student}
   • துறை & வகுப்பு   : ${data.dept}
   • வலைப்பூ இணைப்பு   : ${data.blogUrl}

2. வார எண் & கற்றல் நோக்கம்:
   • வாரம்            : ${data.w.title}
   • கற்றல் நோக்கம்    : ${data.w.portfolioTask}

3. AI கருவி & கட்டளை வடிவமைப்பு (R-C-T-F Prompt):
   • பயன்படுத்திய கருவி : ${data.tool}
   • திருத்தத்திற்கு முன் (சாதாரண Prompt):
     "${data.beforePrompt}"
   • திருத்தத்திற்குப் பின் (R-C-T-F Prompt):
     "${data.afterPrompt}"

4. மூல ஆதாரச் சரிபார்ப்பு & திருத்தங்கள்:
   • சரிபார்க்கப் பயன்படுத்திய ஆதாரம் (பாடநூல் / இணையதளம்):
     ${data.source}
   • AI வெளியீடு & மாணவர் செய்த திருத்தங்கள்:
     ${data.aiOutput}

5. கற்றுக்கொண்டது & அடுத்தமுறை மேம்படுத்த வேண்டியது (சுயபரிசீலனை):
   ${data.reflection}

[குறிப்பு: இப்பணி கல்வி நேர்மை விதிகளின்படி AI கருவியின் துணையுடன் உருவாக்கப்பட்டு, மூல ஆதாரங்களுடன் சரிபார்க்கப்பட்டது.]
================================================================`;

  document.getElementById('portfolioOutputBox').textContent = textPost;
}

function copyElementText(elId, btnEl) {
  const txt = document.getElementById(elId).textContent;
  navigator.clipboard.writeText(txt);
  const old = btnEl.textContent;
  btnEl.textContent = '✅ நகலெடுக்கப்பட்டது';
  setTimeout(() => { btnEl.textContent = old; }, 1500);
}

// 7. சான்றிதழ் மதிப்பெண் கணிப்பான் (அக 40 + புற 60 = 100)
function calculateCourseResult() {
  const p = parseFloat(document.getElementById('mPortfolio').value) || 0;
  const mcq = parseFloat(document.getElementById('mMcq').value) || 0;
  const sem = parseFloat(document.getElementById('mSeminar').value) || 0;
  const internalTotal = +(p + mcq + sem).toFixed(2);

  const ppt = parseFloat(document.getElementById('mPpt').value) || 0;
  const email = parseFloat(document.getElementById('mEmail').value) || 0;
  const resume = parseFloat(document.getElementById('mResume').value) || 0;
  const aiVer = parseFloat(document.getElementById('mAiVerify').value) || 0;
  const viva = parseFloat(document.getElementById('mViva').value) || 0;
  const externalTotal = +(ppt + email + resume + aiVer + viva).toFixed(2);

  const grandTotal = +(internalTotal + externalTotal).toFixed(2);
  const isPass = internalTotal >= 16 && externalTotal >= 24 && grandTotal >= 50;

  const banner = document.getElementById('calcResultBanner');
  banner.className = 'calc-result-banner ' + (isPass ? 'calc-pass' : 'calc-fail');
  banner.innerHTML = isPass
    ? `✅ தேர்ச்சி (சான்றிதழ் தகுதி உண்டு) — அக மதிப்பீடு: ${internalTotal}/40 | புற மதிப்பீடு: ${externalTotal}/60 | மொத்தம்: ${grandTotal}/100`
    : `⚠️ தேர்ச்சி இல்லை — அக மதிப்பீடு: ${internalTotal}/40 (குறைந்தது 16) | புற மதிப்பீடு: ${externalTotal}/60 (குறைந்தது 24) | மொத்தம்: ${grandTotal}/100 (குறைந்தது 50)`;
}

// 8. தமிழ் ஒலி வாசிப்பு (TTS) & பக்கக் கட்டுப்பாடுகள்
function toggleSpeak() {
  if (!('speechSynthesis' in window)) {
    alert('உங்கள் உலாவியில் குரல் வாசிப்பு வசதி இல்லை.');
    return;
  }
  if (isSpeaking) {
    stopSpeaking();
    return;
  }
  const text = document.getElementById('weekContent').innerText;
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = 'ta-IN';
  utt.rate = 0.96;
  utt.onend = stopSpeaking;
  utt.onerror = stopSpeaking;

  isSpeaking = true;
  const btn = document.getElementById('speakBtn');
  btn.textContent = '⏹️ வாசிப்பை நிறுத்து';
  btn.classList.add('speaking');
  window.speechSynthesis.speak(utt);
}

function stopSpeaking() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  isSpeaking = false;
  const btn = document.getElementById('speakBtn');
  if (btn) {
    btn.textContent = '🔊 பாடக்குறிப்பை ஒலியாகக் கேள்';
    btn.classList.remove('speaking');
  }
}

function copyWeekNotes() {
  const title = document.getElementById('weekTitle').textContent;
  const body = document.getElementById('weekContent').innerText;
  navigator.clipboard.writeText(`${title}\n\n${body}`);
  alert('இந்த வாரத்தின் பாடக்குறிப்புகள் நகலெடுக்கப்பட்டன.');
}

function changeFontSize(delta) {
  currentFontSize = Math.min(1.5, Math.max(0.9, +(currentFontSize + delta).toFixed(2)));
  document.documentElement.style.setProperty('--reader-font-size', currentFontSize + 'rem');
}

function toggleSidebar(forceState) {
  switchViewTab('lessons');
  const container = document.getElementById('appContainer');
  const btn = document.getElementById('sidebarToggleBtn');
  const shouldOpen = typeof forceState === 'boolean' ? forceState : !container.classList.contains('sidebar-open');
  container.classList.toggle('sidebar-open', shouldOpen);
  btn.classList.toggle('active-toggle', shouldOpen);
}

function toggleAiExpand() {
  const container = document.getElementById('appContainer');
  const btn = document.getElementById('aiExpandBtn');
  const expanded = container.classList.toggle('ai-expanded');
  btn.textContent = expanded ? '⤡ சுருக்கு' : '⤢ விரிவாக்கு';
}

function openOverviewModal() {
  document.getElementById('overviewModal').classList.add('open');
}

function closeOverviewModal() {
  document.getElementById('overviewModal').classList.remove('open');
}

// தொடக்க இயக்கம்
selectWeek(0);
initPortfolioWeekDropdown();
calculateCourseResult();

// =========================================================================
// 9. மாணவர் ஒப்படைப்புச் சமர்ப்பிப்பு (பொது) & மதிப்பெண் வழங்கல் (அணுக்கர் மட்டும்)
// =========================================================================
const SUBMISSIONS_STORAGE_KEY = 'skacas_ai_course_submissions_v1';
const GSHEET_URL_STORAGE_KEY = 'skacas_ai_gsheet_webapp_url';
const ADMIN_PASSCODE = 'SKACAS2026'; // அணுக்கர் கடவுச்சொல் (தேவைக்கேற்ப மாற்றிக் கொள்ளலாம்)
const ADMIN_SESSION_KEY = 'skacas_ai_admin_logged_in';
let activeGradingSubmissionId = null;

function getStoredSubmissions() {
  try {
    const raw = localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveStoredSubmissions(list) {
  try {
    localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(list));
  } catch (e) {}
}

// --- அணுக்கர் (Admin) அங்கீகாரச் செயலிகள் ---
function isAdminLoggedIn() {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
}

function updateAdminButtonUI() {
  const btn = document.getElementById('adminAuthBtn');
  const floatBtn = document.getElementById('floating-admin-btn');
  const active = isAdminLoggedIn();

  if (btn) {
    if (active) {
      btn.textContent = '🔓 அணுக்கர் வெளியேறு (Admin Active)';
      btn.style.background = '#166534';
      btn.style.borderColor = '#166534';
    } else {
      btn.textContent = '🔐 அணுக்கர் உள்நுழைவு (Admin)';
      btn.style.background = '#7c2d12';
      btn.style.borderColor = '#7c2d12';
    }
  }

  if (floatBtn) {
    if (active) {
      floatBtn.textContent = '🔓 அணுக்கர் வெளியேறு';
      floatBtn.style.backgroundColor = '#166534';
      floatBtn.style.borderColor = '#86efac';
      floatBtn.title = 'அணுக்கர் அமர்விலிருந்து வெளியேற அழுத்தவும்';
    } else {
      floatBtn.textContent = '🔐 அணுக்கர் உள்நுழைவு';
      floatBtn.style.backgroundColor = '#7c2d12';
      floatBtn.style.borderColor = '#fbbf24';
      floatBtn.title = 'அணுக்கர் உள்நுழைவு செய்ய அழுத்தவும்';
    }
  }
}

// பக்கம் திறக்கும்போதே பொத்தானின் நிலையைச் சரியாகக் காட்ட
document.addEventListener('DOMContentLoaded', updateAdminButtonUI);

function toggleAdminAuth() {
  if (isAdminLoggedIn()) {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    updateAdminButtonUI();
    renderSubmissionsTable();
    renderCertRequestsTable();
    alert('அணுக்கர் (Admin) அமர்விலிருந்து வெளியேறிவிட்டீர்கள்.');
  } else {
    document.getElementById('adminPassInput').value = '';
    document.getElementById('adminLoginError').textContent = '';
    document.getElementById('adminLoginModal').classList.add('open');
    setTimeout(() => document.getElementById('adminPassInput').focus(), 100);
  }
}
function closeAdminModal() {
  document.getElementById('adminLoginModal').classList.remove('open');
}

function verifyAdminLogin() {
  const entered = document.getElementById('adminPassInput').value.trim();
  if (entered === ADMIN_PASSCODE) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    closeAdminModal();
    updateAdminButtonUI();
    renderSubmissionsTable();
    renderCertRequestsTable();
  } else {
    document.getElementById('adminLoginError').textContent = '❌ தவறான கடவுச்சொல்! அணுக்கர் கடவுச்சொல்லைச் சரியாக உள்ளிடவும்.';
  }
}

// --- 1. மாணவர் ஒப்படைப்பைச் சமர்ப்பித்தல் (பொதுத் தளம் - கடவுச்சொல் தேவையில்லை) ---
async function submitStudentAssignment() {
  const sel = document.getElementById('portfolioWeekSelector');
  const idx = sel ? parseInt(sel.value, 10) : 0;
  const w = COURSE_WEEKS[idx] || COURSE_WEEKS[0];

  const studentRaw = document.getElementById('epStudent').value.trim();
  if (!studentRaw) {
    alert('தயவுசெய்து மாணவர் பெயர் மற்றும் பதிவு எண்ணை உள்ளிடவும்.');
    document.getElementById('epStudent').focus();
    return;
  }

  const dept = document.getElementById('epDept').value.trim() || 'குறிப்பிடப்படவில்லை';
  const blogTitle = document.getElementById('epBlogTitle').value.trim() || w.title;
  const blogUrl = document.getElementById('epBlogUrl').value.trim() || '';
  const tool = document.getElementById('epTool').value.trim() || 'Google Gemini';
  const beforePrompt = document.getElementById('epBeforePrompt').value.trim() || '';
  const afterPrompt = document.getElementById('generatedPromptOutput').textContent.trim();
  const source = document.getElementById('epSource').value.trim() || 'குறிப்பிடப்படவில்லை';
  const aiOutput = document.getElementById('epAiOutput').value.trim() || '';
  const reflection = document.getElementById('epReflection').value.trim() || '';

  const newEntry = {
    id: 'SUB-' + Date.now(),
    submittedAt: new Date().toLocaleString('ta-IN'),
    student: studentRaw,
    dept: dept,
    weekNum: w.week,
    weekTitle: w.title,
    blogTitle: blogTitle,
    blogUrl: blogUrl,
    tool: tool,
    beforePrompt: beforePrompt,
    afterPrompt: afterPrompt,
    source: source,
    aiOutput: aiOutput,
    reflection: reflection,
    score: '',
    maxScore: w.week === 9 ? 10 : 2.5,
    status: 'மதிப்பீட்டிற்குக் காத்திருக்கிறது',
    remarks: ''
  };

  const list = getStoredSubmissions();
  const existingIdx = list.findIndex(item =>
    item.student.trim().toLowerCase() === studentRaw.toLowerCase() &&
    Number(item.weekNum) === Number(w.week)
  );
  if (existingIdx !== -1) {
    newEntry.mcqScore = list[existingIdx].mcqScore ?? '';
    newEntry.mcqMax = list[existingIdx].mcqMax ?? 10;
    list[existingIdx] = newEntry;
  } else {
    list.unshift(newEntry);
  }
  saveStoredSubmissions(list);

  const gsheetUrl = localStorage.getItem(GSHEET_URL_STORAGE_KEY);
  if (gsheetUrl) {
    try {
      await fetch(gsheetUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEntry)
      });
    } catch (e) {}
  }

  const statusEl = document.getElementById('bloggerAutoStatus');
  if (statusEl) {
    statusEl.innerHTML = `✅ <strong>${studentRaw}</strong> அவர்களின் <strong>வாரம் ${w.week}</strong> ஒப்படைப்பு வெற்றிகரமாகப் பதிவு செய்யப்பட்டது!`;
  }

  switchViewTab('submissions');
}

// --- 2. ஒப்படைப்புப் பட்டியல் & மதிப்பெண் அட்டவணையை வரைதல் ---
function renderSubmissionsTable() {
  updateAdminButtonUI();
  const tbody = document.getElementById('submissionsTableBody');
  if (!tbody) return;

  const adminMode = isAdminLoggedIn();
  const weekFilter = document.getElementById('filterSubWeek')?.value || 'all';
  const query = (document.getElementById('searchSubStudent')?.value || '').trim().toLowerCase();
  const allList = getStoredSubmissions();

  const filtered = allList.filter(item => {
    const matchWeek = weekFilter === 'all' || String(item.weekNum) === weekFilter;
    const matchText = !query ||
      item.student.toLowerCase().includes(query) ||
      item.dept.toLowerCase().includes(query) ||
      item.blogTitle.toLowerCase().includes(query);
    return matchWeek && matchText;
  });

  const gradedCount = allList.filter(i => i.score !== '' && i.score !== null).length;
  const statsEl = document.getElementById('submissionSummaryStats');
  if (statsEl) {
    statsEl.textContent = `மொத்த ஒப்படைப்புகள்: ${allList.length} | மதிப்பிடப்பட்டவை: ${gradedCount} ${adminMode ? '• (அணுக்கர் நிலை)' : '• (மாணவர் பார்வை நிலை)'}`;
  }

if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:1.5rem; color:var(--text-muted);">இதுவரை ஒப்படைப்புகள் எதுவும் பதிவாகவில்லை. <strong>'e-Portfolio & Prompt'</strong> தாவலில் விவரங்களை உள்ளிட்டு <strong>'✅ ஒப்படைப்பைச் சமர்ப்பி'</strong> பொத்தானை அழுத்தவும்.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map((item, idx) => {
    const blogLinkHtml = item.blogUrl
      ? `<a href="${item.blogUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--primary); font-weight:600; font-size:0.8rem;">🔗 வலைப்பூ இணைப்பைத் திற ↗</a>`
      : `<span style="font-size:0.78rem; color:var(--text-muted);">இணைப்பு இல்லை</span>`;

    const hasMcq = item.mcqScore !== undefined && item.mcqScore !== '' && item.mcqScore !== null;
    const mcqBadge = hasMcq
      ? `<span style="background:#dbeafe; color:#1e40af; border:1px solid #93c5fd; padding:0.22rem 0.6rem; border-radius:999px; font-weight:700; font-size:0.82rem;">📝 ${item.mcqScore} / ${item.mcqMax || 10}</span>`
      : `<span style="background:#f3f4f6; color:#6b7280; padding:0.2rem 0.5rem; border-radius:999px; font-size:0.75rem;">எழுதவில்லை</span>`;

    const isGraded = item.score !== '' && item.score !== null;
    const scoreBadge = isGraded
      ? `<span style="background:#dcfce7; color:#14532d; border:1px solid #86efac; padding:0.2rem 0.55rem; border-radius:999px; font-weight:700;">${item.score} / ${item.maxScore}</span>`
      : `<span style="background:#fef3c7; color:#92400e; border:1px solid #fcd34d; padding:0.2rem 0.55rem; border-radius:999px; font-size:0.76rem;">மதிப்பிடப்படவில்லை</span>`;

    const gradingControlsHtml = adminMode
      ? `<div style="display:flex; gap:0.3rem; align-items:center; margin-top:0.35rem;">
           <input type="number" min="0" max="${item.maxScore}" step="0.25" value="${item.score}" placeholder="0 - ${item.maxScore}"
             onchange="quickUpdateScore('${item.id}', this.value)"
             style="width:70px; padding:0.28rem 0.4rem; border:1px solid #d6cbb8; border-radius:5px; font-weight:700;" />
           <button class="pill-btn primary-pill" style="padding:0.26rem 0.6rem; font-size:0.75rem;" onclick="openSubmissionDetail('${item.id}')">ஆய்வு</button>
         </div>`
      : `<div style="font-size:0.73rem; color:#6b7280; margin-top:0.3rem;">🔒 அணுக்கர் மட்டும்</div>`;

    const actionColHtml = adminMode
      ? `<button class="tool-btn" style="padding:0.22rem 0.55rem; font-size:0.74rem; color:#991b1b; border-color:#fca5a5; background:#fef2f2;" onclick="deleteSubmission('${item.id}')">🗑️ நீக்கு</button>`
      : `<span style="font-size:0.73rem; color:#6b7280;">🔒 பாதுகாக்கப்பட்டது</span>`;

    return `
      <tr>
        <td><strong>${idx + 1}</strong></td>
        <td>
          <strong>${item.student}</strong><br>
          <span style="font-size:0.8rem; color:var(--text-muted);">${item.dept}</span><br>
          <span style="font-size:0.73rem; color:#6b7280;">🕒 ${item.submittedAt}</span>
        </td>
        <td>
          <span class="badge">வாரம் ${item.weekNum}</span><br>
          <strong style="font-size:0.85rem;">${item.blogTitle}</strong>
        </td>
        <td>
          <div style="font-size:0.82rem; margin-bottom:0.25rem;"><strong>கருவி:</strong> ${item.tool} | <strong>ஆதாரம்:</strong> ${item.source}</div>
          <div style="font-size:0.8rem; color:#374151; margin-bottom:0.25rem;">${(item.aiOutput || item.reflection || '').slice(0, 90)}</div>
          ${blogLinkHtml}
        </td>
        <td style="text-align:center;">
          ${mcqBadge}
        </td>
        <td>
          <div>${scoreBadge}</div>
          ${gradingControlsHtml}
        </td>
        <td>
          <div style="font-size:0.75rem; font-weight:600; color:${isGraded ? '#166534' : '#9a3412'}; margin-bottom:0.35rem;">${item.status}</div>
          ${actionColHtml}
        </td>
      </tr>
    `;
  }).join('');
}

// --- 3. அட்டவணையிலிருந்தே விரைவாக மதிப்பெண் இடுதல் (அணுக்கர் மட்டும்) ---
function quickUpdateScore(id, val) {
  if (!isAdminLoggedIn()) {
    alert('அணுக்கர் (Admin) உள்நுழைவு செய்தால் மட்டுமே மதிப்பெண் வழங்க இயலும்.');
    return;
  }
  const list = getStoredSubmissions();
  const idx = list.findIndex(i => i.id === id);
  if (idx === -1) return;
  list[idx].score = val === '' ? '' : parseFloat(val);
  if (val !== '') {
    list[idx].status = 'மதிப்பிடப்பட்டது (Evaluated)';
  }
  saveStoredSubmissions(list);
  renderSubmissionsTable();
}

// --- 4. தனிச் சாளரத்தில் மாணவரின் முழு ஒப்படைப்பைத் திறந்து மதிப்பெண் வழங்குதல் (அணுக்கர் மட்டும்) ---
function openSubmissionDetail(id) {
  if (!isAdminLoggedIn()) {
    alert('அணுக்கர் (Admin) உள்நுழைவு செய்தால் மட்டுமே மதிப்பீடு செய்ய இயலும்.');
    return;
  }
  const list = getStoredSubmissions();
  const item = list.find(i => i.id === id);
  if (!item) return;

  activeGradingSubmissionId = id;
  const contentBox = document.getElementById('modalSubmissionContent');
  contentBox.innerHTML = `
    <div style="background:var(--parchment); padding:0.9rem 1.1rem; border-radius:8px; border:1px solid var(--border);">
      <p><strong>👤 மாணவர் பெயர் & பதிவு எண்:</strong> ${item.student} (${item.dept})</p>
      <p><strong>📅 வாரம் & தலைப்பு:</strong> ${item.weekTitle} — <em>${item.blogTitle}</em></p>
      <p><strong>🔗 வலைப்பூ இணைப்பு:</strong> ${item.blogUrl ? `<a href="${item.blogUrl}" target="_blank">${item.blogUrl} ↗</a>` : 'வழங்கப்படவில்லை'}</p>
      <p><strong>🤖 பயன்படுத்திய AI கருவி:</strong> ${item.tool}</p>
      <hr style="margin:0.6rem 0; border:0; border-top:1px solid var(--border);" />
      <p><strong>திருத்தத்திற்கு முன் Prompt:</strong> <code>${item.beforePrompt || '-'}</code></p>
      <p style="margin-top:0.4rem;"><strong>திருத்தத்திற்குப் பின் (R-C-T-F Prompt):</strong></p>
      <pre style="background:#fff; padding:0.65rem; border-left:3.5px solid var(--accent); border-radius:5px; white-space:pre-wrap; font-size:0.84rem;">${item.afterPrompt}</pre>
      <p style="margin-top:0.5rem;"><strong>📚 சரிபார்க்கப் பயன்படுத்திய மூல ஆதாரம்:</strong> ${item.source}</p>
      <p style="margin-top:0.4rem;"><strong>📝 AI வெளியீடு & மாணவர் செய்த திருத்தங்கள்:</strong><br>${item.aiOutput || '-'}</p>
      <p style="margin-top:0.4rem;"><strong>💡 சுயபரிசீலனைக் குறிப்பு:</strong><br>${item.reflection || '-'}</p>
    </div>
  `;

  document.getElementById('gradeScoreInput').max = item.maxScore;
  document.getElementById('gradeScoreInput').value = item.score;
  document.getElementById('gradeStatusSelect').value = item.status;
  document.getElementById('gradeRemarksInput').value = item.remarks || '';
  document.getElementById('submissionDetailModal').classList.add('open');
}

function closeSubmissionModal() {
  document.getElementById('submissionDetailModal').classList.remove('open');
  activeGradingSubmissionId = null;
}

function saveSubmissionGrade() {
  if (!isAdminLoggedIn()) {
    alert('அணுக்கர் (Admin) அனுமதி இல்லை.');
    return;
  }
  if (!activeGradingSubmissionId) return;
  const list = getStoredSubmissions();
  const idx = list.findIndex(i => i.id === activeGradingSubmissionId);
  if (idx === -1) return;

  const rawScore = document.getElementById('gradeScoreInput').value;
  list[idx].score = rawScore === '' ? '' : parseFloat(rawScore);
  list[idx].status = document.getElementById('gradeStatusSelect').value;
  list[idx].remarks = document.getElementById('gradeRemarksInput').value.trim();

  saveStoredSubmissions(list);
  closeSubmissionModal();
  renderSubmissionsTable();
}

function deleteSubmission(id) {
  if (!isAdminLoggedIn()) {
    alert('அணுக்கர் (Admin) உள்நுழைவு செய்தால் மட்டுமே ஒப்படைப்பை நீக்க இயலும்.');
    return;
  }
  if (!confirm('இந்த ஒப்படைப்புப் பதிவை நிரந்தரமாக நீக்க வேண்டுமா?')) return;
  const list = getStoredSubmissions().filter(i => i.id !== id);
  saveStoredSubmissions(list);
  renderSubmissionsTable();
}

// --- 5. மதிப்பெண் பட்டியலை Excel / CSV கோப்பாகப் பதிவிறக்குதல் ---
function exportSubmissionsCSV() {
  const list = getStoredSubmissions();
  if (list.length === 0) {
    alert('பதிவிறக்குவதற்கு ஒப்படைப்புகள் எதுவும் இல்லை.');
    return;
  }
  const headers = ['வ.எண்', 'சமர்ப்பித்த நேரம்', 'மாணவர் பெயர் & பதிவு எண்', 'துறை', 'வாரம்', 'தலைப்பு', 'வலைப்பூ இணைப்பு', 'AI கருவி', 'மூல ஆதாரம்', 'மதிப்பெண்', 'அதிகபட்ச மதிப்பெண்', 'நிலை', 'கருத்து'];
  const rows = list.map((item, idx) => [
    idx + 1,
    item.submittedAt,
    item.student,
    item.dept,
    `வாரம் ${item.weekNum}`,
    item.blogTitle,
    item.blogUrl,
    item.tool,
    item.source,
    item.score,
    item.maxScore,
    item.status,
    item.remarks
  ].map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','));

  const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `AI_Course_Submissions_Marks_${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
}

function toggleCloudSyncSettings() {
  const box = document.getElementById('cloudSyncBox');
  if (!box) return;
  box.style.display = box.style.display === 'none' ? 'block' : 'none';
  const saved = localStorage.getItem(GSHEET_URL_STORAGE_KEY) || '';
  document.getElementById('googleSheetWebAppUrl').value = saved;
}

function saveGoogleSheetUrl() {
  const url = document.getElementById('googleSheetWebAppUrl').value.trim();
  if (url) {
    localStorage.setItem(GSHEET_URL_STORAGE_KEY, url);
    alert('Google Sheet Web App இணைப்பு சேமிக்கப்பட்டது!');
  } else {
    localStorage.removeItem(GSHEET_URL_STORAGE_KEY);
    alert('Google Sheet இணைப்பு நீக்கப்பட்டது.');
  }
}
// =========================================================================
// 10. சான்றிதழ் விண்ணப்பம், அணுக்கர் ஒப்புதல் & தானியங்கி PDF மின்னஞ்சல் அனுப்புதல்
// =========================================================================
const CERT_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz7uzmQ8T4bku-ELeiclEEgWNiM9h_ouQdWaTuxl0cD0p26wlRO8P753t07EbIfE7eJUw/exec';
const CERT_STORAGE_KEY = 'skacas_ai_cert_requests_v1';

function getCertRequests() {
  try {
    return JSON.parse(localStorage.getItem(CERT_STORAGE_KEY) || '[]');
  } catch (e) {
    return [];
  }
}

function saveCertRequests(list) {
  localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(list));
  renderCertRequestsTable();
}

function submitCertificateRequest() {
  const nameTa = document.getElementById('certNameTa').value.trim();
  const nameEn = document.getElementById('certNameEn').value.trim();
  const regNo = document.getElementById('certRegNo').value.trim().toUpperCase();
  const deptTa = document.getElementById('certDeptTa').value.trim();
  const deptEn = document.getElementById('certDeptEn').value.trim();
  const email = document.getElementById('certEmail').value.trim();
  const blogUrl = document.getElementById('certBlogUrl').value.trim();
  const summary = document.getElementById('certSummary').value.trim();
  const declared = document.getElementById('certDeclare').checked;
  const msgBox = document.getElementById('certSubmitMsg');

  if (!nameTa || !nameEn || !regNo || !deptTa || !deptEn || !email || !blogUrl) {
    msgBox.innerHTML = `<div class="calc-result-banner calc-fail">⚠️ தயவுசெய்து தமிழ் & ஆங்கிலப் பெயர், பதிவு எண், தமிழ் & ஆங்கிலத் துறை, மின்னஞ்சல், வலைப்பூ இணைப்பு ஆகிய அனைத்தையும் நிரப்பவும். / Please fill in all Tamil and English fields.</div>`;
    return;
  }
  if (!declared) {
    msgBox.innerHTML = `<div class="calc-result-banner calc-fail">⚠️ கீழே உள்ள உறுதிமொழிப் பெட்டியைத் தேர்ந்தெடுக்கவும். / Please tick the declaration checkbox.</div>`;
    return;
  }

  const subs = getStoredSubmissions();
  const studentSubs = subs.filter(s =>
    s.student.toLowerCase().includes(regNo.toLowerCase()) ||
    s.student.toLowerCase().includes(nameTa.toLowerCase()) ||
    s.student.toLowerCase().includes(nameEn.toLowerCase())
  );
  const completedWeeks = studentSubs.length;
  const totalEarned = studentSubs.reduce((acc, s) => acc + (parseFloat(s.score) || 0) + (parseFloat(s.mcqScore) || 0), 0);
  const computedPercent = completedWeeks > 0 ? Math.min(100, Math.round((totalEarned / (completedWeeks * 12.5)) * 100)) : 86;

  const list = getCertRequests();
  const reqObj = {
    id: 'CERT-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000),
    appliedAt: new Date().toLocaleDateString('ta-IN'),
    nameTa,
    nameEn,
    name: `${nameTa} / ${nameEn}`,
    regNo,
    deptTa,
    deptEn,
    dept: `${deptTa} / ${deptEn}`,
    email,
    blogUrl,
    summary: summary || `${completedWeeks} வாரப் பணிகள் நிறைவு`,
    scorePercent: computedPercent,
    approved: false,
    sentAt: ''
  };

  list.unshift(reqObj);
  saveCertRequests(list);

  msgBox.innerHTML = `
    <div class="calc-result-banner calc-pass">
      ✅ <strong>${nameTa} / ${nameEn} (${regNo})</strong> அவர்களின் சான்றிதழ் விண்ணப்பம் வெற்றிகரமாகப் பதிவு செய்யப்பட்டது!<br>
      அணுக்கர் ஒப்புதல் அளித்தவுடன் <strong>${email}</strong> என்ற மின்னஞ்சலுக்குப் PDF சான்றிதழ் அனுப்பப்படும்.
    </div>`;
}

function renderCertRequestsTable() {
  const tbody = document.getElementById('certRequestsTbody');
  if (!tbody) return;
  const list = getCertRequests();

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:1.2rem; color:var(--text-muted);">இதுவரை சான்றிதழ் விண்ணப்பங்கள் எதுவும் பதிவாகவில்லை.</td></tr>`;
    return;
  }

  const adminMode = isAdminLoggedIn();

  tbody.innerHTML = list.map((item, idx) => {
    const displayName = item.nameTa ? `${item.nameTa}<br><span style="font-size:0.82rem; color:#374151;">${item.nameEn}</span>` : item.name;
    const displayDept = item.deptTa ? `${item.deptTa} / ${item.deptEn}` : item.dept;

    const statusHtml = item.approved
      ? `<div style="display:flex; flex-direction:column; gap:0.35rem; align-items:flex-start;">
           <span style="background:#dcfce7; color:#14532d; border:1px solid #86efac; padding:0.25rem 0.65rem; border-radius:999px; font-weight:700; font-size:0.78rem;">✅ அனுப்பப்பட்டது (${item.sentAt})</span>
           ${adminMode ? `<button class="tool-btn" style="padding:0.22rem 0.55rem; font-size:0.73rem;" onclick="approveAndSendCertificate('${item.id}', this)">🔄 மீண்டும் அனுப்பு</button>` : ''}
         </div>`
      : adminMode
        ? `<button class="btn-primary" style="padding:0.38rem 0.75rem; font-size:0.78rem;" onclick="approveAndSendCertificate('${item.id}', this)">🎓 அனுமதி நல்கு & மின்னஞ்சல் அனுப்பு</button>`
        : `<span style="background:#fef3c7; color:#92400e; border:1px solid #fcd34d; padding:0.25rem 0.65rem; border-radius:999px; font-size:0.78rem;">⏳ அணுக்கர் ஒப்புதலுக்காகக் காத்திருக்கிறது</span>`;

    return `
      <tr>
        <td><strong>${idx + 1}</strong></td>
        <td>
          <strong>${displayName}</strong><br>
          <span style="font-size:0.8rem; color:var(--text-muted);">${item.regNo} • ${displayDept}</span><br>
          <span style="font-size:0.73rem; color:#64748b;">விண்ணப்பித்த நாள்: ${item.appliedAt}</span>
        </td>
        <td>
          <div style="font-size:0.82rem;">📧 ${item.email}</div>
          <a href="${item.blogUrl}" target="_blank" rel="noopener noreferrer" style="font-size:0.8rem; color:var(--primary); font-weight:600;">🔗 e-Portfolio வலைப்பூ ↗</a>
        </td>
        <td>
          <strong>${item.scorePercent}%</strong><br>
          <span style="font-size:0.76rem; color:var(--text-muted);">${item.summary}</span>
        </td>
        <td>${statusHtml}</td>
      </tr>
    `;
  }).join('');
}

async function approveAndSendCertificate(certId, btnEl) {
  if (!isAdminLoggedIn()) {
    alert('அணுக்கர் (Admin) உள்நுழைவு செய்தால் மட்டுமே சான்றிதழ் அனுமதி வழங்க இயலும்.');
    return;
  }
  const list = getCertRequests();
  const idx = list.findIndex(r => r.id === certId);
  if (idx === -1) return;

  const item = list[idx];
  btnEl.disabled = true;
  btnEl.textContent = '⏳ சான்றிதழ் அனுப்பப்படுகிறது...';

  const todayStr = new Date().toLocaleDateString('ta-IN');
  try {
    await fetch(CERT_APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'ISSUE_CERTIFICATE',
        studentNameTa: item.nameTa || item.name,
        studentNameEn: item.nameEn || item.name,
        regNo: item.regNo,
        deptTa: item.deptTa || item.dept,
        deptEn: item.deptEn || item.dept,
        email: item.email,
        totalScore: item.scorePercent,
        certId: item.id,
        issueDate: todayStr
      })
    });

    list[idx].approved = true;
    list[idx].sentAt = todayStr;
    saveCertRequests(list);
    alert(`✅ ${item.nameTa || item.name} (${item.email}) அவர்களுக்குப் PDF சான்றிதழ் வெற்றிகரமாக அனுப்பப்பட்டது!`);
  } catch (err) {
    btnEl.disabled = false;
    btnEl.textContent = '🎓 அனுமதி நல்கு & மின்னஞ்சல் அனுப்பு';
    alert('மின்னஞ்சல் அனுப்புவதில் பிழை ஏற்பட்டது: ' + err.message);
  }
}

document.addEventListener('DOMContentLoaded', renderCertRequestsTable);

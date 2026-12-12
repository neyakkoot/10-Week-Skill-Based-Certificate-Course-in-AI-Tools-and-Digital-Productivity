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
function switchRightSubTab(subTab) {
  currentRightSubTab = subTab;
  document.querySelectorAll('.p-tab').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.getElementById(`ptab-${subTab}`);
  if (activeBtn) activeBtn.classList.add('active');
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
    body.innerHTML = w.quiz.map((qItem, qIdx) => `
      <div class="quiz-card">
        <div class="quiz-q">${qItem.q}</div>
        ${qItem.options.map((opt, oIdx) => `
          <button class="quiz-opt" onclick="checkQuizAnswer(this, ${oIdx === qItem.ans})">${opt}</button>
        `).join('')}
      </div>
    `).join('');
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

function checkQuizAnswer(btnEl, isCorrect) {
  const parent = btnEl.parentElement;
  parent.querySelectorAll('.quiz-opt').forEach(b => {
    b.classList.remove('correct', 'wrong');
  });
  btnEl.classList.add(isCorrect ? 'correct' : 'wrong');
}

function openPortfolioForCurrentWeek() {
  const w = COURSE_WEEKS[currentWeekIdx];
  document.getElementById('epWeek').value = w.title;
  switchViewTab('portfolio');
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
  if (!btn) return;
  if (isAdminLoggedIn()) {
    btn.textContent = '🔓 அணுக்கர் வெளியேறு (Admin Active)';
    btn.style.background = '#166534';
    btn.style.borderColor = '#166534';
  } else {
    btn.textContent = '🔐 அணுக்கர் உள்நுழைவு (Admin)';
    btn.style.background = '#7c2d12';
    btn.style.borderColor = '#7c2d12';
  }
}

function toggleAdminAuth() {
  if (isAdminLoggedIn()) {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    updateAdminButtonUI();
    renderSubmissionsTable();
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
  list.unshift(newEntry);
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
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:1.5rem; color:var(--text-muted);">இதுவரை ஒப்படைப்புகள் எதுவும் பதிவாகவில்லை. <strong>'e-Portfolio & Prompt'</strong> தாவலில் விவரங்களை உள்ளிட்டு <strong>'✅ ஒப்படைப்பைச் சமர்ப்பி'</strong> பொத்தானை அழுத்தவும்.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map((item, idx) => {
    const blogLinkHtml = item.blogUrl
      ? `<a href="${item.blogUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--primary); font-weight:600; font-size:0.8rem;">🔗 வலைப்பூ இணைப்பைத் திற ↗</a>`
      : `<span style="font-size:0.78rem; color:var(--text-muted);">இணைப்பு இல்லை</span>`;

    const isGraded = item.score !== '' && item.score !== null;
    const scoreBadge = isGraded
      ? `<span style="background:#dcfce7; color:#14532d; border:1px solid #86efac; padding:0.2rem 0.55rem; border-radius:999px; font-weight:700;">${item.score} / ${item.maxScore}</span>`
      : `<span style="background:#fef3c7; color:#92400e; border:1px solid #fcd34d; padding:0.2rem 0.55rem; border-radius:999px; font-size:0.76rem;">மதிப்பிடப்படவில்லை</span>`;

    const gradingControlsHtml = adminMode
      ? `<div style="display:flex; gap:0.3rem; align-items:center; margin-top:0.35rem;">
           <input type="number" min="0" max="${item.maxScore}" step="0.25" value="${item.score}" placeholder="0 - ${item.maxScore}"
             onchange="quickUpdateScore('${item.id}', this.value)"
             style="width:74px; padding:0.3rem 0.45rem; border:1px solid #d6cbb8; border-radius:5px; font-weight:700;" />
           <button class="pill-btn primary-pill" style="padding:0.28rem 0.65rem; font-size:0.76rem;" onclick="openSubmissionDetail('${item.id}')">ஆய்வு & மதிப்பெண்</button>
         </div>`
      : `<div style="font-size:0.74rem; color:#6b7280; margin-top:0.3rem;">🔒 அணுக்கர் மட்டுமே மதிப்பிட இயலும்</div>`;

    const actionColHtml = adminMode
      ? `<button class="tool-btn" style="padding:0.22rem 0.55rem; font-size:0.74rem; color:#991b1b; border-color:#fca5a5; background:#fef2f2;" onclick="deleteSubmission('${item.id}')">🗑️ நீக்கு</button>`
      : `<span style="font-size:0.74rem; color:#6b7280;">🔒 பாதுகாக்கப்பட்டது</span>`;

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
          <div style="font-size:0.8rem; color:#374151; margin-bottom:0.25rem;">${(item.aiOutput || item.reflection || '').slice(0, 95)}...</div>
          ${blogLinkHtml}
        </td>
        <td>
          <div>${scoreBadge}</div>
          ${gradingControlsHtml}
        </td>
        <td>
          <div style="font-size:0.76rem; font-weight:600; color:${isGraded ? '#166534' : '#9a3412'}; margin-bottom:0.35rem;">${item.status}</div>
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

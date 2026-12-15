// ==========================================
// 10 வாரத் திறன் மேம்பாட்டுப் பயிற்சி - முழுமையான தரவு & இயக்கம் (app.js)
// (பெரிய திரையில் ஒரு நேரத்திற்கு ஒரு வினா வீதம் தோன்றும் தேர்வு அமைப்புடன்)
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
    portfolioTask: 'பத்தாம் வார நேரடிச் செயல்முறைத் தேர்வில் உருவாக்கிய PPT, மின்னஞ்சல், Resume கோப்புகளை மதிப்பீட்டாளரிடம் சமர்ப்பித்தல்.'
  }
];

let currentWeekIdx = 0;
let currentFontSize = 1.06;
let currentRightSubTab = 'prompts';
let isSpeaking = false;
let currentSearchQuery = '';

// பாதுகாப்பான URL சரிபார்ப்பு
function isSafeUrl(rawUrl) {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch (e) {
    return false;
  }
}

// HTML தப்பித்தல் (XSS தடுப்பு)
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// 1. தாவல் மாற்றம்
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
function getFilteredWeeks(query = currentSearchQuery) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return COURSE_WEEKS;
  return COURSE_WEEKS.filter(w => {
    const blob = [
      w.title,
      w.shortTitle,
      ...w.theory,
      ...w.labSteps.map(s => s.desc),
      ...w.prompts.map(p => p.text)
    ].join(' ').toLowerCase();
    return blob.includes(q);
  });
}

function renderWeekList(items = null, query = currentSearchQuery) {
  const ul = document.getElementById('weekList');
  if (!ul) return;
  const listToRender = items || getFilteredWeeks(query);
  ul.innerHTML = '';

  listToRender.forEach(item => {
    const actualIdx = item.week - 1;
    const li = document.createElement('li');
    li.className = 'story-item' + (actualIdx === currentWeekIdx ? ' active' : '');
    const snippetHtml = query
      ? `<div class="story-snippet">பொருத்தம்: ${escapeHtml(item.part)}</div>`
      : '';
    li.innerHTML = `
      <div class="story-item-top">
        <span class="story-num">வாரம் ${String(item.week).padStart(2, '0')}</span>
        <span>${escapeHtml(item.shortTitle)}</span>
      </div>
      ${snippetHtml}
    `;
    li.onclick = () => selectWeek(actualIdx);
    ul.appendChild(li);
  });
}

function filterWeeks() {
  const searchEl = document.getElementById('searchInput');
  const statusEl = document.getElementById('weekCountStatus');
  currentSearchQuery = (searchEl?.value || '').trim().toLowerCase();

  if (!currentSearchQuery) {
    if (statusEl) statusEl.textContent = 'மொத்தம் 10 வாரங்கள்';
    renderWeekList(COURSE_WEEKS, '');
    return;
  }

  const filtered = getFilteredWeeks(currentSearchQuery);
  if (statusEl) statusEl.textContent = `${filtered.length} வாரங்கள் பொருந்தின`;
  renderWeekList(filtered, currentSearchQuery);
}

// 4. தேர்ந்தெடுக்கப்பட்ட வாரத்தின் பாடக்குறிப்புகளைத் திரையில் காட்டுதல்
function selectWeek(idx) {
  if (idx < 0 || idx >= COURSE_WEEKS.length) return;
  stopSpeaking();
  currentWeekIdx = idx;
  const w = COURSE_WEEKS[idx];

  const badgeEl = document.getElementById('weekBadge');
  const titleEl = document.getElementById('weekTitle');
  const indEl = document.getElementById('weekIndicator');
  const prevBtn = document.getElementById('prevWeekBtn');
  const nextBtn = document.getElementById('nextWeekBtn');
  const contentEl = document.getElementById('weekContent');

  if (badgeEl) badgeEl.textContent = `${w.part} • வாரம் ${w.week}`;
  if (titleEl) titleEl.textContent = w.title;
  if (indEl) indEl.textContent = `வாரம் ${w.week} / 10`;
  const pBar = document.getElementById('weekProgressBar');
  if (pBar) pBar.style.width = `${w.week * 10}%`;
  if (prevBtn) prevBtn.disabled = idx === 0;
  if (nextBtn) nextBtn.disabled = idx === COURSE_WEEKS.length - 1;

  const theoryHtml = w.theory.map(t => `<li>${t}</li>`).join('');
  const labHtml = w.labSteps.map(s => `
    <div class="step-box">
      <strong class="step-title">${escapeHtml(s.step)}</strong>
      <div>${escapeHtml(s.desc)}</div>
    </div>
  `).join('');

  if (contentEl) {
    contentEl.innerHTML = `
      <div class="lesson-block">
        <h3>1. கருத்தியல் விளக்கம் (20 நிமிடங்கள்)</h3>
        <ul>${theoryHtml}</ul>
      </div>
      <div class="lesson-block">
        <h3>2. கணினி ஆய்வகச் செயல்முறைப் பயிற்சி (40 நிமிடங்கள்)</h3>
        ${labHtml}
      </div>
    `;
  }

  renderWeekList();
  renderRightPanel();
  const panel = document.querySelector('.reader-panel');
  if (panel) panel.scrollTop = 0;
}

function changeWeek(delta) {
  selectWeek(currentWeekIdx + delta);
}

// =========================================================================
// 5. வாராந்திர 30 பல்தேர்வு வினாக்கள் (300 MCQs) & பெரிய திரையில் 1-வினா தேர்வு அமைப்பு
// =========================================================================

const WEEKLY_MCQS_BANK = {
  1: [
    { q: 'மனித நுண்ணறிவைப் போலச் சிந்தித்துச் செயல்படும் கணினித் தொழில்நுட்பத்தின் பொதுவான பெயர் என்ன?', opts: ['Artificial Intelligence (AI)', 'MS Paint', 'Calculator', 'Bluetooth'], ans: 0 },
    { q: 'புதிய உரை, படம், ஒலி அல்லது கணினி நிரல்களை உருவாக்கும் செய்யறிவுப் பிரிவு எது?', opts: ['Database', 'Generative AI (உருவாக்கச் செய்யறிவு)', 'Hardware', 'Router'], ans: 1 },
    { q: 'LLM என்பதன் சரியான விரிவாக்கம் என்ன?', opts: ['Local Learning Machine', 'Large Language Model', 'Linear Logic Method', 'Light Level Monitor'], ans: 1 },
    { q: 'கீழ்க்கண்டவற்றில் எது Large Language Model (LLM) அடிப்படையிலான உரையாடல் கருவி?', opts: ['Google Gemini', 'VLC Media Player', 'Notepad', 'WinRAR'], ans: 0 },
    { q: 'AI, Generative AI, LLM ஆகியவற்றின் சரியான உள்ளடக்கப் படிநிலை எது?', opts: ['LLM → AI → GenAI', 'AI → Generative AI → LLM', 'GenAI → LLM → AI', 'மூன்றும் ஒன்றே'], ans: 1 },
    { q: 'செய்யறிவு இல்லாத உண்மைத் தகவல்களைக் கற்பனையாக உருவாக்கித் தரும் பிழை எவ்வாறு அழைக்கப்படுகிறது?', opts: ['Hallucination (மாயத்தோற்றப் பிழை)', 'Compilation', 'Encryption', 'Formatting'], ans: 0 },
    { q: 'AI வழங்கிய பதிலைக் கல்வி அல்லது ஆய்வில் பயன்படுத்துவதற்கு முன் மாணவர் என்ன செய்ய வேண்டும்?', opts: ['அப்படியே நகலெடுக்க வேண்டும்', 'பாடநூல் அல்லது நம்பகமான ஆதாரத்துடன் சரிபார்க்க வேண்டும்', 'யாருக்கும் காட்டக் கூடாது', 'பயன்படுத்துவதை நிறுத்த வேண்டும்'], ans: 1 },
    { q: 'பொது AI கருவிகளில் (ChatGPT / Gemini) எவற்றை ஒருபோதும் பதிவேற்றக் கூடாது?', opts: ['பொது அறிவுக் கேள்விகள்', 'தனிப்பட்ட அடையாள எண்கள், வங்கி விவரங்கள், கடவுச்சொற்கள்', 'இலக்கண விதிகள்', 'பாடத் தலைப்புகள்'], ans: 1 },
    { q: 'மின்னஞ்சலில் தேவையற்ற விளம்பரங்களைப் பிரிக்கும் Spam Filter எந்தத் தொழில்நுட்பம்?', opts: ['பாரம்பரிய AI (Traditional AI)', '3D Printing', 'USB', 'Scanner'], ans: 0 },
    { q: 'பிறருடைய படைப்புகளை அப்படியே நகலெடுத்துத் தன் பெயரில் சமர்ப்பிக்கும் தவறு எவ்வாறு அழைக்கப்படுகிறது?', opts: ['Plagiarism (கருத்துத் திருட்டு)', 'Brainstorming', 'Translation', 'Debugging'], ans: 0 },
    { q: 'Google வரைபடத்தில் (Google Maps) போக்குவரத்து நெரிசலைக் கணித்து வழி காட்டுவது எதன் பயன்பாடு?', opts: ['செய்யறிவு (AI)', 'தட்டச்சுப் பொறி', 'ஒலிபெருக்கி', 'மின்விசிறி'], ans: 0 },
    { q: 'ChatGPT எந்த நிறுவனத்தால் உருவாக்கப்பட்ட செய்யறிவு உரையாடல் கருவி?', opts: ['OpenAI', 'Adobe', 'Intel', 'Nokia'], ans: 0 },
    { q: 'Google நிறுவனத்தின் முதன்மை உருவாக்கச் செய்யறிவு (Generative AI) கருவி எது?', opts: ['Google Gemini', 'Windows 11', 'MS Excel', 'Photoshop 7'], ans: 0 },
    { q: 'Microsoft நிறுவனத்தின் செய்யறிவு உதவியாளர் கருவியின் பெயர் என்ன?', opts: ['Microsoft Copilot', 'MS Paint', 'WordPad', 'Control Panel'], ans: 0 },
    { q: 'LLM மாதிரிகள் எவ்வாறு மொழியைக் கற்றுக்கொள்கின்றன?', opts: ['கோடிக்கணக்கான நூல்கள் மற்றும் இணைய உரைத் தரவுகளைப் பகுப்பாய்வு செய்வதன் மூலம்', 'வண்ணம் தீட்டுவதன் மூலம்', 'வன்பொருளை மாற்றுவதன் மூலம்', 'கடிகாரத்தைப் பார்ப்பதன் மூலம்'], ans: 0 },
    { q: 'தமிழ்வழிப் பின்னணி கொண்ட மாணவர்களுக்கு AI கருவிகள் எவ்வாறு உதவுகின்றன?', opts: ['ஆங்கிலப் பாடக் கருத்துகளை எளிய தமிழில் விளக்கிப் புரிய வைக்கின்றன', 'தேர்வை நேரில் வந்து எழுதுகின்றன', 'கணினியை பழுதுபார்க்கின்றன', 'இணைய இணைப்பைத் துண்டிக்கின்றன'], ans: 0 },
    { q: 'செய்யறிவுக் கருவிகளிடம் நாம் கேட்கும் கேள்வி அல்லது இடும் கட்டளை எவ்வாறு அழைக்கப்படுகிறது?', opts: ['Prompt', 'Mouse', 'Printer', 'Cable'], ans: 0 },
    { q: 'AI உருவாக்கும் படங்கள் மற்றும் காணொளிகள் எந்தப் பிரிவின் கீழ் வருகின்றன?', opts: ['Generative AI', 'Spreadsheet', 'Antivirus', 'BIOS'], ans: 0 },
    { q: 'YouTube-இல் நாம் பார்க்கும் காணொளிகளுக்கு ஏற்பப் புதிய காணொளிகளைப் பரிந்துரைப்பது எது?', opts: ['AI பரிந்துரை அமைப்பு (Recommendation Engine)', 'PDF Reader', 'Calculator', 'Webcam'], ans: 0 },
    { q: 'AI-ஐ மாணவர்கள் எதற்காகப் பயன்படுத்துவது கல்வி நேர்மைக்கு உகந்தது?', opts: ['கருத்துகளைப் புரிந்துகொள்ளவும் சுயமாகக் கற்கவும்', 'தேர்வில் காப்பியடிக்க', 'மற்றவர் கட்டுரையைத் திருட', 'ஆசிரியரை ஏமாற்ற'], ans: 0 },
    { q: 'செய்யறிவுக் கருவிகள் மனித அறிவுக்கு மாற்றா அல்லது துணையா?', opts: ['மனித அறிவிற்கு உதவும் ஒரு திறன்மிகு துணைக் கருவி', 'மனிதர்களை முழுமையாக நீக்கும் கருவி', 'விளையாட்டுப் பொம்மை மட்டும்', 'மின்சார சேமிப்புக் கருவி'], ans: 0 },
    { q: 'ஒரே கேள்வியை Gemini மற்றும் ChatGPT ஆகிய இரண்டிலும் கேட்டு ஒப்பிடுவதன் நோக்கம் என்ன?', opts: ['விடைகளின் தெளிவு மற்றும் துல்லியத்தை ஒப்பிட்டுச் சரிபார்த்தல்', 'கணினியின் வேகத்தைக் குறைத்தல்', 'திரையை அணைத்தல்', 'கோப்புகளை அழித்தல்'], ans: 0 },
    { q: 'AI கருவிகளில் "Token" என்பது எதைக் குறிக்கிறது?', opts: ['உரையைச் செயலாக்க AI பிரிக்கும் சிறிய சொல் அல்லது எழுத்துத் துண்டுகள்', 'பேருந்து பயணச்சீட்டு', 'வங்கி அட்டை', 'கணினித் திரை'], ans: 0 },
    { q: 'பேசும் குரலை எழுத்தாக மாற்றும் (Speech-to-Text) வசதி எதன் அடிப்படையில் இயங்குகிறது?', opts: ['செய்யறிவு மற்றும் இயற்கை மொழிச் செயலாக்கம் (NLP)', 'அச்சு இயந்திரம்', 'புகைப்படக் கருவி', 'மின்கலம்'], ans: 0 },
    { q: 'NLP என்பதன் விரிவாக்கம் என்ன?', opts: ['Natural Language Processing', 'National Level Program', 'New Logic Processor', 'Network Line Protocol'], ans: 0 },
    { q: 'செய்யறிவு வழங்கும் தகவல்களில் பழைய தரவுகள் இருக்கக் காரணம் என்ன?', opts: ['அவை குறிப்பிட்ட காலம் வரையிலான தரவுகளில் பயிற்சி அளிக்கப்பட்டிருப்பதால்', 'அவை இணையத்தில் இல்லாததால்', 'அவை கணக்கு போடாததால்', 'அவை தமிழ் அறியாததால்'], ans: 0 },
    { q: 'AI உருவாக்கிய பதிலில் உள்ள மேற்கோள்கள் (Citations) உண்மையானவையா என ஏன் சரிபார்க்க வேண்டும்?', opts: ['AI சில நேரங்களில் இல்லாத நூல்/கட்டுரைப் பெயர்களைக் கற்பனையாக உருவாக்கலாம்', 'எழுத்துருவை மாற்ற', 'பக்க எண்ணைக் கூட்ட', 'நிறத்தை மாற்ற'], ans: 0 },
    { q: 'கல்வியில் AI பயன்பாட்டின் முதல் படிநிலை எது?', opts: ['சரியான மற்றும் தெளிவான கேள்வியை வடிவமைத்தல்', 'விடையை உடனே அச்சிடுதல்', 'கணினியை மூடுதல்', 'பிறர் குறிப்பை நகலெடுத்தல்'], ans: 0 },
    { q: 'இருமொழி (Bilingual) AI பயன்பாடு என்றால் என்ன?', opts: ['தமிழ் மற்றும் ஆங்கிலம் ஆகிய இரு மொழிகளையும் இணைத்துக் கற்றல்', 'இரண்டு கணினிகளை இயக்குதல்', 'இரண்டு முறை சேமித்தல்', 'இரண்டு படங்களை வரைதல்'], ans: 0 },
    { q: 'இந்த 10 வாரச் சான்றிதழ் பாடநெறியின் முதன்மை நோக்கம் என்ன?', opts: ['கற்றல், ஆய்வு, அலுவலகத் திறன் மற்றும் வேலைவாய்ப்பிற்கு AI-ஐப் பயன்படுத்தப் பயிற்சி அளித்தல்', 'கணினி வன்பொருள் விற்பனை செய்தல்', 'காணொளி விளையாட்டு உருவாக்குதல்', 'தட்டச்சு வேகம் மட்டும் சோதித்தல்'], ans: 0 }
  ],
  2: [
    { q: 'AI கருவிக்கு நாம் வழங்கும் கட்டளை அல்லது வினா எவ்வாறு அழைக்கப்படுகிறது?', opts: ['Prompt (கட்டளை)', 'Pixel', 'Modem', 'Cache'], ans: 0 },
    { q: 'R-C-T-F கட்டளை வடிவமைப்பில் "R" எதைக் குறிக்கிறது?', opts: ['Result', 'Role (பாத்திரம்)', 'Random', 'Repeat'], ans: 1 },
    { q: 'R-C-T-F கட்டமைப்பில் "C" எதைக் குறிக்கிறது?', opts: ['Context (பின்னணி / சூழல்)', 'Copy', 'Code', 'Color'], ans: 0 },
    { q: 'R-C-T-F கட்டமைப்பில் "T" எதைக் குறிக்கிறது?', opts: ['Time', 'Task (பணி)', 'Table', 'Text'], ans: 1 },
    { q: 'R-C-T-F கட்டமைப்பில் "F" எதைக் குறிக்கிறது?', opts: ['File', 'Format (வெளியீட்டு வடிவம்)', 'Font', 'Folder'], ans: 1 },
    { q: '"Act as a friendly college professor" என்பது R-C-T-F-இல் எந்தப் பகுதி?', opts: ['Role', 'Context', 'Task', 'Format'], ans: 0 },
    { q: '"Present in 5 bullet points with a table" என்பது R-C-T-F-இல் எந்தப் பகுதி?', opts: ['Role', 'Context', 'Task', 'Format'], ans: 3 },
    { q: '"I am a first-year B.Com student from Tamil medium" என்பது R-C-T-F-இல் எந்தப் பகுதி?', opts: ['Context', 'Role', 'Format', 'Task'], ans: 0 },
    { q: '"Explain the concept of Inflation with a daily example" என்பது R-C-T-F-இல் எந்தப் பகுதி?', opts: ['Task', 'Format', 'Role', 'Context'], ans: 0 },
    { q: 'இருமொழிப் பாலம் (Bilingual Bridge) கட்டளையின் முக்கியப் பயன் என்ன?', opts: ['தமிழில் உள்ள கருத்தை முறையான கல்விசார் ஆங்கிலமாக மாற்றவும் புரிந்துகொள்ளவும் உதவுதல்', 'கணினியை அணைத்தல்', 'படங்களை அழித்தல்', 'இணைய வேகத்தைக் குறைத்தல்'], ans: 0 },
    { q: 'முதல் கட்டளையில் திருப்தியான விடை கிடைக்காவிட்டால் என்ன செய்ய வேண்டும்?', opts: ['Follow-up Prompt மூலம் கட்டளையைத் திருத்தி மேம்படுத்த வேண்டும்', 'பயன்படுத்துவதை நிறுத்த வேண்டும்', 'கணினியை மறுதொடக்கம் செய்ய வேண்டும்', 'ஒரே சொல்லை மீண்டும் இட வேண்டும்'], ans: 0 },
    { q: 'தெளிவான Prompt-இன் முக்கியப் பண்பு எது?', opts: ['குறிப்பிட்ட இலக்கு, சூழல் மற்றும் வடிவம் கொண்டிருத்தல்', 'மிகக் குழப்பமாக இருத்தல்', 'ஒரே ஒரு எழுத்து மட்டும் இருத்தல்', 'பின்னணித் தகவல் இல்லாதிருத்தல்'], ans: 0 },
    { q: '"Explain Photosynthesis" என்ற சாதாரண கட்டளையை விட R-C-T-F கட்டளை ஏன் சிறந்தது?', opts: ['மாணவரின் நிலைக்கும் தேவைக்கும் ஏற்பத் துல்லியமான விடையைத் தருவதால்', 'மிகக் குறைவான சொற்கள் உள்ளதால்', 'விடை தராமல் இருப்பதால்', 'படங்களை மட்டும் காட்டுவதால்'], ans: 0 },
    { q: 'AI-க்கு ஒரு பாத்திரத்தை (Role) வழங்குவதால் என்ன நன்மை ஏற்படுகிறது?', opts: ['அந்தத் துறைசார் நிபுணரின் தொனியிலும் தெளிவிலும் விடை கிடைக்கும்', 'கணினி வேகமாகச் சூடாகும்', 'எழுத்துக்கள் மறையும்', 'இணையம் துண்டிக்கப்படும்'], ans: 0 },
    { q: 'கட்டளையில் "Constraints" (கட்டுப்பாடுகள்) என்றால் என்ன?', opts: ['100 சொற்களுக்குள் எழுதுக, எளிய சொற்களை மட்டும் பயன்படுத்துக போன்ற வரம்புகள்', 'கணினியைப் பூட்டுதல்', 'மின்னஞ்சல் அனுப்புதல்', 'கோப்பை நீக்குதல்'], ans: 0 },
    { q: 'Few-Shot Prompting என்றால் என்ன?', opts: ['AI-க்கு 1 அல்லது 2 எடுத்துக்காட்டுகளைக் கொடுத்து அதே மாதிரியில் விடை கேட்டல்', 'புகைப்படம் எடுத்தல்', 'கணினியை நிறுத்துதல்', 'ஒலிப்பதிவு செய்தல்'], ans: 0 },
    { q: 'Zero-Shot Prompting என்றால் என்ன?', opts: ['எந்த எடுத்துக்காட்டும் கொடுக்காமல் நேரடியாகக் கேள்வி கேட்டல்', 'பூஜ்ஜிய மதிப்பெண் பெறுதல்', 'பதில் இல்லாமல் இருத்தல்', 'திரையை மறைத்தல்'], ans: 0 },
    { q: 'Chain-of-Thought Prompting-இன் பயன் என்ன?', opts: ['விடையைப் படிப்படியாகச் சிந்தித்து (Step-by-step) விளக்கச் செய்தல்', 'விடையைச் சுருக்குதல்', 'வண்ணம் மாற்றுதல்', 'பாடல் பாடுதல்'], ans: 0 },
    { q: 'கடினமான ஆங்கிலச் சொற்களுக்குத் தமிழ் அர்த்தம் பெற Prompt-இல் எதைச் சேர்க்கலாம்?', opts: ['Provide Tamil meanings in brackets for difficult English words', 'Remove all English words', 'Write in French', 'Only show numbers'], ans: 0 },
    { q: 'Prompt Engineering என்பது எதைக் குறிக்கிறது?', opts: ['செய்யறிவுக் கருவிகளிடமிருந்து துல்லியமான வெளியீட்டைப் பெறக் கட்டளைகளை வடிவமைக்கும் கலை', 'கணினி உதிரிபாகங்களைப் பொருத்துதல்', 'மின்சார வயரிங் செய்தல்', 'புத்தகம் அச்சிடுதல்'], ans: 0 },
    { q: 'ஒரு பாடத்தை அட்டவணை வடிவில் ஒப்பிட எந்த Format கட்டளையைப் பயன்படுத்தலாம்?', opts: ['Present the differences in a neat 2-column comparison table', 'Write a 10-page story', 'Draw a random picture', 'List only dates'], ans: 0 },
    { q: 'AI-இடம் "Tone" (தொனி) குறிப்பிடுவதன் நோக்கம் என்ன?', opts: ['விடை முறையானதாக (Formal), நட்பானதாக (Friendly) அல்லது எளிமையானதாக அமைய', 'ஒலியின் அளவைக் கூட்ட', 'திரையின் நிறத்தை மாற்ற', 'எழுத்தை அழிக்க'], ans: 0 },
    { q: 'சாதாரண Prompt-க்கும் R-C-T-F Prompt-க்கும் உள்ள வேறுபாட்டை e-Portfolio-வில் ஏன் பதிவு செய்கிறோம்?', opts: ['கட்டளை வடிவமைப்பால் விடையின் தரம் எவ்வாறு உயர்ந்தது என்பதை ஆதாரத்துடன் காட்ட', 'பக்கங்களை நிரப்ப', 'நேரத்தைக் கடத்த', 'படங்களைச் சேமிக்க'], ans: 0 },
    { q: 'AI தவறான திசையில் விடையளித்தால் எவ்வாறு சரிசெய்யலாம்?', opts: ['"இது என் பாடத்திட்டத்திற்குப் பொருந்தவில்லை; இதனை எளிய தமிழில் சுருக்கவும்" எனத் தொடர் கட்டளை இடலாம்', 'கணினியை அணைக்கலாம்', 'புதிய மின்னஞ்சல் தொடங்கலாம்', 'எதுவும் செய்ய முடியாது'], ans: 0 },
    { q: 'கல்லூரி மாணவர் ஒருவர் கருத்தரங்கிற்குத் தயாராகும்போது Context-இல் எதைக் குறிப்பிட வேண்டும்?', opts: ['தன் வகுப்பு, துறை, பார்வையாளர்கள் மற்றும் நேர அளவு', 'தன் வீட்டு முகவரி', 'தன் வங்கி இருப்பு', 'தன் நண்பர் பெயர்'], ans: 0 },
    { q: 'Prompt-இல் அடைப்புக்குறி `[...]` எதற்காகப் பயன்படுகிறது?', opts: ['மாணவர் தன் சொந்தப் பாட உரையை அல்லது தலைப்பை உள்ளிட வேண்டிய இடத்தைக் குறிக்க', 'உரையை நீக்க', 'கணக்கு போட', 'இணையத்தை மூட'], ans: 0 },
    { q: 'AI-யிடம் "Act as a strict examiner" என்று கூறினால் என்ன நடக்கும்?', opts: ['தேர்வாளர் போலக் கறாராக விடைகளை மதிப்பிட்டுப் பிழைகளைச் சுட்டிக்காட்டும்', 'விளையாட்டுச் செய்தி சொல்லும்', 'பாடல் பாடும்', 'படம் வரையும்'], ans: 0 },
    { q: 'ஒரு பெரிய கட்டுரையை 5 முக்கியக் குறிப்புகளாக மாற்ற எந்த Task சொல் உதவும்?', opts: ['Summarize into 5 key bullet points', 'Expand into 5000 words', 'Translate to Latin', 'Delete paragraph'], ans: 0 },
    { q: 'நல்ல Prompt-இல் தவிர்க்க வேண்டியது எது?', opts: ['தெளிவற்ற, இருபொருள் தரும் குழப்பமான வாக்கியங்கள்', 'குறிப்பிட்ட வடிவம்', 'தெளிவான இலக்கு', 'பின்னணி விவரம்'], ans: 0 },
    { q: 'R-C-T-F முறையைப் பயன்படுத்துவதால் மாணவருக்குக் கிடைக்கும் முக்கியப் பயன் என்ன?', opts: ['நேரம் மிச்சமாவதுடன் துல்லியமான, கற்க எளிதான விடைகள் கிடைக்கும்', 'இணையக் கட்டணம் குறையும்', 'கணினி எடை குறையும்', 'விசைப்பலகை மாறும்'], ans: 0 }
  ],
  3: [
    { q: 'ஆங்கிலப் பத்தியில் உள்ள இலக்கணப் பிழைகளைத் திருத்த AI-க்கு என்ன கட்டளை இடலாம்?', opts: ['Check grammar and explain mistakes in Tamil', 'Delete all words', 'Play music', 'Draw a circle'], ans: 0 },
    { q: 'புதிய ஆங்கிலக் கலைச்சொற்களைக் கற்க எந்த வடிவம் மிகவும் பயனுள்ளது?', opts: ['சொல் – தமிழ் பொருள் – எடுத்துக்காட்டு வாக்கியம் கொண்ட அட்டவணை', 'எண்கள் மட்டும்', 'படங்கள் மட்டும்', 'காலியான பக்கம்'], ans: 0 },
    { q: 'ஆங்கில உரையாடல் பயிற்சிக்கு (Speaking Practice) AI-ஐ எவ்வாறு பயன்படுத்தலாம்?', opts: ['Role-play நேர்காணல் அல்லது உரையாடல் துணையாக', 'கால்குலேட்டராக', 'வால்பேப்பராக', 'கடிகாரமாக'], ans: 0 },
    { q: '"Paraphrasing" என்றால் என்ன?', opts: ['பொருள் மாறாமல் எளிய, தெளிவான நடையில் மாற்றி எழுதுதல்', 'முழுவதுமாக நீக்குதல்', 'எழுத்துருவைப் பெரிதாக்குதல்', 'அச்சிடுதல்'], ans: 0 },
    { q: 'கல்லூரித் தேர்வில் எழுதுவதற்கு ஏற்ற ஆங்கில நடை எது?', opts: ['Academic & Clear English (தெளிவான கல்வி நடை)', 'SMS சுருக்கெழுத்துகள் (u, r, plz)', 'பேச்சு வழக்கு மட்டும்', 'குறியீடுகள் மட்டும்'], ans: 0 },
    { q: 'AI தரும் ஆங்கில மொழிபெயர்ப்பில் கவனிக்க வேண்டிய முக்கியக் கூறு எது?', opts: ['துறைசார் கலைச்சொற்களின் சரியான பொருள்', 'எழுத்தின் நிறம்', 'கோப்பின் அளவு', 'திரையின் வெளிச்சம்'], ans: 0 },
    { q: 'வாரத்திற்கு எத்தனை புதிய ஆங்கிலச் சொற்களைக் கற்று வாக்கியத்தில் அமைப்பது சிறந்தது?', opts: ['15–20 சொற்கள்', '0 சொற்கள்', '1000 சொற்கள் ஒரே நாளில்', 'எழுத்துகள் மட்டும்'], ans: 0 },
    { q: 'சாதாரண ஆங்கில வாக்கியத்தை முறையான (Formal) வாக்கியமாக மாற்ற எந்தச் சொல் உதவும்?', opts: ['Rewrite in polite formal academic English', 'Make it funny slang', 'Translate to Morse code', 'Remove verbs'], ans: 0 },
    { q: 'AI உதவியுடன் கற்ற ஆங்கிலச் சொற்களை நினைவில் நிறுத்தச் சிறந்த வழி எது?', opts: ['சொந்தமாக 2 வாக்கியங்களில் எழுதிப் பழகுதல்', 'ஒருமுறை மட்டும் பார்த்து மூடுதல்', 'சேமிக்காமல் விடுதல்', 'மற்றவரிடம் கொடுத்துவிடுதல்'], ans: 0 },
    { q: 'மொழித்திறன் பயிற்சியில் AI எவ்வாறு செயல்படுகிறது?', opts: ['தனிப்பட்ட மொழிப் பயிற்சியாளராக (Personal Tutor)', 'தேர்வு எழுதும் நபராக', 'கணினி வைரஸாக', 'இணைய உலாவியாக'], ans: 0 },
    { q: 'ஆங்கில இலக்கணப் பிழைகளைத் திருத்தும்போது ஏன் தமிழில் விளக்கம் கேட்க வேண்டும்?', opts: ['அதே பிழை மீண்டும் வராமல் இலக்கண விதியைத் தெளிவாகப் புரிந்துகொள்ள', 'பக்கத்தை நிரப்ப', 'ஆங்கிலத்தை மறக்க', 'எழுத்தை மறைக்க'], ans: 0 },
    { q: 'Tenses (காலங்கள்) பிழையைச் சரிசெய்ய AI-இடம் எவ்வாறு கேட்கலாம்?', opts: ['Identify verb tense errors in my paragraph and show the correct forms', 'Remove all verbs', 'Count the letters', 'Change font size'], ans: 0 },
    { q: '"Academic Vocabulary" என்றால் என்ன?', opts: ['கல்லூரிப் பாடங்கள் மற்றும் ஆய்வுக் கட்டுரைகளில் பயன்படும் தரமான சொற்களஞ்சியம்', 'விளையாட்டு மைதானச் சொற்கள்', 'திரைப்படப் பாடல் வரிகள்', 'சமையல் குறிப்புகள்'], ans: 0 },
    { q: 'ஆங்கிலத்தில் பேசும் தயக்கத்தைப் போக்க AI உடனான உரையாடலில் எவ்வாறு கட்டளையிடலாம்?', opts: ['Ask me one simple question at a time and gently correct my reply', 'Write a 2000-word essay', 'Do not reply to me', 'Speak in Latin'], ans: 0 },
    { q: 'தமிழில் சிந்தித்த கருத்தை ஆங்கிலத்தில் எழுதும்போது AI-ஐ எவ்வாறு பயன்படுத்த வேண்டும்?', opts: ['முதலில் நாமே ஆங்கிலத்தில் எழுதி, பின்னர் AI கொண்டு செம்மைப்படுத்த வேண்டும்', 'எதுவும் எழுதாமல் AI-யையே எழுதச் சொல்ல வேண்டும்', 'தமிழிலேயே தேர்வு எழுத வேண்டும்', 'சொற்களைத் தவிர்க்க வேண்டும்'], ans: 0 },
    { q: 'Synonyms (இணைச்சொற்கள்) கற்பதன் பயன் என்ன?', opts: ['ஒரே சொல்லைத் திரும்பத் திரும்பப் பயன்படுத்தாமல் வளமான ஆங்கிலத்தில் எழுத உதவும்', 'சொற்களைக் குறைக்க', 'வாக்கியத்தை அழிக்க', 'எண்களை மாற்ற'], ans: 0 },
    { q: 'Subject-Verb Agreement பிழை என்றால் என்ன?', opts: ['எழுவாய்க்கு (ஒருமை/பன்மை) ஏற்ற வினைச்சொல் அமையாமல் ஏற்படும் பிழை', 'எழுத்துப்பிழை மட்டும்', 'நிறுத்தற்குறி மட்டும்', 'இடைவெளி மட்டும்'], ans: 0 },
    { q: 'கடினமான ஆங்கிலப் பத்தியை எளிமையாக்க எந்தக் கட்டளை உதவும்?', opts: ['Simplify this paragraph into B1-level easy English for a college student', 'Make it more complicated', 'Translate to binary', 'Delete vowels'], ans: 0 },
    { q: 'ஆங்கில உச்சரிப்பை (Pronunciation) மேம்படுத்த AI கருவிகளில் உள்ள எந்த வசதியைப் பயன்படுத்தலாம்?', opts: ['Voice / Read Aloud (ஒலி வாசிப்பு) வசதி', 'Print Screen', 'Calculator', 'Zip File'], ans: 0 },
    { q: 'கருத்தரங்கில் (Seminar) பேசத் தொடங்கும்போது பயன்படுத்தக்கூடிய முறையான ஆங்கிலத் தொடர் எது?', opts: ['Good morning everyone, today I am going to present on...', 'Hey guys listen now', 'Start the slide fast', 'No need to introduce'], ans: 0 },
    { q: 'ஆங்கிலக் கட்டுரையில் பத்திகளை இணைக்கப் பயன்படும் இணைப்புச் சொற்கள் (Transition Words) எவை?', opts: ['Furthermore, However, Therefore, In conclusion', 'And, But, So மட்டும்', '1, 2, 3 மட்டும்', 'Yes, No மட்டும்'], ans: 0 },
    { q: 'AI திருத்திய ஆங்கில வாக்கியத்திற்கும் நம் மூல வாக்கியத்திற்கும் உள்ள வேறுபாட்டை ஒப்பிடுவதால் என்ன பயன்?', opts: ['நம் எழுத்து நடையில் உள்ள பலவீனங்களை அறிந்து திருத்திக்கொள்ள முடியும்', 'நேரம் வீணாகும்', 'மதிப்பெண் குறையும்', 'கோப்பு அழியும்'], ans: 0 },
    { q: 'Collocations என்றால் என்ன?', opts: ['ஆங்கிலத்தில் இயல்பாக இணைந்து வரும் சொல் சேர்க்கைகள் (எ.கா: make a decision)', 'கணினி வன்பொருள்', 'இணைய முகவரி', 'படத்தொகுப்பு'], ans: 0 },
    { q: 'ஆங்கிலத்தில் கேள்வி கேட்கும் திறனை வளர்க்க AI-யிடம் என்ன பயிற்சி செய்யலாம்?', opts: ['ஒரு தலைப்பைக் கொடுத்து 5 Wh-questions உருவாக்கச் சொல்லிப் பழகுதல்', 'பதில் மட்டும் படித்தல்', 'கேள்விகளைத் தவிர்த்தல்', 'எண்களை எண்ணுதல்'], ans: 0 },
    { q: 'Active Voice மற்றும் Passive Voice மாற்றங்களைப் புரிந்துகொள்ள AI எவ்வாறு உதவும்?', opts: ['எடுத்துக்காட்டு வாக்கியங்களுடன் மாற்றும் விதிகளைத் தமிழில் விளக்கித் தரும்', 'வாக்கியத்தை நீக்கும்', 'படத்தை மாற்றும்', 'ஒலியை நிறுத்தும்'], ans: 0 },
    { q: 'Idioms and Phrases (மரபுத்தொடர்கள்) கற்கும்போது AI-யிடம் எதைக் கேட்க வேண்டும்?', opts: ['அதன் நேரடிப் பொருள் அல்லாத உண்மையான சூழல் பொருளும் எடுத்துக்காட்டும்', 'எழுத்து எண்ணிக்கை மட்டும்', 'அகரவரிசை மட்டும்', 'நிறம் மட்டும்'], ans: 0 },
    { q: 'மின்னஞ்சல் அல்லது கடிதத்தில் "Informal" சொற்களைத் தவிர்க்க AI-க்கு என்ன கட்டளை இடலாம்?', opts: ['Replace casual/slang words with formal professional equivalents', 'Add emojis', 'Use short SMS forms', 'Make it rude'], ans: 0 },
    { q: 'ஆங்கில வாசிப்புத் திறனை (Reading Comprehension) வளர்க்க AI எவ்வாறு உதவும்?', opts: ['ஒரு பத்தியைக் கொடுத்து அதிலிருந்து புரிதல் வினாக்களைக் கேட்டுச் சோதிக்கும்', 'புத்தகத்தை மூடும்', 'எழுத்தை மறைக்கும்', 'திரையை அணைக்கும்'], ans: 0 },
    { q: 'ஒரு வாரத்தில் கற்ற 10 புதிய ஆங்கிலச் சொற்களை e-Portfolio-வில் எவ்வாறு ஆவணப்படுத்த வேண்டும்?', opts: ['சொல், தமிழ் அர்த்தம், சொந்த வாக்கியம் கொண்ட அட்டவணையாக', 'சொற்களை மட்டும் வரிசையாக', 'வெற்றுப் பக்கமாக', 'படமாக மட்டும்'], ans: 0 },
    { q: 'ஆங்கிலத் திறன் மேம்பாட்டில் AI-ஐப் பயன்படுத்தும்போது கடைப்பிடிக்க வேண்டிய முக்கிய விதி எது?', opts: ['AI தரும் விடையைப் பார்த்துப் புரிந்துகொண்டு சுயமாக எழுதிப் பழகுதல்', 'படிக்காமலேயே நகலெடுத்துச் சமர்ப்பித்தல்', 'இலக்கணத்தைக் கவனிக்காமல் விடுதல்', 'தமிழ் விளக்கத்தைத் தவிர்த்தல்'], ans: 0 }
  ],
  4: [
    { q: 'கடினமான பாடப்பகுதியை எளிமையாகப் புரிந்துகொள்ள AI-இடம் எவ்வாறு கேட்கலாம்?', opts: ['Explain this concept in simple Tamil with a daily-life example', 'Write 5000 complex words', 'Hide the answer', 'Only give dates'], ans: 0 },
    { q: '"Feynman Technique" (ஃபெய்ன்மேன் முறை) என்பது எதைக் குறிக்கிறது?', opts: ['ஒரு கருத்தை மிக எளிமையாகப் பிறருக்கு விளக்குவது போல் கற்றல்', 'மனப்பாடம் மட்டும் செய்தல்', 'படிக்காமல் தேர்வு எழுதுதல்', 'வேகமாகத் தட்டச்சு செய்தல்'], ans: 0 },
    { q: 'தேர்வுக்கு முன் விரைவாகத் திருப்புதல் (Revision) செய்ய AI-இல் எதை உருவாக்கலாம்?', opts: ['5 முக்கியக் குறிப்புகள் & Mind Map சுருக்கம்', 'விளம்பரப் பதாகை', 'பாடல் வரிகள்', 'கணினி நிரல்'], ans: 0 },
    { q: 'சுயமதிப்பீட்டிற்காக AI-இடம் எத்தகைய வினாக்களை உருவாக்கச் சொல்லலாம்?', opts: ['பதில்கள் மற்றும் விளக்கத்துடன் கூடிய 5 MCQ வினாக்கள்', 'விடை இல்லாத கேள்விகள் மட்டும்', 'தொடர்பில்லாத வினாக்கள்', 'வெற்றுத் தாள்'], ans: 0 },
    { q: 'AI உருவாக்கிய பாடக் குறிப்புகளை எதனுடன் ஒப்பிட்டுச் சரிபார்க்க வேண்டும்?', opts: ['பல்கலைக்கழகப் பாடத்திட்டம் மற்றும் பாடநூல்', 'சமூக வலைத்தள வதந்திகள்', 'விளையாட்டுச் செய்திகள்', 'திரைப்பட விமர்சனங்கள்'], ans: 0 },
    { q: 'இரு கோட்பாடுகளுக்கு இடையேயான வேறுபாட்டைக் கற்கச் சிறந்த வடிவம் எது?', opts: ['ஒப்பீட்டு அட்டவணை (Comparison Table)', 'நீளமான ஒரே பத்தி', 'புள்ளிகள் இல்லாத உரை', 'எண்கள் மட்டும்'], ans: 0 },
    { q: '"Mnemonic" (நினைவுக் குறிப்பு) உருவாக்க AI எவ்வாறு உதவுகிறது?', opts: ['முதல் எழுத்துகளை இணைத்து எளிய நினைவுச் சொற்கள் உருவாக்கித் தரும்', 'பாடத்தை நீக்கும்', 'கணினியை மூடும்', 'ஒலியை நிறுத்தும்'], ans: 0 },
    { q: 'தேர்வு தயாரிப்பில் AI-ஐ நம்பிச் செய்யக் கூடாத தவறு எது?', opts: ['பாடநூலைப் படிக்காமல் AI சுருக்கத்தை மட்டும் நம்புதல்', 'மாதிரி வினாக்களைத் தீர்த்துப் பார்த்தல்', 'சந்தேகங்களைக் கேட்டுத் தெளிவுபெறுதல்', 'குறிப்புகளைத் தமிழில் மொழிபெயர்த்துப் புரிந்துகொள்ளுதல்'], ans: 0 },
    { q: '10 மதிப்பெண் கட்டுரை வினாவிற்கு AI-இடம் எதைக் கேட்பது சிறந்தது?', opts: ['முன்னுரை, துணைத் தலைப்புகள், முடிவுரை கொண்ட கட்டமைப்பு (Outline)', 'ஒரே ஒரு வரி பதில்', 'படம் மட்டும்', 'கவிதை மட்டும்'], ans: 0 },
    { q: 'கற்றல் திறனை மேம்படுத்த AI-இடம் கேட்க வேண்டிய சிறந்த தொடர் கேள்வி எது?', opts: ['இப்போது என்னை 3 கேள்விகள் கேட்டு என் புரிதலைச் சோதிக்கவும்', 'எனக்குப் பதில் சொல்லாதே', 'பாடத்தை மாற்று', 'திரையை மூடு'], ans: 0 },
    { q: 'Analogy (ஒப்புமை) முறையில் கற்பதன் நன்மை என்ன?', opts: ['அறிந்த அன்றாட நிகழ்வோடு ஒப்பிடுவதால் புதிய கோட்பாடு எளிதில் புரியும்', 'பாடம் கடினமாகும்', 'சொற்கள் குறையும்', 'நேரம் வீணாகும்'], ans: 0 },
    { q: '5 மதிப்பெண் வினாவிற்கான விடையை AI-இடம் கேட்கும்போது எதைக் குறிப்பிட வேண்டும்?', opts: ['5 முக்கியப் புள்ளிகளும் ஒரு எடுத்துக்காட்டும் கொண்ட 150 சொல் விடை', '10 பக்கக் கட்டுரை', 'ஒரு சொல் விடை', 'கவிதை வடிவம்'], ans: 0 },
    { q: 'Mind Map (மனவரைபடம்) குறிப்புகளின் முக்கியப் பயன் என்ன?', opts: ['ஒரு பாடத்தின் மையக் கருத்தையும் கிளைத் தலைப்புகளையும் ஒரே பார்வையில் நினைவில் கொள்ள உதவும்', 'படத்தை அழிக்க', 'கணக்கு போட', 'இணையம் இணைக்க'], ans: 0 },
    { q: 'கணிதம் அல்லது புள்ளியியல் கணக்குகளைக் கற்க AI-ஐ எவ்வாறு பயன்படுத்தலாம்?', opts: ['ஒவ்வொரு படிநிலையையும் (Step-by-step) விளக்கித் தருமாறு கேட்டுப் புரிந்துகொள்ளலாம்', 'விடையை மட்டும் நகலெடுக்கலாம்', 'கணக்கைத் தவிர்க்கலாம்', 'எண்களை மாற்றலாம்'], ans: 0 },
    { q: 'முந்தைய ஆண்டு வினாத்தாள்களை (Previous Year Question Papers) AI-இல் இட்டு என்ன செய்யலாம்?', opts: ['அடிக்கடி கேட்கப்படும் முக்கியத் தலைப்புகளை அடையாளம் காணலாம்', 'வினாத்தாளை அழிக்கலாம்', 'மதிப்பெண் மாற்றலாம்', 'பெயரை மாற்றலாம்'], ans: 0 },
    { q: 'Active Recall (செயல்முறை நினைவுகூர்தல்) என்றால் என்ன?', opts: ['படித்ததைப் பார்க்காமல் வினாக்களுக்கு விடையளித்து நினைவுபடுத்திப் பார்த்தல்', 'திரும்பத் திரும்பப் படித்தல் மட்டும்', 'புத்தகத்தை மூடி வைத்தல்', 'பிறர் குறிப்பைப் பார்த்தல்'], ans: 0 },
    { q: 'Flashcards (நினைவூட்டல் அட்டைகள்) உருவாக்க AI-க்கு என்ன கட்டளை இடலாம்?', opts: ['Create 10 Question-Answer flashcards from this chapter for quick revision', 'Delete all questions', 'Draw a house', 'Write a song'], ans: 0 },
    { q: 'ஒரு பாடத்தில் உள்ள முக்கிய வரையறைகளை (Definitions) மட்டும் தொகுக்க என்ன கேட்கலாம்?', opts: ['Extract all key technical terms and their crisp 2-line definitions', 'Write a story', 'Remove headings', 'Count pages'], ans: 0 },
    { q: 'AI உருவாக்கிய வினாடி வினாவில் (Quiz) தவறான விடை அளித்தால் என்ன செய்ய வேண்டும்?', opts: ['ஏன் அந்த விடை தவறு என்பதற்கான விளக்கத்தை AI-இடம் கேட்டுத் திருத்திக்கொள்ள வேண்டும்', 'அப்படியே விட்டுவிட வேண்டும்', 'கேள்வியை நீக்க வேண்டும்', 'கணினியை மூட வேண்டும்'], ans: 0 },
    { q: 'Case Study (சூழல் ஆய்வு) வினாக்களைத் தீர்க்க AI எவ்வாறு உதவுகிறது?', opts: ['சிக்கலைப் பகுப்பாய்வு செய்து தீர்வு காணும் கோணங்களை விளக்குகிறது', 'வினாவை மறைக்கிறது', 'எண்களை அழிக்கிறது', 'படம் வரைகிறது'], ans: 0 },
    { q: 'தேர்வு அட்டவணை (Study Timetable) தயாரிக்க AI-க்கு என்ன விவரங்களைத் தர வேண்டும்?', opts: ['பாடங்களின் எண்ணிக்கை, கடினமான பாடங்கள் மற்றும் தினசரி படிக்கும் நேரம்', 'நண்பர்கள் பெயர்', 'வீட்டின் நிறம்', 'உணவுப் பட்டியல்'], ans: 0 },
    { q: 'கடினமான ஆங்கிலப் பாடப்பகுதியைத் தமிழில் மொழிபெயர்த்துப் படிக்கும்போது கவனிக்க வேண்டியது எது?', opts: ['ஆங்கிலக் கலைச்சொற்களையும் (Keywords) சேர்த்தே நினைவில் வைத்துக்கொள்வது', 'ஆங்கிலச் சொற்களை முழுமையாக மறப்பது', 'பரீட்சையில் தமிழில் மட்டும் எழுதுவது', 'தலைப்பை மாற்றுவது'], ans: 0 },
    { q: 'Self-Testing (சுயபரிசோதனை) செய்வதன் மிக முக்கியப் பயன் என்ன?', opts: ['தேர்வு பயம் நீங்கி எந்தப் பகுதியில் கூடுதல் கவனம் தேவை என அறிய முடியும்', 'மதிப்பெண் குறையும்', 'நேரம் வீணாகும்', 'புத்தகம் தேவையில்லை'], ans: 0 },
    { q: 'ஒரு பாடத்தின் சுருக்கத்தை (Summary) உருவாக்கும்போது மூலப் பாடநூலை ஏன் பார்க்க வேண்டும்?', opts: ['பாடத்திட்டத்தில் உள்ள முக்கியக் கருத்து எதுவும் விடுபடவில்லை என்பதை உறுதிசெய்ய', 'அட்டையைப் பார்க்க', 'விலையை அறிய', 'பக்கத்தை எண்ண'], ans: 0 },
    { q: 'Bloom’s Taxonomy அடிப்படையில் உயர்நிலைச் சிந்தனை வினாக்களை (HOTS) உருவாக்க AI உதவுமா?', opts: ['ஆம், பகுப்பாய்வு மற்றும் பயன்பாட்டு வினாக்களை உருவாக்கித் தரும்', 'இல்லை, எண்கள் மட்டுமே தரும்', 'படங்கள் மட்டுமே தரும்', 'பாடல் மட்டுமே தரும்'], ans: 0 },
    { q: 'குழுவாகப் படிக்கும்போது (Group Study) AI-ஐ எவ்வாறு பயன்படுத்தலாம்?', opts: ['விவாதத் தலைப்புகளையும் போட்டி வினாக்களையும் உருவாக்கப் பயன்படுத்தலாம்', 'பேசாமல் இருக்கலாம்', 'கணினியை அணைக்கலாம்', 'தனியாகப் போகலாம்'], ans: 0 },
    { q: 'தேர்வுக்கு முந்தைய நாள் திருப்புதலுக்கு எந்த வடிவம் சிறந்தது?', opts: ['1-பக்க Cheat Sheet / முக்கியச் சூத்திரங்கள் மற்றும் குறிப்புச் சுருக்கம்', '500 பக்கப் புதிய புத்தகம்', 'கட்டுரைப் போட்டி', 'புதிய மென்பொருள்'], ans: 0 },
    { q: 'AI-யிடம் "Explain like I am 12 years old" என்று கேட்பதன் நோக்கம் என்ன?', opts: ['மிக எளிய மொழியில் அடிப்படைக் கருத்தைத் தெளிவாகப் புரிந்துகொள்ள', 'வயதைக் குறைக்க', 'விளையாட', 'கணக்கு போட'], ans: 0 },
    { q: 'பாடக் குறிப்புகளை e-Portfolio-வில் சேமிப்பதால் எதிர்காலத்தில் என்ன பயன்?', opts: ['பருவத் தேர்வு மற்றும் போட்டித் தேர்வுகளுக்கு உடனடியாகத் திருப்புதல் செய்ய உதவும்', 'கணினி வேகம் குறையும்', 'பயன் இல்லை', 'கோப்பு அழியும்'], ans: 0 },
    { q: 'கற்றலில் AI-இன் சரியான அணுகுமுறை எது?', opts: ['புரிந்துகொள்ளல் → சுயமாக எழுதுதல் → பாடநூலுடன் சரிபார்த்தல்', 'நகலெடுத்தல் → ஒட்டுதல் → சமர்ப்பித்தல்', 'படிக்காமல் விடுதல்', 'சரிபார்க்காமல் நம்புதல்'], ans: 0 }
  ],
  5: [
    { q: 'Google NotebookLM கருவியின் மிக முக்கியச் சிறப்பு என்ன?', opts: ['நாம் பதிவேற்றும் PDF/ஆதாரங்களை மட்டுமே அடிப்படையாகக் கொண்டு விடையளித்தல்', 'இணைய விளையாட்டுகளை இயக்குதல்', 'புகைப்படங்களைத் திருத்துதல்', 'வீடியோ அழைப்பு செய்தல்'], ans: 0 },
    { q: 'NotebookLM-இல் ஒரு பதிலுக்கு அருகில் தோன்றும் சிறிய எண்கள் (1, 2, 3...) எதைக் குறிக்கின்றன?', opts: ['மூல ஆவணத்தின் எந்தப் பகுதியிலிருந்து தகவல் எடுக்கப்பட்டது என்ற சான்று (Citation)', 'பக்கத்தின் எண் மட்டும்', 'வினாவின் மதிப்பெண்', 'தவறான பதில்கள்'], ans: 0 },
    { q: 'NotebookLM-இல் உள்ள "Audio Overview" வசதியின் பயன் என்ன?', opts: ['பதிவேற்றிய பாடக்குறிப்புகளை இருவர் உரையாடும் ஒலிச் சுருக்கமாகக் (Podcast) கேட்டல்', 'பாடல்களைப் பதிவிறக்குதல்', 'ஒலியைப் பதிவு செய்தல்', 'அலாரம் வைத்தல்'], ans: 0 },
    { q: 'NotebookLM கருவியில் எவற்றை மூல ஆதாரங்களாக (Sources) இணைக்க முடியும்?', opts: ['PDF கோப்புகள், Google Docs, வலைத்தள இணைப்புகள், YouTube இணைப்புகள்', 'MP3 பாடல்கள் மட்டும்', 'படங்கள் மட்டும்', 'எதையும் இணைக்க முடியாது'], ans: 0 },
    { q: 'ஆய்வுக் கட்டுரை எழுதும்போது Hallucination பிழையைத் தவிர்க்கச் சிறந்த கருவி எது?', opts: ['Google NotebookLM (Source-grounded AI)', 'சாதாரண விளையாட்டுச் செயலி', 'கால்குலேட்டர்', 'கடிகாரம்'], ans: 0 },
    { q: 'NotebookLM-இல் "Study Guide" பொத்தானை அழுத்தினால் என்ன உருவாகும்?', opts: ['வினாவிடை, கலைச்சொல் அகராதி மற்றும் கட்டுரைத் தலைப்புகள்', 'புதிய கணினி நிரல்', 'புகைப்பட ஆல்பம்', 'வங்கி அறிக்கை'], ans: 0 },
    { q: 'பிறர் எழுதிய ஆய்வுக் கருத்துகளை நம் கட்டுரையில் பயன்படுத்தும்போது என்ன செய்ய வேண்டும்?', opts: ['மேற்கோள் (Citation / Reference) குறிப்பிட வேண்டும்', 'நம் பெயரை மட்டும் போட வேண்டும்', 'ஆதாரத்தை மறைக்க வேண்டும்', 'மாற்றாமல் நகலெடுக்க வேண்டும்'], ans: 0 },
    { q: 'பல PDF கோப்புகளை ஒப்பிட்டு ஆய்வு செய்ய NotebookLM-இல் எத்தனை ஆதாரங்களைச் சேர்க்கலாம்?', opts: ['ஒரே நோட்புக்கில் பல ஆதாரங்களை (Multi-source) இணைக்கலாம்', 'ஒன்று மட்டுமே', 'எதுவும் முடியாது', 'படங்கள் மட்டுமே'], ans: 0 },
    { q: 'கலைச்சொல் அகராதி (Bilingual Glossary) என்றால் என்ன?', opts: ['கலைச்சொற்களும் அவற்றின் தமிழ்–ஆங்கிலப் பொருள்களும் கொண்ட தொகுப்பு', 'படங்களின் பட்டியல்', 'எண்களின் வரிசை', 'மின்னஞ்சல் முகவரி'], ans: 0 },
    { q: 'ஆய்வுத் திறனில் AI-இன் சரியான பங்கு எது?', opts: ['ஆதாரங்களைத் தொகுக்கவும் சுருக்கவும் உதவும் ஆய்வுத் துணைவன்', 'ஆய்வாளருக்குப் பதிலாகப் பட்டம் பெறுபவர்', 'தரவுகளை அழிப்பவர்', 'தேவையற்ற கருவி'], ans: 0 },
    { q: 'Source-Grounded AI என்றால் என்ன?', opts: ['பயனர் வழங்கிய ஆவணங்களின் வரம்பிற்குள் மட்டுமே நின்று பதிலளிக்கும் செய்யறிவு', 'இணையம் முழுவதும் தேடும் கருவி', 'விளையாட்டு மென்பொருள்', 'கணினி வைரஸ்'], ans: 0 },
    { q: 'NotebookLM-இல் "Save to Note" வசதியின் பயன் என்ன?', opts: ['முக்கியமான பதில்களையும் மேற்கோள்களையும் தனி குறிப்பாகச் சேமித்து வைத்தல்', 'கோப்பை நீக்குதல்', 'கணினியை அணைத்தல்', 'இணையத்தைத் துண்டித்தல்'], ans: 0 },
    { q: 'ஆய்வுக் கட்டுரையில் "Literature Review" (முன்னாய்வுச் சுருக்கம்) செய்ய NotebookLM எவ்வாறு உதவும்?', opts: ['பதிவேற்றிய 5 ஆய்வுக் கட்டுரைகளின் முக்கிய முடிவுகளை ஒப்பிட்டுத் தொகுத்துத் தரும்', 'புதிய கட்டுரையைத் திருடும்', 'படங்களை மாற்றும்', 'எண்களை அழிக்கும்'], ans: 0 },
    { q: 'NotebookLM-இல் உள்ள மேற்கோள் எண்ணை (Citation Number) சொடுக்கினால் (Click) என்ன நிகழும்?', opts: ['மூல PDF ஆவணத்தில் அந்தத் தகவல் இடம்பெற்றுள்ள சரியான பத்தி திறந்து காட்டப்படும்', 'கணினி மூடப்படும்', 'பாடல் ஒலிக்கும்', 'புதிய தாவல் மூடப்படும்'], ans: 0 },
    { q: 'ஒரு தகவலின் நம்பகத்தன்மையை (Credibility) இணையத்தில் எவ்வாறு சரிபார்க்கலாம்?', opts: ['அரசுத் தளங்கள் (.gov), பல்கலைக்கழகத் தளங்கள் (.edu) மற்றும் ஆய்விதழ்கள் மூலம்', 'சமூக வலைத்தள வதந்திகள் மூலம்', 'அநாமதேய வலைப்பூக்கள் மூலம்', 'விளம்பரங்கள் மூலம்'], ans: 0 },
    { q: 'YouTube கல்வி காணொளியின் இணைப்பை NotebookLM-இல் சேர்த்தால் என்ன செய்ய முடியும்?', opts: ['அந்தக் காணொளியின் முழு உரையையும் சுருக்கி வினாக்கள் கேட்க முடியும்', 'காணொளியை நீக்க முடியும்', 'பாடல் பாட முடியும்', 'படம் வரைய முடியும்'], ans: 0 },
    { q: 'ஆய்வு நெறிமுறைகளில் (Research Ethics) மிக முக்கியமானது எது?', opts: ['மூல ஆசிரியருக்கு உரிய அங்கீகாரமும் மேற்கோளும் அளித்தல்', 'பிறர் தரவை மறைத்தல்', 'போலித் தரவு உருவாக்குதல்', 'சரிபார்க்காமல் பதிப்பித்தல்'], ans: 0 },
    { q: 'NotebookLM-இல் "Briefing Doc" எதற்காகப் பயன்படுகிறது?', opts: ['ஆவணத்தின் முக்கியக் கருத்துகளை நிர்வாகச் சுருக்கமாக (Executive Summary) உருவாக்க', 'கடிதம் அழிக்க', 'படம் வரைய', 'கணக்கு போட'], ans: 0 },
    { q: 'இரு வேறு ஆய்வுக் கட்டுரைகளுக்கு இடையேயான முரண்பாடுகளைக் கண்டறிய NotebookLM-இல் என்ன கேட்கலாம்?', opts: ['Compare both sources and list points where they agree and disagree', 'Delete both PDFs', 'Only show titles', 'Count words'], ans: 0 },
    { q: 'PDF கோப்பிலிருந்து 10 முக்கியக் கலைச்சொற்களைத் தமிழ் விளக்கத்துடன் பெற எவ்வாறு கட்டளையிடலாம்?', opts: ['Extract 10 key terms from the uploaded source and provide Tamil meanings', 'Translate to German', 'Remove all nouns', 'Make a poem'], ans: 0 },
    { q: 'Audio Overview வசதியில் உள்ள "Interactive Mode" எதற்கு உதவுகிறது?', opts: ['ஒலிச் சுருக்கத்தைக் கேட்கும்போது இடையே நம் சந்தேகத்தைக் கேட்டு விடை பெற', 'ஒலியை நிறுத்த மட்டும்', 'பாடலை மாற்ற', 'திரையை அணைக்க'], ans: 0 },
    { q: 'ஆய்வுத் தரவுகளைத் தொகுக்கும்போது "Primary Source" (முதன்மை ஆதாரம்) என்றால் என்ன?', opts: ['நேரடி ஆய்வு முடிவுகள், அசல் ஆவணங்கள் அல்லது நேரடித் தரவுகள்', 'மூன்றாம் நபர் வதந்தி', 'விளம்பரப் பலகை', 'கற்பனைக் கதை'], ans: 0 },
    { q: 'NotebookLM-இல் பதிவேற்றப்பட்ட ஆவணத்தில் இல்லாத ஒரு கேள்வியைக் கேட்டால் அது என்ன செய்யும்?', opts: ['வழங்கப்பட்ட ஆதாரங்களில் இதற்கான தகவல் இல்லை என்று நேர்மையாகத் தெரிவிக்கும்', 'கற்பனையாகப் பதில் சொல்லும்', 'கணினியை நிறுத்தும்', 'படத்தைக் காட்டும்'], ans: 0 },
    { q: 'ஆய்வுக் கட்டுரையின் "Abstract" (ஆய்வுச் சுருக்கம்) என்றால் என்ன?', opts: ['முழு ஆய்வின் நோக்கம், முறை மற்றும் முடிவை 150–250 சொற்களில் கூறும் சுருக்கம்', 'நன்றி உரை', 'பொருளடக்கம்', 'முகப்பு அட்டை'], ans: 0 },
    { q: 'APA அல்லது MLA என்பது எதைக் குறிக்கிறது?', opts: ['ஆய்வுக் கட்டுரைகளில் மேற்கோள் (Reference/Citation) எழுதும் பன்னாட்டு வடிவமைப்பு முறைகள்', 'கணினி மொழிகள்', 'இணைய உலாவிகள்', 'பட வடிவங்கள்'], ans: 0 },
    { q: 'கல்லூரி மாணவர்கள் தங்கள் பாட PDF-களை NotebookLM-இல் சேமிப்பதன் நீண்டகாலப் பயன் என்ன?', opts: ['அனைத்துப் பாடக்குறிப்புகளையும் ஒரே இடத்தில் தொகுத்துத் தேர்வுக்குத் தயாராகலாம்', 'கோப்புகள் அழிந்துவிடும்', 'இணையம் நின்றுவிடும்', 'பயன் இல்லை'], ans: 0 },
    { q: 'ஆய்வுக் கட்டுரையில் AI பயன்படுத்தியதை வெளிப்படையாகக் குறிப்பிடுவது எதன் அடையாளம்?', opts: ['கல்வி நேர்மை (Academic Integrity)', 'தவறு', 'சோம்பேறித்தனம்', 'விதிமீறல்'], ans: 0 },
    { q: 'NotebookLM-இல் "FAQ" (Frequently Asked Questions) உருவாக்குவதன் பயன் என்ன?', opts: ['பாடத்திலிருந்து கேட்கப்படக்கூடிய முக்கிய வினா-விடைகளை உடனடியாகப் பெறலாம்', 'கேள்விகளை அழிக்கலாம்', 'பக்கத்தை மூடலாம்', 'நிறம் மாற்றலாம்'], ans: 0 },
    { q: 'பல பக்கங்கள் கொண்ட அரசாணை அல்லது அறிக்கையைப் படிக்க NotebookLM எவ்வாறு உதவுகிறது?', opts: ['முக்கியச் சரத்துகளையும் முடிவுகளையும் புள்ளிகளாகச் சுருக்கித் தரும்', 'அறிக்கையை கிழிக்கும்', 'எண்களை மாற்றும்', 'படம் வரையும்'], ans: 0 },
    { q: 'வாரம் 5 e-Portfolio பதிவில் கட்டாயம் இடம்பெற வேண்டியது எது?', opts: ['NotebookLM-இல் உருவாக்கிய 3 பிரிவுச் சுருக்கம் மற்றும் 10 கலைச்சொற்கள் பட்டியல்', 'வெற்றுப் பக்கம்', 'விளையாட்டு மதிப்பெண்', 'திரைப்படப் பெயர்'], ans: 0 }
  ],
  6: [
    { q: 'கருத்தரங்க விளக்கக்காட்சி (PPT / Google Slides) உருவாக்கும்போது ஒரு ஸ்லைடில் எவ்வளவு தகவல் இருக்க வேண்டும்?', opts: ['சுருக்கமான 4–5 புள்ளிகள் (Bullet Points) மற்றும் தெளிவான தலைப்பு', 'முழுப் பக்கக் கட்டுரை', 'மிகச் சிறிய எழுத்துகள்', 'தலைப்பு இல்லாத பத்திகள்'], ans: 0 },
    { q: 'Google Sheets-இல் உள்ள எண்களின் கூட்டுத்தொகையைக் காணப் பயன்படும் சூத்திரம் (Formula) எது?', opts: ['=SUM(A1:A10)', '=ADD(A1:A10)', '=TOTAL(A1:A10)', '=PLUS(A1:A10)'], ans: 0 },
    { q: 'மதிப்பெண்களின் சராசரியைக் கணக்கிட Google Sheets-இல் பயன்படும் சூத்திரம் எது?', opts: ['=AVERAGE(B2:B10)', '=MEAN(B2:B10)', '=MID(B2:B10)', '=DIVIDE(B2:B10)'], ans: 0 },
    { q: 'தேர்ச்சி (Pass) அல்லது தோல்வி (Fail) என்பதைத் தானாகக் கணக்கிட உதவும் தருக்கச் சூத்திரம் எது?', opts: ['=IF(C2>=50, "Pass", "Fail")', '=SUM(C2)', '=COUNT(C2)', '=MAX(C2)'], ans: 0 },
    { q: 'Google Docs-இல் "Voice Typing" வசதியின் பயன் என்ன?', opts: ['தமிழில் அல்லது ஆங்கிலத்தில் பேசுவதை நேரடியாக எழுத்தாக மாற்றுதல்', 'படம் வரைதல்', 'அட்டவணை அழித்தல்', 'கோப்பைப் பூட்டுதல்'], ans: 0 },
    { q: 'விளக்கக்காட்சியில் (Presentation) "Speaker Notes" எதற்காகப் பயன்படுகிறது?', opts: ['பேசுபவர் நினைவில் கொள்ள வேண்டிய விளக்கக் குறிப்புகளை எழுதி வைக்க', 'ஸ்லைடை மறைக்க', 'படத்தை நீக்க', 'எழுத்தை அழிக்க'], ans: 0 },
    { q: 'AI உருவாக்கித் தரும் Google Sheets சூத்திரத்தை என்ன செய்ய வேண்டும்?', opts: ['உண்மையான தரவுகளில் இட்டு விடை சரியாக வருகிறதா எனச் சரிபார்க்க வேண்டும்', 'சோதிக்காமல் சமர்ப்பிக்க வேண்டும்', 'மாற்றி எழுத வேண்டும்', 'அழித்துவிட வேண்டும்'], ans: 0 },
    { q: 'தரவுகளைக் காட்சிப்படுத்த (Data Visualization) Google Sheets-இல் எதைப் பயன்படுத்தலாம்?', opts: ['Charts (பட்டை வரைபடம் / வட்ட வரைபடம்)', 'Audio', 'Video', 'Timer'], ans: 0 },
    { q: '6 ஸ்லைடுகள் கொண்ட கருத்தரங்கில் முதல் ஸ்லைடில் என்ன இடம்பெற வேண்டும்?', opts: ['தலைப்பு, மாணவர் பெயர், துறை, கல்லூரிப் பெயர்', 'நன்றி உரை மட்டும்', 'அட்டவணை மட்டும்', 'மூல ஆதாரம் மட்டும்'], ans: 0 },
    { q: 'Google Workspace (Docs, Sheets, Slides) கருவிகளின் முக்கிய நன்மை எது?', opts: ['மேகக்கணினியில் (Cloud) தானாகச் சேமிக்கப்பட்டு எங்கிருந்தும் பகிர முடியும்', 'இணையம் இல்லாமல் மட்டுமே இயங்கும்', 'ஒரு கணினியில் மட்டுமே திறக்கும்', 'சேமிக்க முடியாது'], ans: 0 },
    { q: 'Google Sheets-இல் அதிகபட்ச மதிப்பெண்ணைக் கண்டறியப் பயன்படும் சூத்திரம் எது?', opts: ['=MAX(B2:B20)', '=TOP(B2:B20)', '=HIGH(B2:B20)', '=BIG(B2:B20)'], ans: 0 },
    { q: 'Google Sheets-இல் குறைந்தபட்ச மதிப்பெண்ணைக் கண்டறியப் பயன்படும் சூத்திரம் எது?', opts: ['=MIN(B2:B20)', '=LOW(B2:B20)', '=SMALL(B2:B20)', '=LESS(B2:B20)'], ans: 0 },
    { q: 'எத்தனை மாணவர்கள் தேர்வு எழுதியுள்ளனர் என எண்ணிப் பார்க்க உதவும் சூத்திரம் எது?', opts: ['=COUNT(B2:B20)', '=SUM(B2:B20)', '=ADD(B2:B20)', '=TEXT(B2:B20)'], ans: 0 },
    { q: 'நல்ல விளக்கக்காட்சியில் (Presentation) எழுத்துரு அளவு (Font Size) எவ்வாறு இருக்க வேண்டும்?', opts: ['கடைசி வரிசையில் அமர்ந்திருப்பவருக்கும் தெளிவாகத் தெரியும் அளவு பெரிதாக (24pt+)', 'மிகச் சிறியதாக (8pt)', 'படிக்க முடியாத அளவு', 'ஒரே ஒரு புள்ளியாக'], ans: 0 },
    { q: 'கருத்தரங்க ஸ்லைடுகளில் முழுப் பத்திகளைத் தவிர்த்து Bullet Points பயன்படுத்துவது ஏன்?', opts: ['பார்வையாளர்கள் முக்கியக் கருத்துகளை விரைவாகப் புரிந்துகொள்ள', 'எழுத்துக்கள் தெரியாமல் இருக்க', 'பக்கத்தை நிரப்ப', 'நிறத்தை மாற்ற'], ans: 0 },
    { q: 'Google Docs-இல் "Version History" வசதியின் பயன் என்ன?', opts: ['ஆவணத்தில் முன்பு செய்த மாற்றங்களைப் பார்க்கவும் பழைய நிலைக்கு மீட்கவும் உதவும்', 'ஆவணத்தை அழிக்க', 'கணினியை நிறுத்த', 'பாடல் பாட'], ans: 0 },
    { q: 'திட்ட அறிக்கையில் (Project Report) தானியங்கிப் பொருளடக்கம் (Table of Contents) உருவாக்க எதைப் பயன்படுத்த வேண்டும்?', opts: ['Heading 1, Heading 2 போன்ற முறையான தலைப்பு வடிவங்கள்', 'வெற்று இடைவெளி', 'எண்கள் மட்டும்', 'படங்கள் மட்டும்'], ans: 0 },
    { q: 'Google Sheets-இல் "Conditional Formatting" எதற்குப் பயன்படுகிறது?', opts: ['மதிப்பெண் 50-க்குக் குறைவாக இருந்தால் சிவப்பு நிறத்திலும் அதிகமாக இருந்தால் பச்சை நிறத்திலும் தானாகக் காட்ட', 'கோப்பைப் பூட்ட', 'எழுத்தை அழிக்க', 'ஒலியை இயக்க'], ans: 0 },
    { q: 'விளக்கக்காட்சியின் இறுதி ஸ்லைடில் (Conclusion / Thank You Slide) என்ன இடம்பெறுவது சிறந்தது?', opts: ['முக்கிய முடிவுரை, மேற்கோள் ஆதாரங்கள் மற்றும் நன்றி', 'வெற்றுத் திரை', 'கணினி அமைப்புகள்', 'பழைய செய்திகள்'], ans: 0 },
    { q: 'Google Docs கோப்பை PDF வடிவில் பதிவிறக்கம் செய்ய எந்த மெனுவைப் பயன்படுத்த வேண்டும்?', opts: ['File → Download → PDF Document (.pdf)', 'Edit → Undo', 'View → Zoom', 'Help → About'], ans: 0 },
    { q: 'AI உதவியுடன் PPT உள்ளடக்கம் தயாரிக்கும்போது Speaker Notes-ஐத் தமிழ் கலந்த ஆங்கிலத்தில் கேட்பது ஏன்?', opts: ['வகுப்பறையில் தயக்கமின்றித் தெளிவாகவும் தன்னம்பிக்கையுடனும் விளக்க', 'ஸ்லைடில் தமிழ் மட்டும் எழுத', 'பேசாமல் இருக்க', 'நேரத்தைக் கடத்த'], ans: 0 },
    { q: 'Google Sheets-இல் தரவுகளை ஏறுவரிசையில் (A to Z / சிறியது முதல் பெரியது) அடுக்கப் பயன்படும் வசதி எது?', opts: ['Sort (வரிசைப்படுத்துதல்)', 'Delete', 'Merge', 'Hide'], ans: 0 },
    { q: 'பல மாணவர்கள் ஒரே நேரத்தில் இணைந்து ஒரு Google Slides அல்லது Docs கோப்பில் பணியாற்ற முடியுமா?', opts: ['ஆம், Share இணைப்பு மூலம் நிகழ்நேரத்தில் (Real-time Collaboration) பணியாற்றலாம்', 'இல்லை, ஒருவர் மட்டுமே முடியும்', 'இணையம் இல்லாமல் முடியும்', 'அச்சிட்டால் மட்டுமே முடியும்'], ans: 0 },
    { q: 'விளக்கக்காட்சியில் வண்ணத் தேர்வு (Color Contrast) எவ்வாறு இருக்க வேண்டும்?', opts: ['வெளிர் பின்னணியில் அடர் நிற எழுத்துக்கள் (படிக்க எளிதாக)', 'மஞ்சள் பின்னணியில் வெள்ளை எழுத்து', 'கருப்பு பின்னணியில் கருப்பு எழுத்து', 'படிக்க முடியாத வண்ணங்கள்'], ans: 0 },
    { q: 'Google Sheets-இல் உள்ள பிழைச் செய்தி `#DIV/0!` எதைக் குறிக்கிறது?', opts: ['ஒரு எண்ணைப் பூஜ்ஜியத்தால் வகுக்க முயற்சிப்பதை', 'எழுத்துப் பிழையை', 'இணையத் துண்டிப்பை', 'கோப்பு சேமிப்பை'], ans: 0 },
    { q: 'திட்ட அறிக்கையில் அட்டவணைகள் மற்றும் வரைபடங்களுக்கு எண் மற்றும் தலைப்பு (Caption) இடுவது ஏன்?', opts: ['ஆவணம் தொழில்முறைத் தரத்துடனும் எளிதில் மேற்கோள் காட்டக்கூடியதாகவும் இருக்க', 'பக்கத்தை நிரப்ப', 'நிறம் மாற்ற', 'அழிக்க'], ans: 0 },
    { q: 'Google Slides-இல் கருத்துகளை எளிமைப்படுத்த எவற்றைச் சேர்க்கலாம்?', opts: ['பொருத்தமான படங்கள், வரைபடங்கள் மற்றும் சின்னங்கள் (Icons)', 'நீளமான கட்டுரைகள்', 'சிறிய எண்கள்', 'காலியான பெட்டிகள்'], ans: 0 },
    { q: 'AI-யிடம் Google Sheets சூத்திரம் கேட்கும்போது எவற்றைத் தெளிவாகக் குறிப்பிட வேண்டும்?', opts: ['தரவுகள் உள்ள சரியான நெடுவரிசை மற்றும் வரிசை எண்கள் (எ.கா: B2 முதல் F2 வரை)', 'கணினியின் நிறம்', 'பள்ளியின் பெயர்', 'வானிலை'], ans: 0 },
    { q: 'அலுவலக மென்பொருள் திறன்கள் கல்லூரி மாணவர்களுக்கு எங்கு பயன்படுகின்றன?', opts: ['கருத்தரங்குகள், திட்ட அறிக்கைகள் மற்றும் அலுவலக வேலைவாய்ப்புகளில்', 'விளையாட்டு மைதானத்தில் மட்டும்', 'சமையலறையில் மட்டும்', 'எங்கும் பயன்படாது'], ans: 0 },
    { q: 'வாரம் 6 e-Portfolio பதிவில் சமர்ப்பிக்க வேண்டிய இரு முக்கிய ஆதாரங்கள் எவை?', opts: ['6-Slide விளக்கக்காட்சி மற்றும் Google Sheets சூத்திரம் இயங்கிய ஆதாரம்', 'கவிதை மற்றும் பாடல்', 'புகைப்படம் மட்டும்', 'வெற்றுக் கோப்பு'], ans: 0 }
  ],
  7: [
    { q: 'முறையான மின்னஞ்சலில் (Formal Email) மிக முக்கியமான முதல் பகுதி எது?', opts: ['தெளிவான பொருள் வரி (Subject Line)', 'நகைச்சுவை', 'படங்கள்', 'எமோஜிகள் மட்டும்'], ans: 0 },
    { q: 'உள்ளிருப்புப் பயிற்சி (Internship) விண்ணப்ப மின்னஞ்சலில் எவற்றை இணைக்க வேண்டும்?', opts: ['சுயவிவரக் குறிப்பு (Resume) மற்றும் நோக்கக் கடிதம்', 'விளையாட்டுப் படங்கள்', 'பாடல் கோப்புகள்', 'எதுவும் தேவையில்லை'], ans: 0 },
    { q: 'வலைப்பக்கங்களை (Webpages) உருவாக்கப் பயன்படும் அடிப்படைக் குறியீட்டு மொழி எது?', opts: ['HTML (HyperText Markup Language)', 'MP4', 'JPEG', 'PDF'], ans: 0 },
    { q: 'HTML-இல் மிகப்பெரிய தலைப்பைக் காட்டப் பயன்படும் ஒட்டு (Tag) எது?', opts: ['<h1>', '<p>', '<br>', '<hr>'], ans: 0 },
    { q: 'HTML-இல் ஒரு பத்தியை (Paragraph) உருவாக்கப் பயன்படும் ஒட்டு எது?', opts: ['<p>', '<img>', '<table>', '<link>'], ans: 0 },
    { q: 'AI உதவியுடன் உருவாக்கிய HTML குறியீட்டை எவ்வாறு இயக்கப் பார்க்கலாம்?', opts: ['index.html எனச் சேமித்து இணைய உலாவியில் (Browser) திறந்து பார்க்கலாம்', 'MS Paint-இல் திறக்கலாம்', 'ஒலி கோப்பாக மாற்றலாம்', 'அச்சிட மட்டுமே முடியும்'], ans: 0 },
    { q: 'சிறு வணிகத்திற்கான விளம்பர வாசகங்கள் (Marketing Copy) உருவாக்கும்போது AI-க்கு எதைக் குறிப்பிட வேண்டும்?', opts: ['இலக்கு வாடிக்கையாளர்கள் (Target Audience) மற்றும் பொருளின் தனிச்சிறப்பு', 'கணினியின் விலை', 'கடவுச்சொல்', 'தேவையற்ற எண்கள்'], ans: 0 },
    { q: 'முறையான மின்னஞ்சலின் இறுதியில் எவ்வாறு முடிப்பது சிறந்தது?', opts: ['Sincerely / Yours faithfully மற்றும் பெயர், தொடர்பு எண்', 'Bye bro', 'See you', 'கையொப்பம் இல்லாமல்'], ans: 0 },
    { q: 'HTML கோப்பில் வலைப்பக்கத்தின் வடிவமைப்பு மற்றும் வண்ணங்களை மாற்றப் பயன்படுவது எது?', opts: ['CSS (Cascading Style Sheets)', 'SQL', 'ZIP', 'TXT'], ans: 0 },
    { q: 'வணிகத் தொடர்பாடலில் AI-ஐப் பயன்படுத்தும்போது தவிர்க்க வேண்டியது எது?', opts: ['வாடிக்கையாளரின் தனிப்பட்ட தரவுகளைப் பொது AI-இல் இடுவது', 'இலக்கணப் பிழைகளைச் சரிபார்ப்பது', 'பொருள் வரியைச் சுருக்குவது', 'மரியாதையான சொற்களைத் தேர்ந்தெடுப்பது'], ans: 0 },
    { q: 'மின்னஞ்சலில் "CC" என்பதன் விரிவாக்கம் என்ன?', opts: ['Carbon Copy (நகல் பெறுநர்)', 'Computer Code', 'Color Chart', 'Cancel Copy'], ans: 0 },
    { q: 'மின்னஞ்சலில் "BCC" எதற்காகப் பயன்படுகிறது?', opts: ['பிற பெறுநர்களுக்குத் தெரியாமல் ரகசிய நகல் (Blind Carbon Copy) அனுப்ப', 'கோப்பை அழிக்க', 'எழுத்தை அழிக்க', 'படம் அனுப்ப'], ans: 0 },
    { q: 'நிறுவனத்தின் HR மேலாளருக்கு எழுதும் மின்னஞ்சலில் பொருத்தமான விளிப்பு (Salutation) எது?', opts: ['Dear Sir / Madam அல்லது Dear Hiring Manager,', 'Hi dude,', 'Hello friend,', 'விளிப்பு இல்லாமல்'], ans: 0 },
    { q: 'HTML-இல் வரிசைப்படுத்தப்பட்ட பட்டியல் (Numbered List) உருவாக்கப் பயன்படும் ஒட்டு எது?', opts: ['<ol>', '<ul>', '<li>', '<p>'], ans: 0 },
    { q: 'HTML-இல் புள்ளிப் பட்டியல் (Bulleted List) உருவாக்கப் பயன்படும் ஒட்டு எது?', opts: ['<ul>', '<ol>', '<h1>', '<div>'], ans: 0 },
    { q: 'HTML-இல் இணைய இணைப்பு (Hyperlink) உருவாக்கப் பயன்படும் ஒட்டு எது?', opts: ['<a href="...">', '<img src="...">', '<p>', '<br>'], ans: 0 },
    { q: 'Python நிரலாக்க மொழியில் திரையில் ஒரு செய்தியை வெளியிடப் பயன்படும் கட்டளை எது?', opts: ['print("Hello")', 'echo("Hello")', 'write("Hello")', 'show("Hello")'], ans: 0 },
    { q: 'AI உருவாக்கித் தரும் கணினி நிரலை (Code) அப்படியே நம்பாமல் ஏன் இயக்கிப் பார்க்க வேண்டும்?', opts: ['தர்க்கப் பிழைகள் (Logic Errors) அல்லது தொடரியல் பிழைகள் (Syntax Errors) உள்ளதா எனச் சரிபார்க்க', 'நிறத்தை மாற்ற', 'திரையை அணைக்க', 'நேரத்தைக் கடத்த'], ans: 0 },
    { q: 'சிறு தொழில் திட்டத்தில் (Business Plan) "USP" என்றால் என்ன?', opts: ['Unique Selling Proposition (பொருளின் தனித்துவமான விற்பனைச் சிறப்பு)', 'User System Password', 'Universal Serial Port', 'Unit Sale Price'], ans: 0 },
    { q: 'முறையான மின்னஞ்சலில் Attachment (இணைப்புக் கோப்பு) அனுப்பும்போது செய்ய வேண்டிய முக்கியச் செயல் எது?', opts: ['மின்னஞ்சல் உடற்பகுதியில் இணைப்பு குறித்துக் குறிப்பிட்டு, கோப்பு இணைக்கப்பட்டுள்ளதா எனச் சரிபார்த்தல்', 'இணைக்காமலேயே அனுப்புதல்', 'பெயர் இல்லாத கோப்பை அனுப்புதல்', 'மிகப்பெரிய வைரஸ் கோப்பை அனுப்புதல்'], ans: 0 },
    { q: 'HTML ஆவணத்தின் அடிப்படைக் கட்டமைப்பு எந்த ஒட்டுக்குள் (Tag) அமையும்?', opts: ['<html> ... </html>', '<css> ... </css>', '<pdf> ... </pdf>', '<doc> ... </doc>'], ans: 0 },
    { q: 'இணைய உலாவியின் தலைப்புப் பட்டையில் (Browser Tab) தெரியும் தலைப்பை அமைக்கப் பயன்படும் HTML ஒட்டு எது?', opts: ['<title>', '<body>', '<footer>', '<table>'], ans: 0 },
    { q: 'சிறு வணிகத்திற்கான SWOT பகுப்பாய்வில் "O" எதைக் குறிக்கிறது?', opts: ['Opportunities (வாய்ப்புகள்)', 'Orders', 'Outputs', 'Objects'], ans: 0 },
    { q: 'தொழில்முறை மின்னஞ்சலின் நீளம் எவ்வாறு இருக்க வேண்டும்?', opts: ['சுருக்கமாகவும், தெளிவாகவும், நேரடியாகக் கருத்தைச் சொல்வதாகவும்', '5 பக்கக் கட்டுரை போல', 'ஒரு எழுத்து மட்டும்', 'புரியாத புதிர் போல'], ans: 0 },
    { q: 'JavaScript என்பது வலைப்பக்கத்தில் எதற்காகப் பயன்படுகிறது?', opts: ['வலைப்பக்கத்தை ஊடாடும் (Interactive) தன்மை கொண்டதாக மாற்ற', 'காகிதத்தை அச்சிட', 'கணினியை நிறுத்த', 'வண்ணம் அடிக்க மட்டும்'], ans: 0 },
    { q: 'நிரலாக்கப் பிழையை (Bug) சரிசெய்ய AI-க்கு என்ன தகவலைக் கொடுக்க வேண்டும்?', opts: ['நிரல் குறியீட்டையும் தோன்றிய பிழைச் செய்தியையும் (Error Message)', 'கணினியின் விலையை', 'வகுப்பறை எண்ணை', 'பெயரை மட்டும்'], ans: 0 },
    { q: 'வாடிக்கையாளர் சேவைக்கான தானியங்கிப் பதில்களை (Customer Support Templates) AI மூலம் உருவாக்க முடியுமா?', opts: ['ஆம், மரியாதையான மற்றும் தெளிவான பதில் மாதிரிகளை உருவாக்க முடியும்', 'இல்லை, முடியாது', 'படங்கள் மட்டுமே முடியும்', 'எண்கள் மட்டுமே முடியும்'], ans: 0 },
    { q: 'HTML-இல் அட்டவணை (Table) உருவாக்கப் பயன்படும் முதன்மை ஒட்டு எது?', opts: ['<table>', '<form>', '<input>', '<select>'], ans: 0 },
    { q: 'தனிப்பட்ட சுயவிவர இணையப்பக்கத்தில் (Portfolio Webpage) இடம்பெற வேண்டிய முக்கிய விவரங்கள் எவை?', opts: ['பெயர், கல்வித் தகுதி, திறன்கள், செயல்திட்டங்கள் மற்றும் தொடர்பு விவரம்', 'வங்கி கடவுச்சொல்', 'வீட்டுப் பூட்டு எண்', 'தேவையற்ற வதந்திகள்'], ans: 0 },
    { q: 'வாரம் 7 e-Portfolio பதிவில் சமர்ப்பிக்க வேண்டியவை எவை?', opts: ['முறையான ஆங்கில மின்னஞ்சல் வரைவு மற்றும் உலாவியில் இயக்கிய HTML கோப்பு', 'வெற்றுக் காகிதம்', 'பாடல் பதிவு', 'விளையாட்டு அட்டவணை'], ans: 0 }
  ],
  8: [
    { q: 'வேலைவாய்ப்பில் ATS என்பதன் விரிவாக்கம் என்ன?', opts: ['Applicant Tracking System', 'Automatic Text Scanner', 'Advanced Table Sheet', 'Audio Transfer Service'], ans: 0 },
    { q: 'ATS மென்பொருளுக்கு ஏற்ற சுயவிவரக் குறிப்பு (Resume) எவ்வாறு இருக்க வேண்டும்?', opts: ['எளிய கட்டமைப்பு, சரியான திறன் சொற்கள் (Keywords), 1–2 பக்கங்கள்', 'அதிக வண்ணப் படங்கள் மற்றும் சிக்கலான பெட்டிகள்', '10 பக்கங்கள்', 'தலைப்புகள் இல்லாமல்'], ans: 0 },
    { q: 'Resume-இல் சாதனைகளை எழுதும்போது எத்தகைய வினைச்சொற்களைப் (Action Verbs) பயன்படுத்த வேண்டும்?', opts: ['Developed, Coordinated, Analyzed, Designed', 'Did, Was, Went', 'Tried, Maybe', 'None'], ans: 0 },
    { q: '"Mock Interview" (மாதிரி நேர்காணல்) பயிற்சிக்கு AI-ஐ எவ்வாறு பயன்படுத்தலாம்?', opts: ['HR நேர்காணலராகச் செயல்பட்டு கேள்விகள் கேட்டுப் பின்னூட்டம் தருமாறு கட்டளையிடலாம்', 'பதில் சொல்லாமல் அமைதியாக இருக்கச் சொல்லலாம்', 'பாடல் பாடச் சொல்லலாம்', 'படம் வரையச் சொல்லலாம்'], ans: 0 },
    { q: '"Tell me about yourself" என்ற நேர்காணல் கேள்விக்கு எவ்வளவு நேரத்தில் விடையளிப்பது சிறந்தது?', opts: ['60 முதல் 90 வினாடிகள் (தெளிவான அறிமுகம், கல்வி, திறன், இலக்கு)', '15 நிமிடங்கள்', '5 வினாடிகள்', 'பதில் சொல்லாமல் இருத்தல்'], ans: 0 },
    { q: 'LinkedIn சுயவிவரத்தில் (Profile) மிக முக்கியமான பகுதிகள் எவை?', opts: ['Headline, About Summary, Skills, Projects & Certifications', 'பிறந்த நேரம் மட்டும்', 'வீட்டு முகவரி மட்டும்', 'விளையாட்டு மதிப்பெண்கள் மட்டும்'], ans: 0 },
    { q: 'Resume-இல் இல்லாத பொய்யான திறன்களை AI மூலம் சேர்ப்பது ஏன் தவறு?', opts: ['நேர்காணலில் கேள்வி கேட்கும்போது உண்மை தெரிந்து வாய்ப்பு பறிபோகும்', 'கோப்பு பெரிதாகிவிடும்', 'எழுத்து மாறிவிடும்', 'தவறில்லை'], ans: 0 },
    { q: 'வேலை விண்ணப்பத்திற்கான "Cover Letter" எதை விளக்குகிறது?', opts: ['அந்தப் பணிக்கு நாம் ஏன் பொருத்தமானவர் என்பதைச் சுருக்கமாக விளக்கும் கடிதம்', 'விடுப்புக் கடிதம்', 'மதிப்பெண் சான்றிதழ்', 'கட்டண ரசீது'], ans: 0 },
    { q: 'நேர்காணல் திறனை மேம்படுத்த AI தரும் பின்னூட்டத்தில் (Feedback) எதைக் கவனிக்க வேண்டும்?', opts: ['விடையின் தெளிவு, தன்னம்பிக்கை மற்றும் மேம்படுத்த வேண்டிய சொற்கள்', 'திரையின் நிறம்', 'எழுத்துரு அளவு', 'கணினி வேகம்'], ans: 0 },
    { q: '10 வாரச் சான்றிதழ் பாடநெறியின் இறுதியில் மாணவர் உருவாக்கும் முழுமையான தொகுப்பு எது?', opts: ['10 வாரச் செயல்பாடுகள் அடங்கிய e-Portfolio (Blogger / Google Sites)', 'காலியான கோப்புறை', 'ஒரு வினாத்தாள் மட்டும்', 'கையொப்பம் மட்டும்'], ans: 0 },
    { q: 'புதிய பட்டதாரிகளுக்கு (Freshers) எத்தனை பக்க Resume மிகவும் பொருத்தமானது?', opts: ['1 பக்கம் (தெளிவான மற்றும் சுருக்கமான அமைப்பு)', '8 பக்கங்கள்', '15 பக்கங்கள்', 'அரைப் பக்கம் மட்டும்'], ans: 0 },
    { q: 'ATS மென்பொருள் Resume-ஐ எவ்வாறு வடிகட்டுகிறது?', opts: ['வேலை விளம்பரத்தில் (Job Description) உள்ள முக்கியத் திறன் சொற்களை (Keywords) ஒப்பிட்டுப் பார்த்து', 'புகைப்படத்தின் அழகைப் பார்த்து', 'காகிதத்தின் எடையைப் பார்த்து', 'எழுத்தின் நிறத்தைப் பார்த்து'], ans: 0 },
    { q: 'Resume-இல் "Career Objective" அல்லது "Professional Summary" எங்கு இடம்பெற வேண்டும்?', opts: ['பெயர் மற்றும் தொடர்பு விவரங்களுக்குக் கீழே மேல் பகுதியில்', 'இறுதிப் பக்கத்தின் அடியில்', 'இடம்பெறத் தேவையில்லை', 'நடுவில் மட்டும்'], ans: 0 },
    { q: 'நேர்காணலில் "STAR Method" என்பது எதைக் குறிக்கிறது?', opts: ['Situation, Task, Action, Result', 'Start, Time, Aim, Run', 'Study, Test, Apply, Read', 'Simple, True, Active, Real'], ans: 0 },
    { q: 'கணினித் திறன்களை (Technical Skills) Resume-இல் எவ்வாறு எழுதுவது சிறந்தது?', opts: ['MS Office, Google Workspace, AI Prompting, HTML, Python எனத் தெளிவாகப் பிரித்து எழுதுதல்', 'எல்லாம் தெரியும் என எழுதுதல்', 'எதுவும் எழுதாமல் விடுதல்', 'கதை போல எழுதுதல்'], ans: 0 },
    { q: 'Resume கோப்பை நிறுவனத்திற்கு அனுப்பும்போது எந்த வடிவத்தில் (File Format) சேமித்து அனுப்புவது சிறந்தது?', opts: ['PDF வடிவத்தில் (எ.கா: Thamizharasan_Resume.pdf)', 'Notepad (.txt)', 'Paint (.bmp)', 'Audio (.mp3)'], ans: 0 },
    { q: 'நேர்காணலில் "What are your strengths?" என்று கேட்டால் எவ்வாறு பதிலளிக்க வேண்டும்?', opts: ['நம் பலத்தைச் சொல்லி அதற்கு ஒரு நடைமுறை எடுத்துக்காட்டையும் கூற வேண்டும்', 'எனக்கு எந்தப் பலமும் இல்லை எனக் கூற வேண்டும்', 'தெரியாது எனக் கூற வேண்டும்', 'மௌனமாக இருக்க வேண்டும்'], ans: 0 },
    { q: 'LinkedIn வலைத்தளத்தின் முதன்மைப் பயன்பாடு என்ன?', opts: ['தொழில்முறை வலையமைப்பு (Professional Networking) மற்றும் வேலைவாய்ப்பு தேடுதல்', 'திரைப்படம் பார்த்தல்', 'விளையாட்டு ஆடுதல்', 'உணவு ஆர்டர் செய்தல்'], ans: 0 },
    { q: 'நம் e-Portfolio வலைப்பூ இணைப்பை Resume-இல் சேர்ப்பதால் என்ன நன்மை?', opts: ['நேர்காணலர்கள் நம் நடைமுறைத் திறன்களையும் செயல்திட்டங்களையும் நேரடியாகப் பார்க்க முடியும்', 'பக்கம் வீணாகும்', 'மதிப்பெண் குறையும்', 'பயன் இல்லை'], ans: 0 },
    { q: 'Soft Skills (மென்திறன்கள்) என்பதற்குச் சிறந்த எடுத்துக்காட்டுகள் எவை?', opts: ['தொடர்பாடல் திறன், குழுப்பணி, நேர மேலாண்மை, சிக்கல் தீர்த்தல்', 'கணினி விசைப்பலகை', 'அச்சு இயந்திரம்', 'இணைய கேபிள்'], ans: 0 },
    { q: 'Hard Skills (தொழில்நுட்பத் திறன்கள்) என்பதற்கு எடுத்துக்காட்டு எது?', opts: ['தரவுப் பகுப்பாய்வு (Excel/Sheets), நிரலாக்கம், கணக்கியல், மொழிபெயர்ப்பு', 'புன்னகைத்தல்', 'நடத்தல்', 'தூங்குதல்'], ans: 0 },
    { q: 'வேலை விளம்பரத்திற்கு (Job Description) ஏற்ப Resume-ஐ மாற்றியமைப்பது (Tailoring) ஏன் அவசியம்?', opts: ['அந்தப் பணிக்குத் தேவையான குறிப்பிட்ட திறன்களை முன்னிலைப்படுத்த', 'எழுத்துருவை மாற்ற', 'பக்கத்தைக் கூட்ட', 'நிறத்தை மாற்ற'], ans: 0 },
    { q: 'மாதிரி நேர்காணலில் (Mock Interview) AI-யிடம் எந்தப் பணிக்கு ஏற்பக் கேள்வி கேட்கச் சொல்லலாம்?', opts: ['நாம் விண்ணப்பிக்கும் குறிப்பிட்ட பதவிக்கு (எ.கா: Junior Data Analyst / Executive)', 'தொடர்பில்லாத பதவிக்கு', 'விளையாட்டுப் போட்டிக்கு', 'சமையல் போட்டிக்கு'], ans: 0 },
    { q: 'Resume-இல் மின்னஞ்சல் முகவரி எவ்வாறு இருக்க வேண்டும்?', opts: ['பெயர் கொண்ட தொழில்முறை மின்னஞ்சல் முகவரி (எ.கா: k.thamizharasan@gmail.com)', 'வேடிக்கையான புனைப்பெயர் கொண்ட முகவரி', 'நண்பரின் மின்னஞ்சல்', 'மின்னஞ்சல் இல்லாமல்'], ans: 0 },
    { q: 'நேர்காணலின் முடிவில் "Do you have any questions for us?" என்று கேட்டால் என்ன செய்யலாம்?', opts: ['நிறுவனத்தின் பணிச்சூழல் அல்லது கற்றல் வாய்ப்புகள் குறித்து 1–2 நேர்மறையான கேள்விகள் கேட்கலாம்', 'எனக்குச் சம்பளம் எப்போது தருவீர்கள் எனக் கத்தலாம்', 'ஒன்றும் இல்லை என உடனே ஓடலாம்', 'கோபப்படலாம்'], ans: 0 },
    { q: 'ATS Resume-இல் அட்டவணைகள் (Complex Tables) மற்றும் அதிக வரைகலைகளைத் தவிர்ப்பது ஏன்?', opts: ['சில ATS மென்பொருள்கள் சிக்கலான பெட்டிகளுக்குள் உள்ள எழுத்துக்களைப் படிக்கத் தவறிவிடும் என்பதால்', 'அச்சு மை தீர்ந்துவிடும் என்பதால்', 'கணினி உடைந்துவிடும் என்பதால்', 'நிறம் பிடிக்காது என்பதால்'], ans: 0 },
    { q: 'பயிலரங்குகள் மற்றும் சான்றிதழ் படிப்புகளை Resume-இல் எங்கு சேர்க்க வேண்டும்?', opts: ['Certifications & Workshops என்ற தனிப் பிரிவில்', 'முகவரிப் பகுதியில்', 'கையொப்பத்திற்குக் கீழே', 'சேர்க்கக் கூடாது'], ans: 0 },
    { q: 'AI உதவியுடன் Resume தயாரித்த பிறகு செய்ய வேண்டிய இறுதிச் சரிபார்ப்பு என்ன?', opts: ['பெயர், மதிப்பெண் விழுக்காடு, ஆண்டு மற்றும் தொடர்பு எண் அனைத்தும் 100% சரியாக உள்ளதா எனச் சரிபார்த்தல்', 'பார்க்காமல் அனுப்புதல்', 'பிறர் பெயரை விடுதல்', 'தேதியை அழித்தல்'], ans: 0 },
    { q: 'வேலைவாய்ப்புத் தயார்நிலையில் AI-இன் பங்கு என்ன?', opts: ['Resume செம்மைப்படுத்தவும் நேர்காணல் பயிற்சி பெறவும் உதவும் வழிகாட்டி', 'நேர்காணலுக்குப் பதிலாகச் செல்பவர்', 'சான்றிதழ் அச்சிடுபவர்', 'தேவையற்ற கருவி'], ans: 0 },
    { q: 'வாரம் 8 e-Portfolio பதிவில் சமர்ப்பிக்க வேண்டியவை எவை?', opts: ['1-பக்க ATS Resume, Mock Interview பின்னூட்டம் மற்றும் 8 வார e-Portfolio தொகுப்பு', 'வெற்றுப் பக்கம்', 'பழைய செய்தித்தாள்', 'கவிதை மட்டும்'], ans: 0 }
  ],
  9: [
    { q: 'ஒன்பதாம் வாரக் கருத்தரங்க மதிப்பீட்டிற்கு மொத்தம் எத்தனை மதிப்பெண்கள் ஒதுக்கப்பட்டுள்ளன?', opts: ['10 மதிப்பெண்கள்', '5 மதிப்பெண்கள்', '20 மதிப்பெண்கள்', '30 மதிப்பெண்கள்'], ans: 0 },
    { q: 'வாரம் 9 கருத்தரங்கம் எந்த மதிப்பீட்டுப் பிரிவின் கீழ் வருகிறது?', opts: ['அக மதிப்பீடு (Internal Assessment)', 'புற மதிப்பீடு (External Assessment)', 'வருகைப் பதிவு மட்டும்', 'விளையாட்டு மதிப்பெண்'], ans: 0 },
    { q: 'கருத்தரங்கில் மாணவர் எதைச் செயல்விளக்கமாக (Live Demo) வழங்க வேண்டும்?', opts: ['தன் e-Portfolio-வில் உள்ள சிறந்த ஒரு செயல்பாட்டையும் அதன் சரிபார்ப்பு முறையையும்', 'திரைப்படக் கதையை', 'விளையாட்டு விதிகளை', 'பாடல் வரிகளை'], ans: 0 },
    { q: 'கருத்தரங்க மதிப்பீட்டு அளவுகோல்களில் (Rubrics) இடம்பெறும் முக்கியக் கூறு எது?', opts: ['தலைப்புப் புரிதல், AI பயன்பாடு, மூல ஆதாரச் சரிபார்ப்பு மற்றும் விளக்கத் திறன்', 'ஆடையின் விலை மட்டும்', 'கணினியின் நிறம் மட்டும்', 'பேச்சின் வேகம் மட்டும்'], ans: 0 },
    { q: 'செயல்விளக்கத்தின்போது "திருத்தத்திற்கு முன் Prompt vs திருத்தத்திற்குப் பின் R-C-T-F Prompt" காட்டுவது ஏன்?', opts: ['Prompt வடிவமைப்பால் விடையின் தரம் மேம்பட்டதை நிரூபிக்க', 'பக்கத்தை நிரப்ப', 'நேரத்தை வீணாக்க', 'எழுத்தை மறைக்க'], ans: 0 },
    { q: 'கருத்தரங்க உரையைத் தயாரிக்க AI-யிடம் எத்தனை நிமிட உரைக்குறிப்பு கேட்பது பொருத்தமானது?', opts: ['3 நிமிடத் தெளிவான செயல்விளக்க உரை', '1 மணி நேர உரை', '10 வினாடி உரை', 'உரை தேவையில்லை'], ans: 0 },
    { q: 'வகுப்பறையில் கேள்வி-பதில் (Q&A) நேரத்தில் மாணவர் எவ்வாறு பதிலளிக்க வேண்டும்?', opts: ['தெளிவாகவும் தன்னம்பிக்கையுடனும் தான் செய்த சரிபார்ப்பு ஆதாரங்களுடன்', 'பதிலளிக்காமல் அமைதியாக இருக்க வேண்டும்', 'கோபப்பட வேண்டும்', 'தெரியாது என உடனே அமர வேண்டும்'], ans: 0 },
    { q: 'e-Portfolio பதிவில் உள்ள 6 கட்டாயக் கூறுகளில் ஒன்று எது?', opts: ['சரிபார்க்கப் பயன்படுத்திய பாடநூல் அல்லது நம்பகமான இணைய ஆதாரம்', 'மாணவரின் வீட்டு வரைபடம்', 'வங்கி கணக்கு எண்', 'விளையாட்டு மதிப்பெண்'], ans: 0 },
    { q: 'அக மதிப்பீட்டில் (மொத்தம் 40 மதிப்பெண்கள்) தேர்ச்சி பெறக் குறைந்தபட்சம் எத்தனை மதிப்பெண்கள் தேவை?', opts: ['16 மதிப்பெண்கள்', '10 மதிப்பெண்கள்', '25 மதிப்பெண்கள்', '5 மதிப்பெண்கள்'], ans: 0 },
    { q: 'வாராந்திர e-Portfolio (8 வாரங்கள்) அக மதிப்பீட்டில் எத்தனை மதிப்பெண்கள் கொண்டுள்ளது?', opts: ['20 மதிப்பெண்கள் (8 × 2.5)', '10 மதிப்பெண்கள்', '5 மதிப்பெண்கள்', '40 மதிப்பெண்கள்'], ans: 0 },
    { q: 'வாராந்திர MCQ வினாத்தொகுப்பு அக மதிப்பீட்டில் எத்தனை மதிப்பெண்கள் கொண்டுள்ளது?', opts: ['10 மதிப்பெண்கள் (8 × 1.25)', '20 மதிப்பெண்கள்', '5 மதிப்பெண்கள்', '30 மதிப்பெண்கள்'], ans: 0 },
    { q: 'கருத்தரங்கில் காட்சிப்படுத்தலுக்கு (Presentation) எதைப் பயன்படுத்துவது சிறந்தது?', opts: ['தெளிவான ஸ்லைடுகள் மற்றும் நேரடி வலைப்பூ (Blog) பக்கம்', 'சிறிய காகிதத் துண்டு', 'வெற்றுத் திரை', 'பழைய புத்தகம்'], ans: 0 },
    { q: 'AI வழங்கிய வெளியீட்டில் மாணவர் செய்த திருத்தங்களைக் கருத்தரங்கில் விளக்குவது எதைக் காட்டுகிறது?', opts: ['மாணவரின் விமர்சனச் சிந்தனை (Critical Thinking) மற்றும் பாடப் புரிதலை', 'AI-இன் தோல்வியை', 'நேர விரயத்தை', 'எழுத்துப் பிழையை'], ans: 0 },
    { q: 'கருத்தரங்கிற்கு முன் செய்ய வேண்டிய முக்கியத் தயாரிப்பு எது?', opts: ['8 வாரப் பதிவுகளும் வலைப்பூவில் முறையாகப் பதிவிடப்பட்டு இணைப்புகள் இயங்குகின்றனவா எனச் சரிபார்த்தல்', 'கணினியை அணைத்து வைத்தல்', 'குறிப்புகளை அழித்தல்', 'தயாரிப்பின்றி வருதல்'], ans: 0 },
    { q: 'நான்கு நிலை செயல்திறன் ரூப்ரிக்ஸில் "நிலை 4 – மிகச் சிறப்பு (Excellent)" எத்தனை விழுக்காடு மதிப்பெண் தரும்?', opts: ['100%', '75%', '50%', '0%'], ans: 0 },
    { q: 'செயல்திறன் ரூப்ரிக்ஸில் "நிலை 3 – சிறப்பு (Good)" எத்தனை விழுக்காடு மதிப்பெண் தரும்?', opts: ['75%', '100%', '50%', '25%'], ans: 0 },
    { q: 'செயல்திறன் ரூப்ரிக்ஸில் "நிலை 2 – திருப்திகரம் (Satisfactory)" எத்தனை விழுக்காடு மதிப்பெண் தரும்?', opts: ['50%', '100%', '75%', '10%'], ans: 0 },
    { q: 'கருத்தரங்கில் பேசும்போது பார்வையாளர்களுடன் எவ்வாறு தொடர்பு கொள்ள வேண்டும்?', opts: ['திரையை மட்டுமே பார்க்காமல் பார்வையாளர்களைப் பார்த்துத் தெளிவான குரலில் பேச வேண்டும்', 'மிக மெதுவாக முணுமுணுக்க வேண்டும்', 'முதுகைக் காட்டி நிற்க வேண்டும்', 'வேகமாகப் படித்து முடிக்க வேண்டும்'], ans: 0 },
    { q: 'சுயபரிசீலனைக் குறிப்பு (Self-Reflection) என்றால் என்ன?', opts: ['இப்பயிற்சியின் மூலம் கற்றுக்கொண்ட திறன் மற்றும் அடுத்தமுறை மேம்படுத்த வேண்டிய நுட்பம் பற்றிய சுயமதிப்பீடு', 'பிறரை விமர்சிப்பது', 'பாடத்தை நகலெடுப்பது', 'விளம்பரம் செய்வது'], ans: 0 },
    { q: 'கல்வி நேர்மை (Academic Integrity) விதியின்படி e-Portfolio-வில் எதைக் கட்டாயம் குறிப்பிட வேண்டும்?', opts: ['பயன்படுத்திய AI கருவியின் பெயரையும் சரிபார்த்த மூல ஆதாரத்தையும்', 'கணினி விலையை', 'இணைய வேகத்தை', 'கடவுச்சொல்லை'], ans: 0 },
    { q: 'வாரம் 1 முதல் 8 வரையிலான பணிகளில் எதைக் கருத்தரங்கிற்குத் தேர்ந்தெடுக்கலாம்?', opts: ['மாணவர் நன்கு புரிந்துகொண்டு சிறப்பாகச் செய்த எந்தவொரு வாரச் செயல்பாட்டையும்', 'செய்யாத பணியை', 'பிறர் பணியை', 'வெற்றுப் பக்கத்தை'], ans: 0 },
    { q: 'கருத்தரங்க நேர மேலாண்மை (Time Management) ஏன் முக்கியம்?', opts: ['ஒதுக்கப்பட்ட 3–5 நிமிடங்களுக்குள் அனைத்து முக்கியக் கூறுகளையும் முழுமையாக விளக்க', 'பேசாமல் இருக்க', 'நேரத்தை நீட்டிக்க', 'தலைப்பை மாற்ற'], ans: 0 },
    { q: 'வலைப்பூவில் (Blogger) இடுகைகளை எளிதில் தேட எதைச் சேர்க்க வேண்டும்?', opts: ['பொருத்தமான வகைச்சொற்கள் (Labels / Tags)', 'வெற்று இடைவெளி', 'கடவுச்சொல்', 'தவறான இணைப்புகள்'], ans: 0 },
    { q: 'அக மதிப்பீட்டில் 40-க்கு 16 மதிப்பெண்கள் பெறாவிட்டால் என்ன ஆகும்?', opts: ['சான்றிதழ் தேர்ச்சித் தகுதி கிடைக்காது', 'தானாகச் சான்றிதழ் வரும்', 'புற மதிப்பீடு தேவையில்லை', 'கூடுதல் மதிப்பெண் கிடைக்கும்'], ans: 0 },
    { q: 'கருத்தரங்கச் செயல்விளக்கத்தில் "Before & After" ஒப்பீடு எதைக் குறிக்கிறது?', opts: ['AI வெளியீட்டிற்கும் மாணவர் சரிபார்த்துத் திருத்திய இறுதி வடிவத்திற்கும் உள்ள வேறுபாட்டை', 'காலை மற்றும் மாலை நேரத்தை', 'பழைய மற்றும் புதிய கணினியை', 'பெயர் மாற்றத்தை'], ans: 0 },
    { q: 'சக மாணவர்களின் கருத்தரங்கைக் கவனிப்பதால் கிடைக்கும் நன்மை என்ன?', opts: ['புதிய Prompt நுட்பங்களையும் கருவிகளைப் பயன்படுத்தும் மாற்று வழிகளையும் கற்றுக்கொள்ளலாம்', 'பயன் இல்லை', 'நேரம் வீணாகும்', 'தூக்கம் வரும்'], ans: 0 },
    { q: 'இறுதி செய்யப்பட்ட 8 வார e-Portfolio இணைப்பை எங்குச் சமர்ப்பிக்க வேண்டும்?', opts: ['பாடநெறி இணையதளத்தின் ஒப்படைப்பு மற்றும் சான்றிதழ் விண்ணப்பப் பகுதியில்', 'சமூக வலைத்தளங்களில் மட்டும்', 'யாரிடமும் பகிரக் கூடாது', 'அழித்துவிட வேண்டும்'], ans: 0 },
    { q: 'கருத்தரங்கில் பயன்படுத்தும் மொழிநடை எவ்வாறு இருக்க வேண்டும்?', opts: ['தெளிவான ஆங்கிலம் அல்லது தேவைப்படின் தமிழ் விளக்கத்துடன் கூடிய கல்வி நடை', 'புரியாத சுருக்கெழுத்துகள்', 'பேச்சு வழக்கு மட்டும்', 'மிகக் கடினமான சொற்கள்'], ans: 0 },
    { q: 'ஒவ்வொரு வார e-Portfolio பதிவிற்கும் அதிகபட்சமாக எத்தனை மதிப்பெண்கள் வழங்கப்படும்?', opts: ['2.5 மதிப்பெண்கள் (8 வாரங்களுக்கு 20 மதிப்பெண்கள்)', '10 மதிப்பெண்கள்', '1 மதிப்பெண்', '5 மதிப்பெண்கள்'], ans: 0 },
    { q: 'வாரம் 9 கருத்தரங்கின் இறுதி இலக்கு என்ன?', opts: ['மாணவர் செய்யறிவுக் கருவிகளைப் பொறுப்புடனும் திறம்படவும் கையாள்கிறார் என்பதை உறுதிப்படுத்துதல்', 'மனப்பாடத் திறனைச் சோதித்தல்', 'தட்டச்சு வேகம் அளத்தல்', 'கணினி பழுதுபார்த்தல்'], ans: 0 }
  ],
  10: [
    { q: 'சான்றிதழ் பெறுவதற்குப் புற மதிப்பீட்டில் (60 மதிப்பெண்களுக்கு) குறைந்தபட்சம் எத்தனை மதிப்பெண்கள் பெற வேண்டும்?', opts: ['24 மதிப்பெண்கள்', '16 மதிப்பெண்கள்', '20 மதிப்பெண்கள்', '30 மதிப்பெண்கள்'], ans: 0 },
    { q: 'சான்றிதழ் பெறுவதற்கு அக மற்றும் புற மதிப்பீடுகள் சேர்த்து மொத்தம் 100-க்கு எத்தனை மதிப்பெண்கள் பெற வேண்டும்?', opts: ['50 மதிப்பெண்கள்', '35 மதிப்பெண்கள்', '40 மதிப்பெண்கள்', '60 மதிப்பெண்கள்'], ans: 0 },
    { q: 'பத்தாம் வாரப் புற மதிப்பீடு (60 மதிப்பெண்கள்) எந்த இரு பகுதிகளைக் கொண்டது?', opts: ['நேரடிச் செயல்முறைத் தேர்வு (50) மற்றும் வாய்மொழித் தேர்வு - Viva Voce (10)', 'எழுத்துத் தேர்வு மட்டும் (60)', 'விளையாட்டு (60)', 'வருகைப் பதிவு மட்டும் (60)'], ans: 0 },
    { q: 'புற மதிப்பீட்டில் "பாடப்பகுதி எளிமைப்படுத்தல் & PPT" பணிக்கு எத்தனை மதிப்பெண்கள் ஒதுக்கப்பட்டுள்ளன?', opts: ['20 மதிப்பெண்கள்', '10 மதிப்பெண்கள்', '5 மதிப்பெண்கள்', '30 மதிப்பெண்கள்'], ans: 0 },
    { q: 'புற மதிப்பீட்டில் "முறையான மின்னஞ்சல் தயாரித்தல் (Formal Email)" பணிக்கு எத்தனை மதிப்பெண்கள்?', opts: ['10 மதிப்பெண்கள்', '20 மதிப்பெண்கள்', '5 மதிப்பெண்கள்', '15 மதிப்பெண்கள்'], ans: 0 },
    { q: 'புற மதிப்பீட்டில் "ATS சுயவிவரக் குறிப்பு (Resume)" பணிக்கு எத்தனை மதிப்பெண்கள்?', opts: ['10 மதிப்பெண்கள்', '25 மதிப்பெண்கள்', '5 மதிப்பெண்கள்', '15 மதிப்பெண்கள்'], ans: 0 },
    { q: 'புற மதிப்பீட்டில் "AI கருவிப் பயன்பாடு & ஆதாரச் சரிபார்ப்பு" பணிக்கு எத்தனை மதிப்பெண்கள்?', opts: ['10 மதிப்பெண்கள்', '20 மதிப்பெண்கள்', '30 மதிப்பெண்கள்', '5 மதிப்பெண்கள்'], ans: 0 },
    { q: 'வாய்மொழித் தேர்வில் (Viva Voce - 10 மதிப்பெண்கள்) தேர்வாளர் எதைச் சோதிப்பார்?', opts: ['e-Portfolio பதிவுகள், R-C-T-F நுட்பம், Hallucination மற்றும் ஆதாரச் சரிபார்ப்புப் புரிதலை', 'மாணவரின் உயரத்தை', 'கணினியின் விலையை', 'வீட்டு முகவரியை'], ans: 0 },
    { q: 'சான்றிதழ் பெறுவதற்குப் பரிந்துரைக்கப்படும் குறைந்தபட்ச வருகைப் பதிவு (Attendance) எவ்வளவு?', opts: ['80%', '50%', '30%', '10%'], ans: 0 },
    { q: 'சான்றிதழ் விண்ணப்பப் படிவத்தைத் திறக்கக் குறைந்தபட்சம் எத்தனை வார e-Portfolio ஒப்படைப்புகள் நிறைவடைந்திருக்க வேண்டும்?', opts: ['8 வாரங்கள்', '2 வாரங்கள்', '4 வாரங்கள்', '1 வாரம்'], ans: 0 },
    { q: 'செயல்முறைத் தேர்வில் பாடப்பகுதி PPT உருவாக்கும்போது கவனிக்க வேண்டிய முக்கியக் கூறு எது?', opts: ['உள்ளடக்கத் துல்லியம், தெளிவான அமைப்பு மற்றும் மூல ஆதாரச் சரிபார்ப்பு', 'அதிக வண்ணப் படங்கள் மட்டும்', 'படிக்க முடியாத சிறிய எழுத்துகள்', 'தலைப்பு இல்லாமை'], ans: 0 },
    { q: 'இறுதிச் செயல்முறைத் தேர்வில் R-C-T-F Prompt உருவாக்கும்போது எத்தனை கூறுகளும் இடம்பெற வேண்டும்?', opts: ['Role, Context, Task, Format ஆகிய நான்கு கூறுகளும்', 'ஏதேனும் ஒன்று மட்டும்', 'இரண்டு மட்டும்', 'எதுவும் தேவையில்லை'], ans: 0 },
    { q: 'Viva Voce தேர்வில் "AI Hallucination என்றால் என்ன?" என்று கேட்டால் என்ன பதில் கூற வேண்டும்?', opts: ['செய்யறிவு இல்லாத அல்லது தவறான தகவல்களை உண்மை போல உருவாக்கித் தரும் பிழை', 'கணினித் திரை அணைவது', 'இணையம் வேகமாக இயங்குவது', 'கோப்பு சேமிக்கப்படுவது'], ans: 0 },
    { q: 'அக மதிப்பீட்டில் 16/40 மற்றும் புற மதிப்பீட்டில் 24/60 பெற்றால் மொத்தம் 40 வருகிறது; சான்றிதழ் கிடைக்குமா?', opts: ['கிடைக்காது; தனித்தனித் தேர்ச்சியுடன் மொத்தம் 50/100 பெறுவது கட்டாயம்', 'கிடைக்கும்', 'தானாக 10 மதிப்பெண் சேரும்', 'தேர்வு எழுதத் தேவையில்லை'], ans: 0 },
    { q: 'அக மதிப்பீட்டில் 35/40 பெற்று, புற மதிப்பீட்டில் 20/60 பெற்றால் (மொத்தம் 55) சான்றிதழ் கிடைக்குமா?', opts: ['கிடைக்காது; புற மதிப்பீட்டில் குறைந்தபட்சம் 24/60 பெற வேண்டும்', 'கிடைக்கும்', '55 உள்ளதால் தேர்ச்சி', 'மதிப்பெண் தேவையில்லை'], ans: 0 },
    { q: 'செயல்முறைத் தேர்வில் முறையான மின்னஞ்சல் எழுதும்போது மதிப்பிடப்படும் கூறுகள் எவை?', opts: ['Subject & வடிவம், தெளிவு, தொழில்முறை மொழிநடை மற்றும் பிழையின்மை', 'எமோஜிகள் எண்ணிக்கை', 'எழுத்தின் நிறம்', 'பக்க அளவு'], ans: 0 },
    { q: 'ATS Resume மதிப்பீட்டில் 10 மதிப்பெண்கள் எதன் அடிப்படையில் வழங்கப்படுகின்றன?', opts: ['முழுமை, திறன்கள்/சாதனைகள், ATS-க்கு ஏற்ற எளிய அமைப்பு மற்றும் மொழித் துல்லியம்', 'புகைப்படத்தின் அளவு', 'காகிதத்தின் நிறம்', 'பக்கங்களின் எண்ணிக்கை'], ans: 0 },
    { q: 'Viva Voce தேர்வில் எத்தனை மதிப்பெண்கள் கருத்துப் புரிதலுக்கு (Concept Understanding) ஒதுக்கப்பட்டுள்ளன?', opts: ['4 மதிப்பெண்கள்', '10 மதிப்பெண்கள்', '1 மதிப்பெண்', '8 மதிப்பெண்கள்'], ans: 0 },
    { q: 'அணுக்கர் (Admin) சான்றிதழ் விண்ணப்பத்திற்கு ஒப்புதல் அளித்தவுடன் மாணவருக்கு என்ன கிடைக்கும்?', opts: ['தனித்துவமான சான்றிதழ் எண்ணுடன் (Certificate ID) கூடிய PDF சான்றிதழ் மின்னஞ்சலில் வரும்', 'வெற்றுத் தாள்', 'புத்தகம்', 'கணினி'], ans: 0 },
    { q: 'சான்றிதழ் விண்ணப்பப் படிவத்தில் மாணவர் பெயர் மற்றும் துறையை எந்த மொழிகளில் உள்ளிட வேண்டும்?', opts: ['தமிழ் மற்றும் ஆங்கிலம் ஆகிய இரு மொழிகளிலும்', 'தமிழில் மட்டும்', 'ஆங்கிலத்தில் மட்டும்', 'எண்களில் மட்டும்'], ans: 0 },
    { q: 'இந்த 10 வாரப் பயிற்சியின் முடிவில் ஒரு தமிழ்வழிப் பின்னணி மாணவர் பெறும் முக்கியத் திறன் எது?', opts: ['ஆங்கிலவழிப் பாடங்களைத் தன்னம்பிக்கையுடன் கற்று, ஆய்வு, அலுவலகம் மற்றும் வேலைவாய்ப்புப் பணிகளைச் செய்யும் திறன்', 'தட்டச்சு மட்டும்', 'விளையாட்டு மட்டும்', 'படம் வரைதல் மட்டும்'], ans: 0 },
    { q: 'செயல்முறைத் தேர்வில் உருவாக்கும் கோப்புகளை எவ்வாறு சமர்ப்பிக்க வேண்டும்?', opts: ['தெளிவான கோப்புப் பெயர்களுடன் (File Naming) மதிப்பீட்டாளரிடம் மற்றும் e-Portfolio-வில்', 'பெயர் இல்லாமல்', 'அழித்துவிட்டு', 'பாதியிலேயே விட்டுவிட்டு'], ans: 0 },
    { q: 'AI கருவிகளைப் பயன்படுத்தும்போது "Human-in-the-Loop" என்பதன் பொருள் என்ன?', opts: ['AI வெளியீட்டை மனிதர் சரிபார்த்து, திருத்தி, இறுதி முடிவெடுக்கும் பொறுப்பான முறை', 'மனிதர் இல்லாமல் இயங்குவது', 'கணினியை மூடுவது', 'இணையத்தை நிறுத்துவது'], ans: 0 },
    { q: 'வாய்மொழித் தேர்வில் படிநிலை விளக்கம் (Step-by-step Explanation) என்பதற்கு எத்தனை மதிப்பெண்கள்?', opts: ['3 மதிப்பெண்கள்', '10 மதிப்பெண்கள்', '1 மதிப்பெண்', '7 மதிப்பெண்கள்'], ans: 0 },
    { q: 'சான்றிதழ் பெறுவதற்கான 5 நிபந்தனைகளில் ஒன்று எது?', opts: ['குறைந்தது 8 வாரப் பதிவுகள் கொண்ட e-Portfolio சமர்ப்பித்தல்', '100 பக்கக் கட்டுரை எழுதுதல்', 'புதிய கணினி வாங்குதல்', 'விடுமுறை எடுத்தல்'], ans: 0 },
    { q: 'புற மதிப்பீட்டில் மொத்த மதிப்பெண்கள் எவ்வளவு?', opts: ['60 மதிப்பெண்கள்', '40 மதிப்பெண்கள்', '50 மதிப்பெண்கள்', '100 மதிப்பெண்கள்'], ans: 0 },
    { q: 'அக மதிப்பீட்டில் மொத்த மதிப்பெண்கள் எவ்வளவு?', opts: ['40 மதிப்பெண்கள்', '60 மதிப்பெண்கள்', '50 மதிப்பெண்கள்', '100 மதிப்பெண்கள்'], ans: 0 },
    { q: 'இப்பாடநெறியை வெற்றிகரமாக முடித்தபின் மாணவர் தன் திறன்களை உலகிற்கு எவ்வாறு காட்டலாம்?', opts: ['தன் Blogger / Google Sites e-Portfolio இணைப்பை LinkedIn மற்றும் Resume-இல் இணைப்பதன் மூலம்', 'கோப்புகளை மறைத்து வைப்பதன் மூலம்', 'யாரிடமும் சொல்லாமல் இருப்பதன் மூலம்', 'வலைப்பூவை அழிப்பதன் மூலம்'], ans: 0 },
    { q: 'செய்யறிவுக் கருவிகளின் எதிர்காலப் பயன்பாட்டில் மாணவர்களின் தலையாய பண்பு எதுவாக இருக்க வேண்டும்?', opts: ['தொடர்ச்சியான கற்றல், விமர்சனச் சிந்தனை மற்றும் கல்வி நேர்மை', 'நகலெடுக்கும் பழக்கம்', 'சரிபார்க்காத தன்மை', 'தயக்கம்'], ans: 0 },
    { q: '10 வாரத் திறன் மேம்பாட்டுப் பயிற்சியின் முழுமையான வெற்றி எதில் உள்ளது?', opts: ['கற்ற AI திறன்களை அன்றாடக் கல்வி, ஆய்வு மற்றும் எதிர்காலப் பணியிடங்களில் நேர்மையாகப் பயன்படுத்துவதில்', 'சான்றிதழை மட்டும் சேமிப்பதில்', 'பயிற்சியை மறப்பதில்', 'பிறரைச் சார்ந்திருப்பதில்'], ans: 0 }
  ]
};

// ஒரு மாணவருக்கு வழங்கப்பட்ட வினாக்கள் மற்றவருக்கு வராமல் தடுக்கும் & பெரிய திரையில் 1-வினா தேர்வு அமைப்பு
const USED_MCQ_STORAGE_KEY = 'skacas_ai_used_mcq_indices_v1';
let currentActiveQuizSet = [];
let currentQuizWeekNum = 1;
let currentExamQuestionIdx = 0;
let studentQuizAnswers = {};
let isExamSubmitted = false;

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getUsedMcqIndices(weekNum) {
  try {
    const allUsed = JSON.parse(localStorage.getItem(USED_MCQ_STORAGE_KEY) || '{}');
    return Array.isArray(allUsed[weekNum]) ? allUsed[weekNum] : [];
  } catch (e) {
    return [];
  }
}

function markMcqIndicesAsUsed(weekNum, indices) {
  try {
    const allUsed = JSON.parse(localStorage.getItem(USED_MCQ_STORAGE_KEY) || '{}');
    const prev = Array.isArray(allUsed[weekNum]) ? allUsed[weekNum] : [];
    const combined = Array.from(new Set([...prev, ...indices]));
    allUsed[weekNum] = combined.length >= 30 ? indices : combined;
    localStorage.setItem(USED_MCQ_STORAGE_KEY, JSON.stringify(allUsed));
  } catch (e) {}
}

function generateUniqueRandomQuizForStudent(weekNum, count = 10) {
  const bank = WEEKLY_MCQS_BANK[weekNum] || WEEKLY_MCQS_BANK[1];
  const usedIndices = getUsedMcqIndices(weekNum);

  let availableIndices = bank.map((_, idx) => idx).filter(idx => !usedIndices.includes(idx));
  if (availableIndices.length < count) {
    availableIndices = bank.map((_, idx) => idx);
  }

  const pickedIndices = shuffleArray(availableIndices).slice(0, count);
  markMcqIndicesAsUsed(weekNum, pickedIndices);

  currentActiveQuizSet = pickedIndices.map((origIdx, displayIdx) => {
    const item = bank[origIdx];
    const taggedOptions = item.opts.map((optText, oIdx) => ({
      text: optText,
      isCorrect: oIdx === item.ans
    }));
    const shuffledOptions = shuffleArray(taggedOptions);
    const newAnsIdx = shuffledOptions.findIndex(o => o.isCorrect);

    return {
      displayNum: displayIdx + 1,
      origIdx,
      q: item.q,
      opts: shuffledOptions.map(o => o.text),
      ans: newAnsIdx
    };
  });

  currentQuizWeekNum = weekNum;
  currentExamQuestionIdx = 0;
  studentQuizAnswers = {};
  isExamSubmitted = false;
  return currentActiveQuizSet;
}

// --- பெரிய திரைத் தேர்வுச் சாளரத்தை (Big Screen Exam Modal) உருவாக்குதல் ---
function ensureBigExamModalExists() {
  if (document.getElementById('bigScreenExamModal')) return;

  const style = document.createElement('style');
  style.textContent = `
    #bigScreenExamModal {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(17, 24, 39, 0.86);
      backdrop-filter: blur(4px);
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }
    #bigScreenExamModal.open {
      display: flex;
    }
    .big-exam-box {
      background: #fffdf9;
      width: 100%;
      max-width: 880px;
      max-height: 92vh;
      border-radius: 16px;
      border: 2px solid #8b1e1e;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.45);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      font-family: 'Noto Sans Tamil', sans-serif;
    }
    .big-exam-header {
      background: linear-gradient(135deg, #8b1e1e, #5c1111);
      color: #ffffff;
      padding: 1rem 1.4rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
    }
    .big-exam-progress-wrap {
      background: #f5efe6;
      padding: 0.75rem 1.4rem;
      border-bottom: 1px solid #e5dccb;
    }
    .big-exam-nav-dots {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      margin-top: 0.55rem;
    }
    .q-dot-btn {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      border: 1.5px solid #cbd5e1;
      background: #ffffff;
      font-weight: 700;
      font-size: 0.9rem;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .q-dot-btn.current {
      border-color: #8b1e1e;
      background: #8b1e1e;
      color: #ffffff;
      transform: scale(1.06);
    }
    .q-dot-btn.answered:not(.current) {
      background: #dcfce7;
      border-color: #16a34a;
      color: #14532d;
    }
    .q-dot-btn.wrong-review:not(.current) {
      background: #fee2e2;
      border-color: #dc2626;
      color: #7f1d1d;
    }
    .big-exam-body {
      padding: 1.5rem 1.75rem;
      overflow-y: auto;
      flex: 1;
    }
    .big-exam-q-text {
      font-size: 1.24rem;
      font-weight: 700;
      color: #1f2937;
      line-height: 1.65;
      margin-bottom: 1.25rem;
      background: #faf6ee;
      padding: 1rem 1.2rem;
      border-left: 5px solid #8b1e1e;
      border-radius: 8px;
    }
    .big-exam-option-card {
      display: flex;
      align-items: flex-start;
      gap: 0.85rem;
      padding: 0.95rem 1.15rem;
      margin-bottom: 0.75rem;
      border: 2px solid #e5dccb;
      border-radius: 12px;
      background: #ffffff;
      cursor: pointer;
      font-size: 1.08rem;
      line-height: 1.55;
      transition: all 0.15s ease;
    }
    .big-exam-option-card:hover {
      border-color: #d97706;
      background: #fffbeb;
    }
    .big-exam-option-card.selected {
      border-color: #8b1e1e;
      background: #fef2f2;
      box-shadow: 0 3px 10px rgba(139, 30, 30, 0.12);
    }
    .big-exam-option-card.review-correct {
      border-color: #16a34a !important;
      background: #dcfce7 !important;
      color: #14532d;
    }
    .big-exam-option-card.review-wrong {
      border-color: #dc2626 !important;
      background: #fee2e2 !important;
      color: #7f1d1d;
    }
    .big-exam-footer {
      padding: 0.95rem 1.4rem;
      background: #f8f4ec;
      border-top: 1px solid #e5dccb;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
  `;
  document.head.appendChild(style);

  const modalHtml = `
    <div id="bigScreenExamModal" role="dialog" aria-modal="true">
      <div class="big-exam-box">
        <div class="big-exam-header">
          <div>
            <div id="bigExamSubtitle" style="font-size:0.82rem; opacity:0.9;">10 வாரத் திறன் மேம்பாட்டுப் பயிற்சி • சுயமதிப்பீட்டுத் தேர்வு</div>
            <h2 id="bigExamTitle" style="margin:0.15rem 0 0; font-size:1.15rem;">வாரம் 1 – பல்தேர்வு வினாத்தாள்</h2>
          </div>
          <button type="button" onclick="closeBigExamModal()" style="background:rgba(255,255,255,0.18); color:#fff; border:1px solid rgba(255,255,255,0.45); border-radius:8px; padding:0.4rem 0.85rem; font-weight:700; cursor:pointer;">✕ மூடு</button>
        </div>

        <div class="big-exam-progress-wrap">
          <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.88rem; font-weight:700; color:#4b5563;">
            <span id="bigExamCounterText">வினா 1 / 10</span>
            <span id="bigExamAnsweredCount">பதிலளித்தவை: 0 / 10</span>
          </div>
          <div id="bigExamNavDots" class="big-exam-nav-dots"></div>
        </div>

        <div id="bigExamBody" class="big-exam-body"></div>

        <div id="bigExamFooter" class="big-exam-footer"></div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHtml);
}

function openBigExamModal(weekNum, regenerate = false) {
  ensureBigExamModalExists();

  if (regenerate || currentQuizWeekNum !== weekNum || currentActiveQuizSet.length === 0) {
    generateUniqueRandomQuizForStudent(weekNum, 10);
  }

  const wObj = COURSE_WEEKS.find(w => w.week === weekNum) || COURSE_WEEKS[0];
  const studentName = (document.getElementById('quizStudentName')?.value || document.getElementById('epStudent')?.value || '').trim();

  document.getElementById('bigExamTitle').textContent = `${wObj.title} — சுயமதிப்பீட்டுத் தேர்வு`;
  document.getElementById('bigExamSubtitle').textContent = studentName
    ? `👤 மாணவர்: ${studentName} • ஒவ்வொரு வினாவாகத் தெரிவுசெய்து விடையளிக்கவும்`
    : `🎲 தனிநபர் சீரற்ற வினாத்தாள் (10 வினாக்கள்) • ஒவ்வொரு வினாவாகத் தெரிவுசெய்து விடையளிக்கவும்`;

  document.getElementById('bigScreenExamModal').classList.add('open');
  renderBigExamQuestion();
}

function closeBigExamModal() {
  const modal = document.getElementById('bigScreenExamModal');
  if (modal) modal.classList.remove('open');
}

function selectBigExamOption(qIdx, optIdx, event) {
  if (event) event.stopPropagation();
  if (isExamSubmitted) return;
  studentQuizAnswers[qIdx] = optIdx;
  renderBigExamQuestion();
}

function goToBigExamQuestion(qIdx) {
  if (qIdx < 0 || qIdx >= currentActiveQuizSet.length) return;
  currentExamQuestionIdx = qIdx;
  renderBigExamQuestion();
}

function renderBigExamQuestion() {
  const total = currentActiveQuizSet.length;
  const qIdx = currentExamQuestionIdx;
  const qItem = currentActiveQuizSet[qIdx];
  if (!qItem) return;

  const optionLetters = ['அ', 'ஆ', 'இ', 'ஈ'];
  const answeredTotal = Object.keys(studentQuizAnswers).length;

  document.getElementById('bigExamCounterText').textContent = isExamSubmitted
    ? `விடை ஆய்வு: வினா ${qIdx + 1} / ${total}`
    : `வினா ${qIdx + 1} / ${total}`;
  document.getElementById('bigExamAnsweredCount').textContent = `பதிலளித்தவை: ${answeredTotal} / ${total}`;

  const dotsHtml = currentActiveQuizSet.map((item, idx) => {
    const isCurr = idx === qIdx;
    const chosen = studentQuizAnswers[idx];
    let cls = 'q-dot-btn';
    if (isCurr) cls += ' current';
    if (isExamSubmitted) {
      cls += (chosen === item.ans) ? ' answered' : ' wrong-review';
    } else if (chosen !== undefined) {
      cls += ' answered';
    }
    return `<button type="button" class="${cls}" onclick="goToBigExamQuestion(${idx})">${idx + 1}</button>`;
  }).join('');
  document.getElementById('bigExamNavDots').innerHTML = dotsHtml;

  const chosenOpt = studentQuizAnswers[qIdx];
  const optionsHtml = qItem.opts.map((optText, oIdx) => {
    let cardClass = 'big-exam-option-card';
    let statusBadge = '';

    if (isExamSubmitted) {
      if (oIdx === qItem.ans) {
        cardClass += ' review-correct';
        statusBadge = '<span style="margin-left:auto; font-weight:700; font-size:0.85rem;">✅ சரியான விடை</span>';
      } else if (chosenOpt === oIdx && oIdx !== qItem.ans) {
        cardClass += ' review-wrong';
        statusBadge = '<span style="margin-left:auto; font-weight:700; font-size:0.85rem;">❌ உங்கள் தவறான விடை</span>';
      }
    } else if (chosenOpt === oIdx) {
      cardClass += ' selected';
    }

    return `
      <div class="${cardClass}" onclick="selectBigExamOption(${qIdx}, ${oIdx}, event)">
        <input type="radio" name="big_exam_radio_${qIdx}" ${chosenOpt === oIdx ? 'checked' : ''} ${isExamSubmitted ? 'disabled' : ''} onclick="selectBigExamOption(${qIdx}, ${oIdx}, event)" style="margin-top:0.32rem; transform:scale(1.25); accent-color:#8b1e1e;" />
        <div style="flex:1;">
          <strong>(${optionLetters[oIdx]})</strong> ${escapeHtml(optText)}
        </div>
        ${statusBadge}
      </div>
    `;
  }).join('');

  document.getElementById('bigExamBody').innerHTML = `
    <div class="big-exam-q-text">
      <span style="color:#8b1e1e; font-size:0.95rem; display:block; margin-bottom:0.3rem;">வினா ${qIdx + 1} / ${total}:</span>
      ${escapeHtml(qItem.q)}
    </div>
    <div>${optionsHtml}</div>
    <div id="bigExamSummaryBanner" style="margin-top:1rem;"></div>
  `;

  const isFirst = qIdx === 0;
  const isLast = qIdx === total - 1;

  const submitOrRetakeBtn = isExamSubmitted
    ? `<button type="button" class="tool-btn" style="padding:0.55rem 1rem; font-size:0.95rem;" onclick="openBigExamModal(${currentQuizWeekNum}, true)">🔄 புதிய வினாக்களுடன் மீண்டும் எழுது</button>`
    : `<button type="button" class="btn-primary" style="padding:0.6rem 1.25rem; font-size:0.98rem; background:#166534; border-color:#166534;" onclick="submitBigScreenQuiz()">✅ தேர்வைச் சமர்ப்பி & மதிப்பெண் பெறு</button>`;

  document.getElementById('bigExamFooter').innerHTML = `
    <div style="display:flex; gap:0.6rem;">
      <button type="button" class="tool-btn" style="padding:0.55rem 1rem; font-size:0.95rem;" ${isFirst ? 'disabled' : ''} onclick="goToBigExamQuestion(${qIdx - 1})">⬅️ முந்தைய வினா</button>
      <button type="button" class="tool-btn" style="padding:0.55rem 1rem; font-size:0.95rem;" ${isLast ? 'disabled' : ''} onclick="goToBigExamQuestion(${qIdx + 1})">அடுத்த வினா ➡️</button>
    </div>
    <div>${submitOrRetakeBtn}</div>
  `;

  if (isExamSubmitted) {
    renderBigExamFinalBanner();
  }
}

function submitBigScreenQuiz() {
  const total = currentActiveQuizSet.length;
  const answeredCount = Object.keys(studentQuizAnswers).length;

  if (answeredCount < total) {
    const unansweredNums = [];
    for (let i = 0; i < total; i++) {
      if (studentQuizAnswers[i] === undefined) unansweredNums.push(i + 1);
    }
    const proceed = confirm(`நீங்கள் இன்னும் ${unansweredNums.length} வினாக்களுக்கு (வினா எண்: ${unansweredNums.join(', ')}) விடையளிக்கவில்லை. இப்போதே தேர்வைச் சமர்ப்பிக்க வேண்டுமா?`);
    if (!proceed) {
      goToBigExamQuestion(unansweredNums[0] - 1);
      return;
    }
  }

  isExamSubmitted = true;
  let score = 0;
  currentActiveQuizSet.forEach((item, idx) => {
    if (studentQuizAnswers[idx] === item.ans) score++;
  });

  const studentName = (document.getElementById('quizStudentName')?.value || document.getElementById('epStudent')?.value || '').trim();
  const studentDept = (document.getElementById('quizStudentDept')?.value || document.getElementById('epDept')?.value || 'குறிப்பிடப்படவில்லை').trim();

  if (studentName) {
    recordMcqScoreInSubmissions(studentName, studentDept, currentQuizWeekNum, score, total);
  }

  renderBigExamQuestion();
  renderRightPanel();
}

function renderBigExamFinalBanner() {
  const total = currentActiveQuizSet.length;
  let score = 0;
  currentActiveQuizSet.forEach((item, idx) => {
    if (studentQuizAnswers[idx] === item.ans) score++;
  });

  const studentName = (document.getElementById('quizStudentName')?.value || document.getElementById('epStudent')?.value || '').trim();
  const banner = document.getElementById('bigExamSummaryBanner');
  if (!banner) return;

  if (studentName) {
    banner.innerHTML = `
      <div style="background:#dcfce7; border:1.5px solid #86efac; color:#14532d; padding:0.9rem 1.1rem; border-radius:10px; font-size:0.96rem;">
        🎉 <strong>${escapeHtml(studentName)}</strong> — வாரம் ${currentQuizWeekNum} தேர்வு மதிப்பெண்: <strong>${score} / ${total}</strong><br>
        ✅ இம்மதிப்பெண் <strong>'மாணவர் ஒப்படைப்பு & மதிப்பெண்'</strong> பட்டியலில் சேர்க்கப்பட்டுள்ளது. மேலே உள்ள எண் பொத்தான்களை அழுத்தி ஒவ்வொரு வினாவின் சரியான விடையையும் சரிபார்க்கலாம்.
      </div>
    `;
  } else {
    banner.innerHTML = `
      <div style="background:#fef3c7; border:1.5px solid #fcd34d; color:#92400e; padding:0.9rem 1.1rem; border-radius:10px; font-size:0.95rem;">
        உங்கள் மதிப்பெண்: <strong>${score} / ${total}</strong><br>
        ⚠️ இம்மதிப்பெண்ணை மாணவர் பட்டியலில் பதிவு செய்ய வலதுபுறப் பலகத்தில் <strong>மாணவர் பெயர் & பதிவு எண்ணை</strong> உள்ளிடவும்.
      </div>
    `;
  }
}

function copyPromptText(promptIdx, btnEl) {
  const w = COURSE_WEEKS[currentWeekIdx];
  if (!w || !w.prompts[promptIdx]) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(w.prompts[promptIdx].text).catch(() => {});
  }
  const old = btnEl.textContent;
  btnEl.textContent = '✅ நகலெடுக்கப்பட்டது';
  setTimeout(() => { btnEl.textContent = old; }, 1500);
}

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
          <span class="prompt-label">💡 ${escapeHtml(p.label)}</span>
          <button type="button" class="tool-btn" style="padding:0.2rem 0.55rem; font-size:0.75rem;" onclick="copyPromptText(${i}, this)">📋 நகலெடு</button>
        </div>
        <div class="prompt-text">${escapeHtml(p.text)}</div>
      </div>
    `).join('');
  } else if (currentRightSubTab === 'quiz') {
    const wNum = w.week;
    let scoreStatusHtml = '';

    if (isExamSubmitted && currentQuizWeekNum === wNum) {
      let score = 0;
      currentActiveQuizSet.forEach((item, idx) => {
        if (studentQuizAnswers[idx] === item.ans) score++;
      });
      scoreStatusHtml = `
        <div style="background:#dcfce7; border:1px solid #86efac; color:#14532d; padding:0.7rem 0.85rem; border-radius:8px; margin-bottom:0.75rem; font-size:0.86rem; font-weight:700;">
          ✅ வாரம் ${wNum} தேர்வு நிறைவடைந்தது! உங்கள் மதிப்பெண்: ${score} / ${currentActiveQuizSet.length}
        </div>
      `;
    }

    body.innerHTML = `
      <div class="step-box" style="background:#fffdf9;">
        <strong class="step-title">🖥️ வாரம் ${wNum} – தனிநபர் சீரற்ற வினாத்தாள் (10 வினாக்கள்)</strong>
        <p style="margin:0.45rem 0 0.75rem; font-size:0.86rem; line-height:1.6;">
          30 வினாக்களிலிருந்து உங்களுக்கெனத் தேர்ந்தெடுக்கப்பட்ட 10 புதிய வினாக்கள், பெரிய திரையில் <strong>ஒரு நேரத்திற்கு ஒரு வினா வீதம்</strong> தெளிவாகத் தோன்றும்.
        </p>
        ${scoreStatusHtml}
        <button type="button" class="btn-primary" style="width:100%; padding:0.75rem; font-size:0.95rem;" onclick="openBigExamModal(${wNum}, true)">
          🖥️ பெரிய திரையில் தேர்வைத் தொடங்கு (10 வினாக்கள்) →
        </button>
        ${isExamSubmitted && currentQuizWeekNum === wNum ? `
          <button type="button" class="tool-btn" style="width:100%; margin-top:0.5rem; padding:0.55rem;" onclick="openBigExamModal(${wNum}, false)">
            🔍 விடைகளைப் பெரிய திரையில் சரிபார்
          </button>
        ` : ''}
      </div>
    `;
  } else if (currentRightSubTab === 'portfolio') {
    body.innerHTML = `
      <div class="step-box">
        <strong class="step-title">📌 வாரம் ${w.week} – e-Portfolio செயல்பாட்டு இலக்கு</strong>
        <p style="margin:0.4rem 0 0.75rem;">${escapeHtml(w.portfolioTask)}</p>
        <button type="button" class="btn-primary" style="width:100%;" onclick="openPortfolioForCurrentWeek()">✍️ இந்த வார e-Portfolio இடுகையை உருவாக்கு →</button>
      </div>
    `;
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
    `<option value="${idx}">${escapeHtml(w.title)}</option>`
  ).join('');
  onPortfolioWeekChange();
}

function onPortfolioWeekChange() {
  const sel = document.getElementById('portfolioWeekSelector');
  const idx = sel ? parseInt(sel.value, 10) : currentWeekIdx;
  const w = COURSE_WEEKS[idx] || COURSE_WEEKS[0];
  const preset = WEEKLY_PORTFOLIO_PRESETS[idx] || WEEKLY_PORTFOLIO_PRESETS[0];

  const rctfHeading = document.getElementById('rctfDynamicHeading');
  const blogHeading = document.getElementById('blogDynamicHeading');
  const goalBox = document.getElementById('selectedWeekGoalBox');

  if (rctfHeading) rctfHeading.textContent = `🛠️ 1. வாரம் ${w.week} – R-C-T-F கட்டளை (Prompt) கட்டமைப்பான்`;
  if (blogHeading) blogHeading.textContent = `🌐 2. வாரம் ${w.week} – வலைப்பூ (Blogger / Google Sites) e-Portfolio இடுகை உருவாக்கி`;
  if (goalBox) goalBox.textContent = w.portfolioTask;

  if (document.getElementById('rctfRole')) document.getElementById('rctfRole').value = preset.role;
  if (document.getElementById('rctfContext')) document.getElementById('rctfContext').value = preset.context;
  if (document.getElementById('rctfTask')) document.getElementById('rctfTask').value = preset.task;
  if (document.getElementById('rctfFormat')) document.getElementById('rctfFormat').value = preset.format;

  if (document.getElementById('epBlogTitle')) document.getElementById('epBlogTitle').value = preset.blogTitle;
  if (document.getElementById('epLabels')) document.getElementById('epLabels').value = preset.labels;
  if (document.getElementById('epBeforePrompt')) document.getElementById('epBeforePrompt').value = preset.beforePrompt;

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
  const r = (document.getElementById('rctfRole')?.value || '').trim();
  const c = (document.getElementById('rctfContext')?.value || '').trim();
  const t = (document.getElementById('rctfTask')?.value || '').trim();
  const f = (document.getElementById('rctfFormat')?.value || '').trim();

  const fullPrompt = [r, c, t, f].filter(Boolean).join('. ') + ( [r, c, t, f].filter(Boolean).length ? '.' : '' );
  const outEl = document.getElementById('generatedPromptOutput');
  if (outEl) outEl.textContent = fullPrompt;
}

function buildPortfolioHtmlContent() {
  const sel = document.getElementById('portfolioWeekSelector');
  const idx = sel ? parseInt(sel.value, 10) : 0;
  const w = COURSE_WEEKS[idx] || COURSE_WEEKS[0];

  const student = (document.getElementById('epStudent')?.value || '').trim() || '[மாணவர் பெயர் / பதிவு எண்]';
  const dept = (document.getElementById('epDept')?.value || '').trim() || '[துறை & வகுப்பு]';
  const blogTitle = (document.getElementById('epBlogTitle')?.value || '').trim() || w.title;
  const rawBlogUrl = (document.getElementById('epBlogUrl')?.value || '').trim() || 'https://meyveendu.blogspot.com/';
  const safeBlogUrl = isSafeUrl(rawBlogUrl) ? rawBlogUrl : 'https://meyveendu.blogspot.com/';
  const tool = (document.getElementById('epTool')?.value || '').trim() || 'Google Gemini';
  const labels = (document.getElementById('epLabels')?.value || '').trim() || `AI Course, Week ${w.week}`;
  const beforePrompt = (document.getElementById('epBeforePrompt')?.value || '').trim() || '[சாதாரண Prompt]';
  const afterPrompt = (document.getElementById('generatedPromptOutput')?.textContent || '').trim();
  const source = (document.getElementById('epSource')?.value || '').trim() || '[சரிபார்க்கப் பயன்படுத்திய ஆதாரம்]';
  const aiOutput = (document.getElementById('epAiOutput')?.value || '').trim() || '[AI வெளியீடு மற்றும் திருத்தங்கள்]';
  const reflection = (document.getElementById('epReflection')?.value || '').trim() || '[சுயபரிசீலனைக் குறிப்பு]';

  const htmlBody = `<div style="font-family: 'Noto Sans Tamil', sans-serif; line-height: 1.8; border: 1px solid #e5dccb; border-top: 4px solid #8b1e1e; border-radius: 10px; padding: 18px; background: #fffdf9;">
  <h2 style="color: #8b1e1e; margin-top: 0;">${escapeHtml(blogTitle)}</h2>
  <p><strong>மாணவர் பெயர் &amp; பதிவு எண்:</strong> ${escapeHtml(student)} | <strong>துறை:</strong> ${escapeHtml(dept)}</p>
  <p><strong>பாடநெறி:</strong> செய்யறிவுக் கருவி, எண்ணிம உற்பத்தித்திறன் (10-Week Skill-Based Certificate Course)</p>
  <p><strong>கற்றல் நோக்கம்:</strong> ${escapeHtml(w.portfolioTask)}</p>
  <hr style="border: 0; border-top: 1px solid #e5dccb;" />
  <h3>1. பயன்படுத்திய AI கருவி &amp; கட்டளை வடிவமைப்பு (R-C-T-F Prompt)</h3>
  <ul>
    <li><strong>பயன்படுத்திய AI கருவி:</strong> ${escapeHtml(tool)}</li>
    <li><strong>திருத்தத்திற்கு முன் (சாதாரண Prompt):</strong> <code>${escapeHtml(beforePrompt)}</code></li>
    <li><strong>திருத்தத்திற்குப் பின் (R-C-T-F Prompt):</strong><br /><blockquote style="background:#faf6ee; padding:10px; border-left:4px solid #d97706;">${escapeHtml(afterPrompt)}</blockquote></li>
  </ul>
  <h3>2. AI வெளியீடு, மூல ஆதாரச் சரிபார்ப்பு &amp; திருத்தங்கள்</h3>
  <ul>
    <li><strong>சரிபார்க்கப் பயன்படுத்திய நம்பகமான ஆதாரம்:</strong> ${escapeHtml(source)}</li>
    <li><strong>AI வெளியீடு &amp; செய்த திருத்தங்கள்:</strong> ${escapeHtml(aiOutput)}</li>
  </ul>
  <h3>3. சுயபரிசீலனைக் குறிப்பு (Self-Reflection)</h3>
  <p>${escapeHtml(reflection)}</p>
  <p style="font-size: 0.85rem; color: #5c5146;"><strong>வகைச்சொற்கள் (Labels):</strong> ${escapeHtml(labels)} | <strong>வலைப்பூ:</strong> <a href="${escapeHtml(safeBlogUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(safeBlogUrl)}</a></p>
</div>`;

  return { w, student, dept, blogTitle, blogUrl: safeBlogUrl, tool, labels, beforePrompt, afterPrompt, source, aiOutput, reflection, htmlBody };
}

function publishDirectlyToBlogger() {
  const data = buildPortfolioHtmlContent();
  const outBox = document.getElementById('portfolioOutputBox');
  if (outBox) outBox.textContent = data.htmlBody;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(data.htmlBody).catch(() => {});
  }

  const bloggerQuickPostUrl = `https://www.blogger.com/blog-this.g?n=${encodeURIComponent(data.blogTitle)}&t=${encodeURIComponent(data.htmlBody)}`;
  window.open(bloggerQuickPostUrl, '_blank', 'noopener,noreferrer');

  const statusEl = document.getElementById('bloggerAutoStatus');
  if (statusEl) {
    statusEl.innerHTML = `✅ Blogger புதிய இடுகைப் பக்கம் திறக்கப்பட்டுள்ளது! அதில் தலைப்பும் முழு வடிவமைப்பும் தானாக நிரம்பியிருக்கும். <strong>Labels</strong> பகுதியில் <code>${escapeHtml(data.labels)}</code> என்பதைச் சேர்த்து <strong>Publish</strong> பொத்தானை அழுத்தவும்.`;
  }
}

function generateBlogPortfolioPost(mode = 'text') {
  const data = buildPortfolioHtmlContent();
  const outBox = document.getElementById('portfolioOutputBox');
  if (!outBox) return;

  if (mode === 'html') {
    outBox.textContent = `<!-- Blogger HTML View-இல் ஒட்ட வேண்டிய குறியீடு -->\n${data.htmlBody}`;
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

  outBox.textContent = textPost;
}

function copyElementText(elId, btnEl) {
  const el = document.getElementById(elId);
  if (!el) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(el.textContent).catch(() => {});
  }
  const old = btnEl.textContent;
  btnEl.textContent = '✅ நகலெடுக்கப்பட்டது';
  setTimeout(() => { btnEl.textContent = old; }, 1500);
}

// 7. சான்றிதழ் மதிப்பெண் கணிப்பான் (அக 40 + புற 60 = 100)
function calculateCourseResult() {
  const p = parseFloat(document.getElementById('mPortfolio')?.value) || 0;
  const mcq = parseFloat(document.getElementById('mMcq')?.value) || 0;
  const sem = parseFloat(document.getElementById('mSeminar')?.value) || 0;
  const internalTotal = +(p + mcq + sem).toFixed(2);

  const ppt = parseFloat(document.getElementById('mPpt')?.value) || 0;
  const email = parseFloat(document.getElementById('mEmail')?.value) || 0;
  const resume = parseFloat(document.getElementById('mResume')?.value) || 0;
  const aiVer = parseFloat(document.getElementById('mAiVerify')?.value) || 0;
  const viva = parseFloat(document.getElementById('mViva')?.value) || 0;
  const externalTotal = +(ppt + email + resume + aiVer + viva).toFixed(2);

  const grandTotal = +(internalTotal + externalTotal).toFixed(2);
  const isPass = internalTotal >= 16 && externalTotal >= 24 && grandTotal >= 50;

  const banner = document.getElementById('calcResultBanner');
  if (!banner) return;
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
  const contentEl = document.getElementById('weekContent');
  const text = contentEl ? contentEl.innerText : '';
  if (!text) return;

  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = 'ta-IN';
  utt.rate = 0.96;
  utt.onend = stopSpeaking;
  utt.onerror = stopSpeaking;

  isSpeaking = true;
  const btn = document.getElementById('speakBtn');
  if (btn) {
    btn.textContent = '⏹️ வாசிப்பை நிறுத்து';
    btn.classList.add('speaking');
  }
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
  const title = document.getElementById('weekTitle')?.textContent || '';
  const body = document.getElementById('weekContent')?.innerText || '';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(`${title}\n\n${body}`).catch(() => {});
  }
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
  if (!container) return;
  const shouldOpen = typeof forceState === 'boolean' ? forceState : !container.classList.contains('sidebar-open');
  container.classList.toggle('sidebar-open', shouldOpen);
  if (btn) btn.classList.toggle('active-toggle', shouldOpen);
}

function toggleAiExpand() {
  const container = document.getElementById('appContainer');
  const btn = document.getElementById('aiExpandBtn');
  if (!container) return;
  const expanded = container.classList.toggle('ai-expanded');
  if (btn) btn.textContent = expanded ? '⤡ சுருக்கு' : '⤢ விரிவாக்கு';
}

function openOverviewModal() {
  document.getElementById('overviewModal')?.classList.add('open');
}

function closeOverviewModal() {
  document.getElementById('overviewModal')?.classList.remove('open');
}

// =========================================================================
// 9. மாணவர் ஒப்படைப்புச் சமர்ப்பிப்பு (பொது) & மதிப்பெண் வழங்கல் (அணுக்கர் மட்டும்)
// =========================================================================
const SUBMISSIONS_STORAGE_KEY = 'skacas_ai_course_submissions_v1';
const GSHEET_URL_STORAGE_KEY = 'skacas_ai_gsheet_webapp_url';
const ADMIN_PASSCODE = 'SKACAS2026';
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

function toggleAdminAuth() {
  if (isAdminLoggedIn()) {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    updateAdminButtonUI();
    renderSubmissionsTable();
    renderCertRequestsTable();
    alert('அணுக்கர் (Admin) அமர்விலிருந்து வெளியேறிவிட்டீர்கள்.');
  } else {
    const passInput = document.getElementById('adminPassInput');
    const errEl = document.getElementById('adminLoginError');
    if (passInput) passInput.value = '';
    if (errEl) errEl.textContent = '';
    document.getElementById('adminLoginModal')?.classList.add('open');
    setTimeout(() => passInput?.focus(), 100);
  }
}

function closeAdminModal() {
  document.getElementById('adminLoginModal')?.classList.remove('open');
}

function verifyAdminLogin() {
  const entered = (document.getElementById('adminPassInput')?.value || '').trim();
  const errEl = document.getElementById('adminLoginError');
  if (entered === ADMIN_PASSCODE) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    closeAdminModal();
    updateAdminButtonUI();
    renderSubmissionsTable();
    renderCertRequestsTable();
  } else if (errEl) {
    errEl.textContent = '❌ தவறான கடவுச்சொல்! அணுக்கர் கடவுச்சொல்லைச் சரியாக உள்ளிடவும்.';
  }
}

async function submitStudentAssignment() {
  const sel = document.getElementById('portfolioWeekSelector');
  const idx = sel ? parseInt(sel.value, 10) : 0;
  const w = COURSE_WEEKS[idx] || COURSE_WEEKS[0];

  const studentEl = document.getElementById('epStudent');
  const studentRaw = (studentEl?.value || '').trim();
  if (!studentRaw) {
    alert('தயவுசெய்து மாணவர் பெயர் மற்றும் பதிவு எண்ணை உள்ளிடவும்.');
    studentEl?.focus();
    return;
  }

  const dept = (document.getElementById('epDept')?.value || '').trim() || 'குறிப்பிடப்படவில்லை';
  const blogTitle = (document.getElementById('epBlogTitle')?.value || '').trim() || w.title;
  const rawBlogUrl = (document.getElementById('epBlogUrl')?.value || '').trim();
  const blogUrl = isSafeUrl(rawBlogUrl) ? rawBlogUrl : '';
  const tool = (document.getElementById('epTool')?.value || '').trim() || 'Google Gemini';
  const beforePrompt = (document.getElementById('epBeforePrompt')?.value || '').trim() || '';
  const afterPrompt = (document.getElementById('generatedPromptOutput')?.textContent || '').trim();
  const source = (document.getElementById('epSource')?.value || '').trim() || 'குறிப்பிடப்படவில்லை';
  const aiOutput = (document.getElementById('epAiOutput')?.value || '').trim() || '';
  const reflection = (document.getElementById('epReflection')?.value || '').trim() || '';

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

  const gsheetUrl = (localStorage.getItem(GSHEET_URL_STORAGE_KEY) || '').trim();
  if (isSafeUrl(gsheetUrl)) {
    try {
      await fetch(gsheetUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'SAVE_SUBMISSION', submission: newEntry })
      });
    } catch (e) {
      // நெட்வொர்க் அல்லது CORS கட்டுப்பாடு இருந்தால் உள்ளூர் சேமிப்பு பாதுகாப்பாக இருக்கும்
    }
  }

  const statusEl = document.getElementById('bloggerAutoStatus');
  if (statusEl) {
    statusEl.innerHTML = `✅ <strong>${escapeHtml(studentRaw)}</strong> அவர்களின் <strong>வாரம் ${w.week}</strong> ஒப்படைப்பு வெற்றிகரமாகப் பதிவு செய்யப்பட்டது!`;
  }

  switchViewTab('submissions');
}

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
    const safeUrl = isSafeUrl(item.blogUrl) ? item.blogUrl : '';
    const blogLinkHtml = safeUrl
      ? `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--primary); font-weight:600; font-size:0.8rem;">🔗 வலைப்பூ இணைப்பைத் திற ↗</a>`
      : `<span style="font-size:0.78rem; color:var(--text-muted);">இணைப்பு இல்லை</span>`;

    const hasMcq = item.mcqScore !== undefined && item.mcqScore !== '' && item.mcqScore !== null;
    const mcqBadge = hasMcq
      ? `<span style="background:#dbeafe; color:#1e40af; border:1px solid #93c5fd; padding:0.22rem 0.6rem; border-radius:999px; font-weight:700; font-size:0.82rem;">📝 ${escapeHtml(item.mcqScore)} / ${escapeHtml(item.mcqMax || 10)}</span>`
      : `<span style="background:#f3f4f6; color:#6b7280; padding:0.2rem 0.5rem; border-radius:999px; font-size:0.75rem;">எழுதவில்லை</span>`;

    const isGraded = item.score !== '' && item.score !== null;
    const scoreBadge = isGraded
      ? `<span style="background:#dcfce7; color:#14532d; border:1px solid #86efac; padding:0.2rem 0.55rem; border-radius:999px; font-weight:700;">${escapeHtml(item.score)} / ${escapeHtml(item.maxScore)}</span>`
      : `<span style="background:#fef3c7; color:#92400e; border:1px solid #fcd34d; padding:0.2rem 0.55rem; border-radius:999px; font-size:0.76rem;">மதிப்பிடப்படவில்லை</span>`;

    const gradingControlsHtml = adminMode
      ? `<div style="display:flex; gap:0.3rem; align-items:center; margin-top:0.35rem;">
           <input type="number" min="0" max="${escapeHtml(item.maxScore)}" step="0.25" value="${escapeHtml(item.score)}" placeholder="0 - ${escapeHtml(item.maxScore)}"
             onchange="quickUpdateScore('${escapeHtml(item.id)}', this.value)"
             style="width:70px; padding:0.28rem 0.4rem; border:1px solid #d6cbb8; border-radius:5px; font-weight:700;" />
           <button type="button" class="pill-btn primary-pill" style="padding:0.26rem 0.6rem; font-size:0.75rem;" onclick="openSubmissionDetail('${escapeHtml(item.id)}')">ஆய்வு</button>
         </div>`
      : `<div style="font-size:0.73rem; color:#6b7280; margin-top:0.3rem;">🔒 அணுக்கர் மட்டும்</div>`;

    const actionColHtml = adminMode
      ? `<button type="button" class="tool-btn" style="padding:0.22rem 0.55rem; font-size:0.74rem; color:#991b1b; border-color:#fca5a5; background:#fef2f2;" onclick="deleteSubmission('${escapeHtml(item.id)}')">🗑️ நீக்கு</button>`
      : `<span style="font-size:0.73rem; color:#6b7280;">🔒 பாதுகாக்கப்பட்டது</span>`;

    return `
      <tr>
        <td><strong>${idx + 1}</strong></td>
        <td>
          <strong>${escapeHtml(item.student)}</strong><br>
          <span style="font-size:0.8rem; color:var(--text-muted);">${escapeHtml(item.dept)}</span><br>
          <span style="font-size:0.73rem; color:#6b7280;">🕒 ${escapeHtml(item.submittedAt)}</span>
        </td>
        <td>
          <span class="badge">வாரம் ${escapeHtml(item.weekNum)}</span><br>
          <strong style="font-size:0.85rem;">${escapeHtml(item.blogTitle)}</strong>
        </td>
        <td>
          <div style="font-size:0.82rem; margin-bottom:0.25rem;"><strong>கருவி:</strong> ${escapeHtml(item.tool)} | <strong>ஆதாரம்:</strong> ${escapeHtml(item.source)}</div>
          <div style="font-size:0.8rem; color:#374151; margin-bottom:0.25rem;">${escapeHtml((item.aiOutput || item.reflection || '').slice(0, 90))}</div>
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
          <div style="font-size:0.75rem; font-weight:600; color:${isGraded ? '#166534' : '#9a3412'}; margin-bottom:0.35rem;">${escapeHtml(item.status)}</div>
          ${actionColHtml}
        </td>
      </tr>
    `;
  }).join('');
}

function quickUpdateScore(id, val) {
  if (!isAdminLoggedIn()) {
    alert('அணுக்கர் (Admin) உள்நுழைவு செய்தால் மட்டுமே மதிப்பெண் வழங்க இயலும்.');
    return;
  }
  const list = getStoredSubmissions();
  const idx = list.findIndex(i => i.id === id);
  if (idx === -1) return;
  const num = parseFloat(val);
  const maxS = parseFloat(list[idx].maxScore) || 10;
  if (val === '' || Number.isNaN(num)) {
    list[idx].score = '';
  } else {
    list[idx].score = Math.min(maxS, Math.max(0, num));
    list[idx].status = 'மதிப்பிடப்பட்டது (Evaluated)';
  }
  saveStoredSubmissions(list);
  renderSubmissionsTable();
}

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
  const safeUrl = isSafeUrl(item.blogUrl) ? item.blogUrl : '';
  if (contentBox) {
    contentBox.innerHTML = `
      <div style="background:var(--parchment); padding:0.9rem 1.1rem; border-radius:8px; border:1px solid var(--border);">
        <p><strong>👤 மாணவர் பெயர் & பதிவு எண்:</strong> ${escapeHtml(item.student)} (${escapeHtml(item.dept)})</p>
        <p><strong>📅 வாரம் & தலைப்பு:</strong> ${escapeHtml(item.weekTitle)} — <em>${escapeHtml(item.blogTitle)}</em></p>
        <p><strong>🔗 வலைப்பூ இணைப்பு:</strong> ${safeUrl ? `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(safeUrl)} ↗</a>` : 'வழங்கப்படவில்லை'}</p>
        <p><strong>🤖 பயன்படுத்திய AI கருவி:</strong> ${escapeHtml(item.tool)}</p>
        <hr style="margin:0.6rem 0; border:0; border-top:1px solid var(--border);" />
        <p><strong>திருத்தத்திற்கு முன் Prompt:</strong> <code>${escapeHtml(item.beforePrompt || '-')}</code></p>
        <p style="margin-top:0.4rem;"><strong>திருத்தத்திற்குப் பின் (R-C-T-F Prompt):</strong></p>
        <pre style="background:#fff; padding:0.65rem; border-left:3.5px solid var(--accent); border-radius:5px; white-space:pre-wrap; font-size:0.84rem;">${escapeHtml(item.afterPrompt)}</pre>
        <p style="margin-top:0.5rem;"><strong>📚 சரிபார்க்கப் பயன்படுத்திய மூல ஆதாரம்:</strong> ${escapeHtml(item.source)}</p>
        <p style="margin-top:0.4rem;"><strong>📝 AI வெளியீடு & மாணவர் செய்த திருத்தங்கள்:</strong><br>${escapeHtml(item.aiOutput || '-')}</p>
        <p style="margin-top:0.4rem;"><strong>💡 சுயபரிசீலனைக் குறிப்பு:</strong><br>${escapeHtml(item.reflection || '-')}</p>
      </div>
    `;
  }

  const scoreInput = document.getElementById('gradeScoreInput');
  const statusSelect = document.getElementById('gradeStatusSelect');
  const remarksInput = document.getElementById('gradeRemarksInput');
  if (scoreInput) {
    scoreInput.max = item.maxScore;
    scoreInput.value = item.score;
  }
  if (statusSelect) statusSelect.value = item.status;
  if (remarksInput) remarksInput.value = item.remarks || '';
  document.getElementById('submissionDetailModal')?.classList.add('open');
}

function closeSubmissionModal() {
  document.getElementById('submissionDetailModal')?.classList.remove('open');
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

  const rawScore = document.getElementById('gradeScoreInput')?.value ?? '';
  const num = parseFloat(rawScore);
  const maxS = parseFloat(list[idx].maxScore) || 10;
  list[idx].score = (rawScore === '' || Number.isNaN(num)) ? '' : Math.min(maxS, Math.max(0, num));
  list[idx].status = document.getElementById('gradeStatusSelect')?.value || 'மதிப்பிடப்பட்டது (Evaluated)';
  list[idx].remarks = (document.getElementById('gradeRemarksInput')?.value || '').trim();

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

function exportSubmissionsCSV() {
  const list = getStoredSubmissions();
  if (list.length === 0) {
    alert('பதிவிறக்குவதற்கு ஒப்படைப்புகள் எதுவும் இல்லை.');
    return;
  }
  const headers = ['வ.எண்', 'சமர்ப்பித்த நேரம்', 'மாணவர் பெயர் & பதிவு எண்', 'துறை', 'வாரம்', 'தலைப்பு', 'வலைப்பூ இணைப்பு', 'AI கருவி', 'மூல ஆதாரம்', 'MCQ மதிப்பெண்', 'மதிப்பெண்', 'அதிகபட்ச மதிப்பெண்', 'நிலை', 'கருத்து'];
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
    item.mcqScore !== undefined && item.mcqScore !== '' ? `${item.mcqScore}/${item.mcqMax || 10}` : '-',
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
  const input = document.getElementById('googleSheetWebAppUrl');
  if (input) input.value = saved;
}

function saveGoogleSheetUrl() {
  const url = (document.getElementById('googleSheetWebAppUrl')?.value || '').trim();
  if (!url) {
    localStorage.removeItem(GSHEET_URL_STORAGE_KEY);
    alert('Google Sheet இணைப்பு நீக்கப்பட்டது.');
    return;
  }
  if (!isSafeUrl(url)) {
    alert('தயவுசெய்து சரியான https:// இணைப்பை உள்ளிடவும்.');
    return;
  }
  localStorage.setItem(GSHEET_URL_STORAGE_KEY, url);
  alert('Google Sheet Web App இணைப்பு சேமிக்கப்பட்டது!');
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
  const nameTa = (document.getElementById('certNameTa')?.value || '').trim();
  const nameEn = (document.getElementById('certNameEn')?.value || '').trim();
  const regNo = (document.getElementById('certRegNo')?.value || '').trim().toUpperCase();
  const deptTa = (document.getElementById('certDeptTa')?.value || '').trim();
  const deptEn = (document.getElementById('certDeptEn')?.value || '').trim();
  const email = (document.getElementById('certEmail')?.value || '').trim();
  const rawBlogUrl = (document.getElementById('certBlogUrl')?.value || '').trim();
  const summary = (document.getElementById('certSummary')?.value || '').trim();
  const declared = Boolean(document.getElementById('certDeclare')?.checked);
  const msgBox = document.getElementById('certSubmitMsg');

  if (!msgBox) return;

  if (!nameTa || !nameEn || !regNo || !deptTa || !deptEn || !email || !rawBlogUrl) {
    msgBox.innerHTML = `<div class="calc-result-banner calc-fail">⚠️ தயவுசெய்து தமிழ் & ஆங்கிலப் பெயர், பதிவு எண், தமிழ் & ஆங்கிலத் துறை, மின்னஞ்சல், வலைப்பூ இணைப்பு ஆகிய அனைத்தையும் நிரப்பவும். / Please fill in all Tamil and English fields.</div>`;
    return;
  }
  if (!isSafeUrl(rawBlogUrl)) {
    msgBox.innerHTML = `<div class="calc-result-banner calc-fail">⚠️ தயவுசெய்து http:// அல்லது https:// உடன் தொடங்கும் சரியான e-Portfolio வலைப்பூ இணைப்பை உள்ளிடவும்.</div>`;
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

  let totalEarned = 0;
  let totalPossible = 0;
  studentSubs.forEach(s => {
    if (s.score !== '' && s.score !== null && !Number.isNaN(parseFloat(s.score))) {
      totalEarned += parseFloat(s.score);
      totalPossible += parseFloat(s.maxScore) || (Number(s.weekNum) === 9 ? 10 : 2.5);
    }
    if (s.mcqScore !== undefined && s.mcqScore !== '' && s.mcqScore !== null && !Number.isNaN(parseFloat(s.mcqScore))) {
      totalEarned += parseFloat(s.mcqScore);
      totalPossible += parseFloat(s.mcqMax) || 10;
    }
  });

  const computedPercent = (completedWeeks > 0 && totalPossible > 0)
    ? Math.min(100, Math.round((totalEarned / totalPossible) * 100))
    : 0;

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
    blogUrl: rawBlogUrl,
    summary: summary || `${completedWeeks} வாரப் பணிகள் பதிவு செய்யப்பட்டுள்ளன`,
    scorePercent: computedPercent,
    approved: false,
    sentAt: ''
  };

  list.unshift(reqObj);
  saveCertRequests(list);

  msgBox.innerHTML = `
    <div class="calc-result-banner calc-pass">
      ✅ <strong>${escapeHtml(nameTa)} / ${escapeHtml(nameEn)} (${escapeHtml(regNo)})</strong> அவர்களின் சான்றிதழ் விண்ணப்பம் வெற்றிகரமாகப் பதிவு செய்யப்பட்டது!<br>
      அணுக்கர் ஒப்புதல் அளித்தவுடன் <strong>${escapeHtml(email)}</strong> என்ற மின்னஞ்சலுக்குப் PDF சான்றிதழ் அனுப்பப்படும்.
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
    const displayName = item.nameTa
      ? `${escapeHtml(item.nameTa)}<br><span style="font-size:0.82rem; color:#374151;">${escapeHtml(item.nameEn)}</span>`
      : escapeHtml(item.name);
    const displayDept = item.deptTa ? `${escapeHtml(item.deptTa)} / ${escapeHtml(item.deptEn)}` : escapeHtml(item.dept);
    const safeBlogUrl = isSafeUrl(item.blogUrl) ? item.blogUrl : '';
    const scoreDisplay = Number(item.scorePercent) > 0
      ? `${escapeHtml(item.scorePercent)}%`
      : 'மதிப்பீடு நிலுவை (0%)';

    const statusHtml = item.approved
      ? `<div style="display:flex; flex-direction:column; gap:0.35rem; align-items:flex-start;">
           <span style="background:#dcfce7; color:#14532d; border:1px solid #86efac; padding:0.25rem 0.65rem; border-radius:999px; font-weight:700; font-size:0.78rem;">✅ அனுப்பப்பட்டது (${escapeHtml(item.sentAt)})</span>
           ${adminMode ? `<button type="button" class="tool-btn" style="padding:0.22rem 0.55rem; font-size:0.73rem;" onclick="approveAndSendCertificate('${escapeHtml(item.id)}', this)">🔄 மீண்டும் அனுப்பு</button>` : ''}
         </div>`
      : adminMode
        ? `<button type="button" class="btn-primary" style="padding:0.38rem 0.75rem; font-size:0.78rem;" onclick="approveAndSendCertificate('${escapeHtml(item.id)}', this)">🎓 அனுமதி நல்கு & மின்னஞ்சல் அனுப்பு</button>`
        : `<span style="background:#fef3c7; color:#92400e; border:1px solid #fcd34d; padding:0.25rem 0.65rem; border-radius:999px; font-size:0.78rem;">⏳ அணுக்கர் ஒப்புதலுக்காகக் காத்திருக்கிறது</span>`;

    return `
      <tr>
        <td><strong>${idx + 1}</strong></td>
        <td>
          <strong>${displayName}</strong><br>
          <span style="font-size:0.8rem; color:var(--text-muted);">${escapeHtml(item.regNo)} • ${displayDept}</span><br>
          <span style="font-size:0.73rem; color:#64748b;">விண்ணப்பித்த நாள்: ${escapeHtml(item.appliedAt)}</span>
        </td>
        <td>
          <div style="font-size:0.82rem;">📧 ${escapeHtml(item.email)}</div>
          ${safeBlogUrl ? `<a href="${escapeHtml(safeBlogUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:0.8rem; color:var(--primary); font-weight:600;">🔗 e-Portfolio வலைப்பூ ↗</a>` : '<span style="font-size:0.78rem; color:var(--text-muted);">இணைப்பு இல்லை</span>'}
        </td>
        <td>
          <strong>${scoreDisplay}</strong><br>
          <span style="font-size:0.76rem; color:var(--text-muted);">${escapeHtml(item.summary)}</span>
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
  const originalText = btnEl ? btnEl.textContent : '';
  if (btnEl) {
    btnEl.disabled = true;
    btnEl.textContent = '⏳ சான்றிதழ் அனுப்பப்படுகிறது...';
  }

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
    alert(`✅ ${item.nameTa || item.name} (${item.email}) அவர்களுக்குப் PDF சான்றிதழ் கோரிக்கை அனுப்பப்பட்டது! (மின்னஞ்சல் வருகையைச் சரிபார்க்கவும்)`);
  } catch (err) {
    if (btnEl) {
      btnEl.disabled = false;
      btnEl.textContent = originalText || '🎓 அனுமதி நல்கு & மின்னஞ்சல் அனுப்பு';
    }
    alert('மின்னஞ்சல் அனுப்புவதில் பிழை ஏற்பட்டது: ' + err.message);
  }
}

// ஒரே ஒரு முறை DOM தயாரானதும் தொடக்கச் சார்புகளை இயக்குதல்
document.addEventListener('DOMContentLoaded', () => {
  selectWeek(0);
  initPortfolioWeekDropdown();
  calculateCourseResult();
  updateAdminButtonUI();
  renderCertRequestsTable();
});

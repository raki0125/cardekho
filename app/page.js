"use client";

import { useState, useEffect } from 'react';
import AISearch from '@/components/AISearch';
import CarCard from '@/components/CarCard';
import CarDetailsModal from '@/components/CarDetailsModal';

const TRANSLATIONS = {
  "en": {
    "titleMain": "Confused Buying a Car?",
    "titleGradient": "Let AI Solve It.",
    "subtitle": "Skip scanning hundreds of spec sheets. Tell our assistant about your lifestyle and get immediate recommendations from our showroom.",
    "startChat": "Start Talking to AI Consultant",
    "refineSearch": "Refine Search",
    "clearAll": "Clear All",
    "maxBudget": "Max Budget",
    "anyBudget": "Any Budget",
    "upToLakh": "Up to ₹{val} Lakh",
    "technologyType": "Technology / Type",
    "allTech": "All Technologies",
    "regularIce": "Regular (ICE)",
    "strongHybrid": "Strong Hybrid",
    "electricEv": "Electric (EV)",
    "fuelType": "Fuel Type",
    "allFuels": "All Fuels",
    "petrol": "Petrol",
    "diesel": "Diesel",
    "electric": "Electric",
    "cng": "CNG",
    "hybrid": "Hybrid",
    "range": "Full Fuel/Battery Range",
    "anyRange": "Any Range",
    "bodyStyle": "Body Style",
    "allStyles": "All Styles",
    "aiConsultantOutput": "AI Consultant Output",
    "personalizedRecs": "Your Personalized Recommendations",
    "listenFullResponse": "Listen to Full AI Response",
    "stopVoiceReader": "Stop Voice Reader",
    "aiVerdict": "AI Verdict & Value Proposition",
    "clearRecs": "Clear AI Recommendations",
    "showroom": "Showroom",
    "browseCatalog": "Browse Available Catalog",
    "quickFilter": "Quick Filter by Popular Brand:",
    "allBrands": "All Brands",
    "outOfStock": "Configuration Out of Stock",
    "noCarsMatch": "No cars match the active filters in our current inventory.",
    "resetFilters": "Reset All Filters",
    "suggestedAlternative": "Suggested Alternative Cars",
    "exploreAlternatives": "Explore other popular cars in our stock:",
    "viewFullSpecs": "View Full Specifications"
  },
  "hi": {
    "titleMain": "कार खरीदने में असमंजस?",
    "titleGradient": "एआई से हल पाएं।",
    "subtitle": "सैकड़ों स्पेक शीट देखना छोड़ें। हमारे सहायक को अपनी जीवनशैली के बारे में बताएं और शोरूम से तुरंत सिफारिशें प्राप्त करें।",
    "startChat": "एआई सलाहकार से बात शुरू करें",
    "refineSearch": "फ़िल्टर करें",
    "clearAll": "सभी साफ़ करें",
    "maxBudget": "अधिकतम बजट",
    "anyBudget": "कोई भी बजट",
    "upToLakh": "₹{val} लाख तक",
    "technologyType": "तकनीक / प्रकार",
    "allTech": "सभी तकनीकें",
    "regularIce": "रेगुलर (पेट्रोल/डीजल)",
    "strongHybrid": "स्ट्रॉन्ग हाइब्रिड",
    "electricEv": "इलेक्ट्रिक (EV)",
    "fuelType": "ईंधन का प्रकार",
    "allFuels": "सभी ईंधन",
    "petrol": "पेट्रोल",
    "diesel": "डीजल",
    "electric": "इलेक्ट्रिक",
    "cng": "सीएनजी",
    "hybrid": "हाइब्रिड",
    "range": "फुल ईंधन/बैटरी रेंज",
    "anyRange": "कोई भी रेंज",
    "bodyStyle": "बॉडी स्टाइल",
    "allStyles": "सभी स्टाइल",
    "aiConsultantOutput": "एआई सलाहकार का परिणाम",
    "personalizedRecs": "आपकी व्यक्तिगत सिफारिशें",
    "listenFullResponse": "पूरी एआई प्रतिक्रिया सुनें",
    "stopVoiceReader": "आवाज रोके",
    "aiVerdict": "एआई निर्णय और मूल्य प्रस्ताव",
    "clearRecs": "एआई सिफारिशें साफ़ करें",
    "showroom": "शोरूम",
    "browseCatalog": "शोरूम कैटलॉग ब्राउज़ करें",
    "quickFilter": "लोकप्रिय ब्रांड द्वारा त्वरित फ़िल्टर:",
    "allBrands": "सभी ब्रांड",
    "outOfStock": "यह कॉन्फ़िगरेशन स्टॉक में नहीं है",
    "noCarsMatch": "हमारे वर्तमान स्टॉक में कोई भी कार सक्रिय फ़िल्टर से मेल नहीं खाती है।",
    "resetFilters": "सभी फ़िल्टर रीसेट करें",
    "suggestedAlternative": "सुझाई गई वैकल्पिक कारें",
    "exploreAlternatives": "हमारे स्टॉक में अन्य लोकप्रिय कारों को देखें:",
    "viewFullSpecs": "पूर्ण विवरण देखें"
  },
  "ta": {
    "titleMain": "கார் வாங்குவதில் குழப்பமா?",
    "titleGradient": "AI மூலம் தீர்வு காணுங்கள்.",
    "subtitle": "நூற்றுக்கணக்கான விவரக்குறிப்புகளைப் பார்ப்பதைத் தவிர்க்கவும். உங்கள் வாழ்க்கை முறையைப் பற்றி எங்கள் உதவியாளரிடம் கூறுங்கள், எங்கள் ஷோரூமிலிருந்து உடனடி பரிந்துரைகளைப் பெறுங்கள்.",
    "startChat": "AI ஆலோசகருடன் பேசத் தொடங்குங்கள்",
    "refineSearch": "வடிகட்டுதல்",
    "clearAll": "அனைத்தையும் நீக்கு",
    "maxBudget": "அதிகபட்ச பட்ஜெட்",
    "anyBudget": "எந்த பட்ஜெட்டும்",
    "upToLakh": "₹{val} லட்சம் வரை",
    "technologyType": "தொழில்நுட்பம் / வகை",
    "allTech": "அனைத்து தொழில்நுட்பங்கள்",
    "regularIce": "வழக்கமான (ICE)",
    "strongHybrid": "ஸ்ட்ராங் ஹைப்ரிட்",
    "electricEv": "மின்சார கார் (EV)",
    "fuelType": "எரிபொருள் வகை",
    "allFuels": "அனைத்து எரிபொருள்கள்",
    "petrol": "பெட்ரோல்",
    "diesel": "டீசல்",
    "electric": "மின்சாரம்",
    "cng": "சிஎன்ஜி",
    "hybrid": "ஹைப்ரிட்",
    "range": "முழு எரிபொருள்/பேட்டரி வரம்பு",
    "anyRange": "எந்த வரம்பும்",
    "bodyStyle": "கார் வடிவம்",
    "allStyles": "அனைத்து வடிவங்கள்",
    "aiConsultantOutput": "AI ஆலோசகர் முடிவு",
    "personalizedRecs": "உங்களின் தனிப்பயனாக்கப்பட்ட பரிந்துரைகள்",
    "listenFullResponse": "முழு AI பதிலைக் கேளுங்கள்",
    "stopVoiceReader": "குரல் வாசிப்பை நிறுத்து",
    "aiVerdict": "AI முடிவு மற்றும் மதிப்பு",
    "clearRecs": "AI பரிந்துரைகளை அழி",
    "showroom": "ஷோரூம்",
    "browseCatalog": "கிடைக்கக்கூடிய பட்டியலை உலாவு",
    "quickFilter": "பிரபலமான பிராண்ட் மூலம் விரைவான வடிகட்டி:",
    "allBrands": "அனைத்து பிராண்டுகளும்",
    "outOfStock": "கட்டமைப்பு இருப்பு இல்லை",
    "noCarsMatch": "எங்கள் தற்போதைய இருப்பில் செயலில் உள்ள வடிப்பான்களுடன் எந்த கார்களும் பொருந்தவில்லை.",
    "resetFilters": "அனைத்து வடிப்பான்களையும் மீட்டமை",
    "suggestedAlternative": "பரிந்துரைக்கப்பட்ட மாற்று கார்கள்",
    "exploreAlternatives": "எங்கள் இருப்பில் உள்ள பிற பிரபலமான கார்களை ஆராயுங்கள்:",
    "viewFullSpecs": "முழு விவரக்குறிப்புகளைக் காண்க"
  },
  "te": {
    "titleMain": "కారు కొనడంలో అయోమయంగా ఉందా?",
    "titleGradient": "AI పరిష్కరిస్తుంది.",
    "subtitle": "వందలాది స్పెక్ షీట్లను చూడటం మానేయండి. మా సహాయకుడికి మీ జీవనశైలి గురించి చెప్పండి మరియు షోరూమ్ నుండి తక్షణ సిఫార్సులను పొందండి.",
    "startChat": "AI కన్సల్టెంట్తో మాట్లాడటం ప్రారంభించండి",
    "refineSearch": "ఫిల్టర్ చేయండి",
    "clearAll": "అన్నింటినీ క్లియర్ చేయి",
    "maxBudget": "గరిష్ట బడ్జెట్",
    "anyBudget": "ఏ బడ్జెట్ అయినా",
    "upToLakh": "₹{val} లక్షల వరకు",
    "technologyType": "సాంకేతికత / రకం",
    "allTech": "అన్ని సాంకేతికతలు",
    "regularIce": "సాధారణ (ICE)",
    "strongHybrid": "స్ట్రాంగ్ హైబ్రిడ్",
    "electricEv": "ఎలక్ట్రిక్ (EV)",
    "fuelType": "ఇంధనం రకం",
    "allFuels": "అన్ని ఇంధనాలు",
    "petrol": "పెట్రోల్",
    "diesel": "డీజిల్",
    "electric": "ఎలక్ట్రిక్",
    "cng": "సీఎన్జీ",
    "hybrid": "హైబ్రిడ్",
    "range": "పూర్తి ఇంధన/బ్యాటరీ పరిధి",
    "anyRange": "ఏ పరిధి అయినా",
    "bodyStyle": "బాడీ స్టైల్",
    "allStyles": "అన్ని స్టైల్స్",
    "aiConsultantOutput": "AI కన్సల్టెంట్ అవుట్పుట్",
    "personalizedRecs": "మీ వ్యక్తిగతీకరించిన సిఫార్సులు",
    "listenFullResponse": "పూర్తి AI సమాధానం వినండి",
    "stopVoiceReader": "వాయిస్ రీడర్ ఆపు",
    "aiVerdict": "AI తీర్పు & విలువ ప్రతిపాదన",
    "clearRecs": "AI సిఫార్సులను క్లియర్ చేయి",
    "showroom": "షోరూమ్",
    "browseCatalog": "అందుబాటులో ఉన్న కేటలాగ్ చూడండి",
    "quickFilter": "జనాదరణ పొందిన బ్రాండ్ ద్వారా ఫిల్టర్ చేయండి:",
    "allBrands": "అన్ని బ్రాండ్లు",
    "outOfStock": "ఈ కాన్ఫిగరేషన్ స్టాక్ లో లేదు",
    "noCarsMatch": "మా ప్రస్తుత ఇన్వెంటరీలో ఫిల్టర్లకు సరిపోయే కార్లు లేవు.",
    "resetFilters": "అన్ని ఫిల్టర్లను రీసెట్ చేయి",
    "suggestedAlternative": "సూచించబడిన ప్రత్యామ్నాయ కార్లు",
    "exploreAlternatives": "మా స్టాక్లోని ఇతర జనాదరణ పొందిన కార్లను అన్వేషించండి:",
    "viewFullSpecs": "పూర్తి స్పెసిఫికేషన్లు చూడండి"
  },
  "kn": {
    "titleMain": "ಕಾರ್ ಖರೀದಿಸಲು ಗೊಂದಲವೇ?",
    "titleGradient": "AI ಮೂಲಕ ಪರಿಹರಿಸಿ.",
    "subtitle": "ನೂರಾರು ಸ್ಪೆಕ್ ಶೀಟ್ಗಳನ್ನು ಓದುವುದನ್ನು ಬಿಟ್ಟುಬಿಡಿ. ನಮ್ಮ ಸಹಾಯಕರೊಂದಿಗೆ ನಿಮ್ಮ ಜೀವನಶೈಲಿ ಹಂಚಿಕೊಳ್ಳಿ ಮತ್ತು ಶೋರೂಮ್ನಿಂದ ತಕ್ಷಣದ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ.",
    "startChat": "AI ಸಲಹೆಗಾರರೊಂದಿಗೆ ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ",
    "refineSearch": "ಫಿಲ್ಟರ್ ಮಾಡಿ",
    "clearAll": "ಎಲ್ಲವನ್ನೂ ತೆರವುಗೊಳಿಸಿ",
    "maxBudget": "ಗರಿಷ್ಠ ಬಜೆಟ್",
    "anyBudget": "ಯಾವುದೇ ಬಜೆಟ್",
    "upToLakh": "₹{val} ಲಕ್ಷದವರೆಗೆ",
    "technologyType": "ತಂತ್ರಜ್ಞಾನ / ಪ್ರಕಾರ",
    "allTech": "ಎಲ್ಲಾ ತಂತ್ರಜ್ಞಾನಗಳು",
    "regularIce": "ಸಾಮಾನ್ಯ (ICE)",
    "strongHybrid": "ಸ್ಟ್ರಾಂಗ್ ಹೈಬ್ರಿಡ್",
    "electricEv": "ಎಲೆಕ್ಟ್ರಿಕ್ (EV)",
    "fuelType": "ಇಂಧನದ ಪ್ರಕಾರ",
    "allFuels": "ಎಲ್ಲಾ ಇಂಧನಗಳು",
    "petrol": "ಪೆಟ್ರೋಲ್",
    "diesel": "ಡೀಸೆಲ್",
    "electric": "ಎಲೆಕ್ಟ್ರಿಕ್",
    "cng": "ಸಿಎನ್ಜಿ",
    "hybrid": "ಹೈಬ್ರಿಡ್",
    "range": "ಪೂರ್ಣ ಇಂಧನ/ಬ್ಯಾಟರಿ ರೇಂಜ್",
    "anyRange": "ಯಾವುದೇ ರೇಂಜ್",
    "bodyStyle": "ಬಾಡಿ ಸ್ಟೈಲ್",
    "allStyles": "ಎಲ್ಲಾ ಸ್ಟೈಲ್ಸ್",
    "aiConsultantOutput": "AI ಸಲಹೆಗಾರರ ಫಲಿತಾಂಶ",
    "personalizedRecs": "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಶಿಫಾರಸುಗಳು",
    "listenFullResponse": "ಪೂರ್ಣ AI ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಆಲಿಸಿ",
    "stopVoiceReader": "ಧ್ವನಿ ನಿಲ್ಲಿಸಿ",
    "aiVerdict": "AI ತೀರ್ಪು ಮತ್ತು ಮೌಲ್ಯ ಪ್ರಸ್ತಾಪ",
    "clearRecs": "AI ಶಿಫಾರಸುಗಳನ್ನು ತೆರವುಗೊಳಿಸಿ",
    "showroom": "ಶೋರೂಮ್",
    "browseCatalog": "ಲಭ್ಯವಿರುವ ಕ್ಯಾಟಲಾಗ್ ವೀಕ್ಷಿಸಿ",
    "quickFilter": "ಜನಪ್ರಿಯ ಬ್ರ್ಯಾಂಡ್ ಮೂಲಕ ತ್ವರಿತ ಫಿಲ್ಟರ್:",
    "allBrands": "ಎಲ್ಲಾ ಬ್ರ್ಯಾಂಡ್ಗಳು",
    "outOfStock": "ಈ ಮಾದರಿ ಸ್ಟಾಕ್ನಲ್ಲಿ ಇಲ್ಲ",
    "noCarsMatch": "ನಮ್ಮ ಪ್ರಸ್ತುತ ಇನ್ವೆಂಟರಿಯಲ್ಲಿ ಯಾವುದೇ ಕಾರುಗಳು ಸಕ್ರಿಯ ಫಿಲ್ಟರ್ಗಳಿಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.",
    "resetFilters": "ಎಲ್ಲಾ ಫಿಲ್ಟರ್ಗಳನ್ನು ಮರುಹೊಂದಿಸಿ",
    "suggestedAlternative": "ಸೂಚಿಸಲಾದ ಪರ್ಯಾಯ ಕಾರುಗಳು",
    "exploreAlternatives": "ನಮ್ಮ ಸ್ಟಾಕ್ನಲ್ಲಿರುವ ಇತರ ಜನಪ್ರಿಯ ಕಾರುಗಳನ್ನು ಅನ್ವೇಷಿಸಿ:",
    "viewFullSpecs": "ಪೂರ್ಣ ವಿವರಗಳನ್ನು ವೀಕ್ಷಿಸಿ"
  },
  "bn": {
    "titleMain": "গাড়ি কেনা নিয়ে বিভ্রান্তি?",
    "titleGradient": "AI সমাধান করবে।",
    "subtitle": "শত শত স্পেক শীট দেখা বন্ধ করুন। আমাদের সহকারীকে আপনার লাইফস্টাইল সম্পর্কে বলুন এবং শোরুম থেকে তাত্ক্ষণিক সুপারিশ পান।",
    "startChat": "AI পরামর্শদাতার সাথে কথা বলুন",
    "refineSearch": "ফিল্টার করুন",
    "clearAll": "সব মুছুন",
    "maxBudget": "সর্বোচ্চ বাজেট",
    "anyBudget": "যেকোনো বাজেট",
    "upToLakh": "₹{val} লাখ পর্যন্ত",
    "technologyType": "প্রযুক্তি / প্রকার",
    "allTech": "সব প্রযুক্তি",
    "regularIce": "সাধারণ (ICE)",
    "strongHybrid": "স্ট্রং হাইব্রিড",
    "electricEv": "বৈদ্যুতিক (EV)",
    "fuelType": "জ্বালানির ধরন",
    "allFuels": "সব জ্বালানি",
    "petrol": "পেট্রোল",
    "diesel": "ডিজেল",
    "electric": "বৈদ্যুতিক",
    "cng": "সিএনজি",
    "hybrid": "হাইব্রিড",
    "range": "সম্পূর্ণ জ্বালানি/ব্যাটারি রেঞ্জ",
    "anyRange": "যেকোনো রেঞ্জ",
    "bodyStyle": "গাড়ির ধরন",
    "allStyles": "সব ধরন",
    "aiConsultantOutput": "AI পরামর্শদাতার ফলাফল",
    "personalizedRecs": "আপনার ব্যক্তিগতকৃত সুপারিশ",
    "listenFullResponse": "সম্পূর্ণ AI উত্তর শুনুন",
    "stopVoiceReader": "ভয়েস বন্ধ করুন",
    "aiVerdict": "AI রায় এবং মূল্যের প্রস্তাবনা",
    "clearRecs": "AI সুপারিশ মুছুন",
    "showroom": "শোরুম",
    "browseCatalog": "আমাদের শোরুম ক্যাটালগ দেখুন",
    "quickFilter": "জনপ্রিয় ব্র্যান্ড অনুযায়ী ফিল্টার করুন:",
    "allBrands": "সব ব্র্যান্ড",
    "outOfStock": "এই কনফিগারেশনটি স্টকে নেই",
    "noCarsMatch": "আমাদের বর্তমান ইনভেন্টরিতে কোনো গাড়ি আপনার ফিল্টারের সাথে মেলেনি।",
    "resetFilters": "সব ফিল্টার রিসেট করুন",
    "suggestedAlternative": "প্রস্তাবিত বিকল্প গাড়ি",
    "exploreAlternatives": "আমাদের স্টকে থাকা অন্যান্য জনপ্রিয় গাড়ি দেখুন:",
    "viewFullSpecs": "সম্পূর্ণ স্পেসিফিকেশন দেখুন"
  }
};

const SPEC_TRANSLATIONS = {
  "hi": {
    "Petrol": "पेट्रोल",
    "Diesel": "डीजल",
    "Electric": "इलेक्ट्रिक",
    "CNG": "सीएनजी",
    "Hybrid": "हाइब्रिड",
    "Automatic": "ऑटोमेटिक",
    "Manual": "मैनुअल",
    "SUV": "एसयूवी",
    "Hatchback": "हैचबैक",
    "Sedan": "सेडान",
    "Star": "स्टार",
    "Seater": "सीटर"
  },
  "ta": {
    "Petrol": "பெட்ரோல்",
    "Diesel": "டீசல்",
    "Electric": "மின்சாரம்",
    "CNG": "சிஎன்ஜி",
    "Hybrid": "ஹைப்ரிட்",
    "Automatic": "ஆட்டோமேட்டிக்",
    "Manual": "மேனுவல்",
    "SUV": "எஸ்யூவி",
    "Hatchback": "ஹேட்ச்பேக்",
    "Sedan": "செடான்",
    "Star": "நட்சத்திரம்",
    "Seater": "இருக்கைகள்"
  },
  "te": {
    "Petrol": "పెట్రోల్",
    "Diesel": "డీజిల్",
    "Electric": "ఎలక్ట్రిక్",
    "CNG": "సీఎన్జీ",
    "Hybrid": "హైబ్రిడ్",
    "Automatic": "ఆటోమేటిక్",
    "Manual": "మాన్యువల్",
    "SUV": "ఎస్యూవీ",
    "Hatchback": "హ్యాచ్బ్యాక్",
    "Sedan": "సెడాన్",
    "Star": "స్టార్",
    "Seater": "సీట్లు"
  },
  "kn": {
    "Petrol": "ಪೆಟ್ರೋಲ್",
    "Diesel": "ಡೀಸೆಲ್",
    "Electric": "ಎಲೆಕ್ಟ್ರಿಕ್",
    "CNG": "ಸಿಎನ್ಜಿ",
    "Hybrid": "ಹೈಬ್ರಿಡ್",
    "Automatic": "ಆಟೋಮ್ಯಾಟಿಕ್",
    "Manual": "ಮ್ಯಾನುವಲ್",
    "SUV": "ಎಸ್ಯುವಿ",
    "Hatchback": "ಹ್ಯಾಚ್ಬ್ಯಾಕ್",
    "Sedan": "ಸೆಡಾನ್",
    "Star": "ಸ್ಟಾರ್",
    "Seater": "ಸೀಟರ್"
  },
  "bn": {
    "Petrol": "পেট্রোল",
    "Diesel": "ডিজেল",
    "Electric": "বৈদ্যুতিক",
    "CNG": "সিএনজি",
    "Hybrid": "হাইব্রিড",
    "Automatic": "স্বয়ংক্রিয় (অটোমেটিক)",
    "Manual": "ম্যানুয়াল",
    "SUV": "এসইউভি",
    "Hatchback": "হ্যাচব্যাক",
    "Sedan": "সেডান",
    "Star": "স্টার",
    "Seater": "আসন"
  }
};

const translateSpec = (value, lang) => {
  if (!value) return '';
  if (lang === 'en' || !SPEC_TRANSLATIONS[lang]) return value;
  let translated = value;
  Object.keys(SPEC_TRANSLATIONS[lang]).forEach(key => {
    const regex = new RegExp(key, 'gi');
    translated = translated.replace(regex, SPEC_TRANSLATIONS[lang][key]);
  });
  return translated;
};

export default function Home() {
  const [allCars, setAllCars] = useState([]);
  const [showroomCars, setShowroomCars] = useState([]);
  const [aiResponse, setAiResponse] = useState(null);
  const [selectedCar, setSelectedCar] = useState(null);
  const [loadingShowroom, setLoadingShowroom] = useState(true);
  const [databaseSeeded, setDatabaseSeeded] = useState(false);

  // Theme & Accessibility States
  const [theme, setTheme] = useState('light'); // default to Cardekho light theme
  const [largeText, setLargeText] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(true);

  // Regional Language and AI Voice States
  const [language, setLanguage] = useState('en');
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState('');
  const [isClient, setIsClient] = useState(false);

  // Brand Quick Filter
  const [selectedBrandFilter, setSelectedBrandFilter] = useState('All');

  // Filters
  const [filterBodyType, setFilterBodyType] = useState('All');
  const [filterFuel, setFilterFuel] = useState('All');
  const [filterMaxPrice, setFilterMaxPrice] = useState(50); // default max 50 Lakhs
  const [filterCarType, setFilterCarType] = useState('All');
  const [filterFuelRange, setFilterFuelRange] = useState('All');

  // Set isClient flag on mount
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
  }, []);

  // Sync theme class to body
  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, [theme]);

  // Sync large-text class to body
  useEffect(() => {
    if (largeText) {
      document.body.classList.add('large-text');
    } else {
      document.body.classList.remove('large-text');
    }
  }, [largeText]);

  // Sync available synthesis voices to selected language
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const getLangLocaleCode = (lang) => {
        switch (lang) {
          case 'hi': return 'hi-IN';
          case 'ta': return 'ta-IN';
          case 'te': return 'te-IN';
          case 'bn': return 'bn-IN';
          default: return 'en-IN';
        }
      };

      const updateVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        setVoices(availableVoices);
        
        const langCode = getLangLocaleCode(language);
        const matched = availableVoices.find(v => v.lang.toLowerCase().startsWith(langCode.toLowerCase()));
        if (matched) {
          setSelectedVoice(matched.name);
        } else {
          const defaultVoice = availableVoices.find(v => v.default) || availableVoices[0];
          setSelectedVoice(defaultVoice ? defaultVoice.name : '');
        }
      };

      updateVoices();
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, [language]);

  // Cancel speech on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggleSpeech = (textToSpeak) => {
    if ('speechSynthesis' in window) {
      if (speaking) {
        window.speechSynthesis.cancel();
        setSpeaking(false);
      } else {
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        if (selectedVoice) {
          const voiceObj = window.speechSynthesis.getVoices().find(v => v.name === selectedVoice);
          if (voiceObj) utterance.voice = voiceObj;
        }
        utterance.onend = () => setSpeaking(false);
        utterance.onerror = () => setSpeaking(false);
        setSpeaking(true);
        window.speechSynthesis.speak(utterance);
      }
    } else {
      alert("Text-to-Speech is not supported in this browser.");
    }
  };

  // Translation helper function
  const t = (key, replacements = {}) => {
    const translation = TRANSLATIONS[language]?.[key] || TRANSLATIONS['en']?.[key] || key;
    let text = translation;
    Object.keys(replacements).forEach(k => {
      text = text.replace(`{${k}}`, replacements[k]);
    });
    return text;
  };

  const fetchShowroom = async () => {
    setLoadingShowroom(true);
    try {
      const res = await fetch('/api/cars');
      const json = await res.json();
      if (json.success) {
        setAllCars(json.data);
        setShowroomCars(json.data);
        setDatabaseSeeded(true);
      }
    } catch (err) {
      console.error('Error fetching catalog:', err);
    } finally {
      setLoadingShowroom(false);
    }
  };

  // Load showroom cars on mount
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchShowroom();
  }, []);

  const handleRecommendationReceived = (data) => {
    setAiResponse(data);
    // Smooth scroll down to recommendations
    setTimeout(() => {
      const target = document.getElementById('recommendations-section');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  // Filter logic for general showroom
  useEffect(() => {
    let filtered = [...allCars];

    // Brand Quick Filter
    if (selectedBrandFilter !== 'All') {
      filtered = filtered.filter(car => car.brand.toLowerCase() === selectedBrandFilter.toLowerCase());
    }

    // Body Style Filter
    if (filterBodyType !== 'All') {
      filtered = filtered.filter(car => car.bodyType.toLowerCase() === filterBodyType.toLowerCase());
    }

    // Fuel Type Filter
    if (filterFuel !== 'All') {
      filtered = filtered.filter(car => car.fuelType.toLowerCase() === filterFuel.toLowerCase());
    }

    // Car Type / Tech Filter (Regular, Hybrid, Electric)
    if (filterCarType !== 'All') {
      filtered = filtered.filter(car => car.carType && car.carType.toLowerCase() === filterCarType.toLowerCase());
    }

    // Price Slider Filter (Max budget in Lakhs)
    if (filterMaxPrice !== 50) {
      filtered = filtered.filter(car => car.numericPriceMin <= filterMaxPrice * 100000);
    }

    // Fuel Range filter (min range in km)
    if (filterFuelRange !== 'All') {
      const minRange = parseInt(filterFuelRange, 10);
      filtered = filtered.filter(car => car.fuelRange && car.fuelRange >= minRange);
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShowroomCars(filtered);
  }, [filterBodyType, filterFuel, filterCarType, filterMaxPrice, filterFuelRange, selectedBrandFilter, allCars]);

  const clearAllFilters = () => {
    setFilterBodyType('All');
    setFilterFuel('All');
    setFilterMaxPrice(50);
    setFilterCarType('All');
    setFilterFuelRange('All');
    setSelectedBrandFilter('All');
  };

  const resetRecommendations = () => {
    setAiResponse(null);
  };

  const bodyTypes = ['All', 'SUV', 'Hatchback', 'Sedan'];
  const fuelTypes = ['All', 'Petrol', 'Diesel', 'Electric', 'CNG'];

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="logo-container">
          <div className="logo-icon">CD</div>
          <h1 className="logo-text">CarDekho<span>.com</span></h1>
        </div>

        {/* Accessibility & Language Selectors */}
        <div className="accessibility-toolbar" style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          {/* Language Selector */}
          <div className="select-container" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)' }}>Language:</span>
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              className="acc-select"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                borderRadius: '8px',
                padding: '0.4rem 0.8rem',
                fontSize: '0.85rem',
                fontWeight: '500',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="te">తెలుగు (Telugu)</option>
              <option value="bn">বাংলা (Bengali)</option>
            </select>
          </div>

          {/* AI Voice Selector */}
          {isClient && 'speechSynthesis' in window && voices.length > 0 && (
            <div className="select-container" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)' }}>AI Voice:</span>
              <select 
                value={selectedVoice} 
                onChange={(e) => setSelectedVoice(e.target.value)}
                className="acc-select"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  borderRadius: '8px',
                  padding: '0.4rem 0.8rem',
                  fontSize: '0.85rem',
                  fontWeight: '500',
                  maxWidth: '200px',
                  cursor: 'pointer',
                  outline: 'none'
                }}
              >
                {voices.map((v) => (
                  <option key={v.name} value={v.name}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </div>
          )}

          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="acc-toggle-btn"
            title="Switch Theme"
          >
            {theme === 'light' ? 'Dark Theme' : 'Light Theme'}
          </button>

          <button
            onClick={() => setLargeText(!largeText)}
            className="acc-toggle-btn"
            title="Toggle Larger Text Size"
          >
            {largeText ? 'Normal Text Size' : 'Large Text Size'}
          </button>
        </div>
      </header>

      <div className="page-split-layout">
        {/* Left Column: Persistent Sidebar Filters */}
        <aside className="showroom-sidebar page-sidebar">
          <div className="sidebar-header">
            <h3>{t('refineSearch')}</h3>
            <button onClick={clearAllFilters} className="clear-all-btn">
              {t('clearAll')}
            </button>
          </div>

          {/* Price Range Slider Filter */}
          <div className="filter-section">
            <h4 className="filter-title">{t('maxBudget')}</h4>
            <div className="price-slider-container">
              <input
                type="range"
                min="3"
                max="50"
                step="1"
                value={filterMaxPrice}
                onChange={(e) => setFilterMaxPrice(parseInt(e.target.value, 10))}
                className="price-slider"
              />
              <div className="price-slider-info">
                <span className="price-slider-value">
                  {filterMaxPrice === 50 ? t('anyBudget') : t('upToLakh', { val: filterMaxPrice })}
                </span>
              </div>
              <div className="price-slider-limits">
                <span>₹3L</span>
                <span>₹50L</span>
              </div>
            </div>
          </div>

          {/* Car Technology (Car Type) */}
          <div className="filter-section">
            <h4 className="filter-title">{t('technologyType')}</h4>
            <div className="filter-options">
              <label className="sidebar-option">
                <input
                  type="radio"
                  name="carType"
                  checked={filterCarType === 'All'}
                  onChange={() => setFilterCarType('All')}
                />
                <span>{t('allTech')}</span>
              </label>
              <label className="sidebar-option">
                <input
                  type="radio"
                  name="carType"
                  checked={filterCarType === 'Regular'}
                  onChange={() => setFilterCarType('Regular')}
                />
                <span>{t('regularIce')}</span>
              </label>
              <label className="sidebar-option">
                <input
                  type="radio"
                  name="carType"
                  checked={filterCarType === 'Hybrid'}
                  onChange={() => setFilterCarType('Hybrid')}
                />
                <span>{t('strongHybrid')}</span>
              </label>
              <label className="sidebar-option">
                <input
                  type="radio"
                  name="carType"
                  checked={filterCarType === 'Electric'}
                  onChange={() => setFilterCarType('Electric')}
                />
                <span>{t('electricEv')}</span>
              </label>
            </div>
          </div>

          {/* Fuel Type Filter */}
          <div className="filter-section">
            <h4 className="filter-title">{t('fuelType')}</h4>
            <div className="filter-options">
              <label className="sidebar-option">
                <input
                  type="radio"
                  name="fuelType"
                  checked={filterFuel === 'All'}
                  onChange={() => setFilterFuel('All')}
                />
                <span>{t('allFuels')}</span>
              </label>
              <label className="sidebar-option">
                <input
                  type="radio"
                  name="fuelType"
                  checked={filterFuel === 'Petrol'}
                  onChange={() => setFilterFuel('Petrol')}
                />
                <span>{t('petrol')}</span>
              </label>
              <label className="sidebar-option">
                <input
                  type="radio"
                  name="fuelType"
                  checked={filterFuel === 'Diesel'}
                  onChange={() => setFilterFuel('Diesel')}
                />
                <span>{t('diesel')}</span>
              </label>
              <label className="sidebar-option">
                <input
                  type="radio"
                  name="fuelType"
                  checked={filterFuel === 'Electric'}
                  onChange={() => setFilterFuel('Electric')}
                />
                <span>{t('electric')}</span>
              </label>
              <label className="sidebar-option">
                <input
                  type="radio"
                  name="fuelType"
                  checked={filterFuel === 'CNG'}
                  onChange={() => setFilterFuel('CNG')}
                />
                <span>{t('cng')}</span>
              </label>
              <label className="sidebar-option">
                <input
                  type="radio"
                  name="fuelType"
                  checked={filterFuel === 'Hybrid'}
                  onChange={() => setFilterFuel('Hybrid')}
                />
                <span>{t('hybrid')}</span>
              </label>
            </div>
          </div>

          {/* Driving Range Filter */}
          <div className="filter-section">
            <h4 className="filter-title">{t('range')}</h4>
            <div className="filter-options">
              <label className="sidebar-option">
                <input
                  type="radio"
                  name="fuelRange"
                  checked={filterFuelRange === 'All'}
                  onChange={() => setFilterFuelRange('All')}
                />
                <span>{t('anyRange')}</span>
              </label>
              <label className="sidebar-option">
                <input
                  type="radio"
                  name="fuelRange"
                  checked={filterFuelRange === '300'}
                  onChange={() => setFilterFuelRange('300')}
                />
                <span>300+ km</span>
              </label>
              <label className="sidebar-option">
                <input
                  type="radio"
                  name="fuelRange"
                  checked={filterFuelRange === '500'}
                  onChange={() => setFilterFuelRange('500')}
                />
                <span>500+ km</span>
              </label>
              <label className="sidebar-option">
                <input
                  type="radio"
                  name="fuelRange"
                  checked={filterFuelRange === '700'}
                  onChange={() => setFilterFuelRange('700')}
                />
                <span>700+ km</span>
              </label>
              <label className="sidebar-option">
                <input
                  type="radio"
                  name="fuelRange"
                  checked={filterFuelRange === '1000'}
                  onChange={() => setFilterFuelRange('1000')}
                />
                <span>1000+ km</span>
              </label>
            </div>
          </div>

          {/* Body Type Filter */}
          <div className="filter-section">
            <h4 className="filter-title">{t('bodyStyle')}</h4>
            <div className="filter-options">
              {bodyTypes.map((type) => (
                <label key={type} className="sidebar-option">
                  <input
                    type="radio"
                    name="bodyStyle"
                    checked={filterBodyType === type}
                    onChange={() => setFilterBodyType(type)}
                  />
                  <span>{type === 'All' ? t('allStyles') : type}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Column: Main Content Area */}
        <div className="main-dashboard-content">
          <main>
            {/* Main hero */}
            <section className="hero-section">
              <h1>{t('titleMain')} <span className="gradient-text">{t('titleGradient')}</span></h1>
              <p className="hero-subtitle">
                {t('subtitle')}
              </p>
              <div style={{ marginTop: '1.5rem' }}>
                <button
                  onClick={() => setIsChatOpen(true)}
                  className="hero-cta-btn"
                >
                  {t('startChat')}
                </button>
              </div>
            </section>

            {/* AI Assistant query console (Floating Chatbot Widget) */}
            <AISearch
              onRecommendationReceived={handleRecommendationReceived}
              isChatOpen={isChatOpen}
              setIsChatOpen={setIsChatOpen}
              language={language}
            />

            {/* AI Recommendation display */}
            {aiResponse && (
              <section id="recommendations-section" className="recommendation-results-container">
                <div className="section-tag">{t('aiConsultantOutput')}</div>
                <h2 className="section-title">{t('personalizedRecs')}</h2>

                <div className="ai-advisor-response" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <p>{aiResponse.explanation}</p>
                  <div>
                    <button
                      onClick={() => handleToggleSpeech(`${aiResponse.explanation}. The AI verdict is: ${aiResponse.verdict || ''}`)}
                      className="speak-btn-main"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: speaking ? 'var(--error)' : 'var(--primary)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '0.5rem 1rem',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.15)'
                      }}
                    >
                      {speaking ? t('stopVoiceReader') : t('listenFullResponse')}
                    </button>
                  </div>
                </div>

                {aiResponse.verdict && (
                  <div className="ai-verdict-card">
                    <div className="verdict-tag">{t('aiVerdict')}</div>
                    <div className="verdict-content">
                      <div className="verdict-icon-container">
                        <svg className="verdict-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '24px', height: '24px', color: 'var(--primary)' }}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                      <div className="verdict-text-wrapper">
                        <p className="verdict-text">{aiResponse.verdict}</p>
                      </div>
                    </div>
                  </div>
                )}

                {aiResponse.recommendations && aiResponse.recommendations.length > 0 && (
                  <div className="cars-grid">
                    {aiResponse.recommendations.map((rec, index) => (
                      <CarCard
                        key={index}
                        car={rec.car}
                        isRecommended={true}
                        matchScore={rec.matchScore}
                        aiReason={rec.reason}
                        onSelect={setSelectedCar}
                        language={language}
                        selectedVoiceName={selectedVoice}
                      />
                    ))}
                  </div>
                )}

                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                  <button
                    onClick={resetRecommendations}
                    className="view-details-btn"
                    style={{ width: 'auto', padding: '0.6rem 1.5rem', background: 'transparent' }}
                  >
                    {t('clearRecs')}
                  </button>
                </div>
              </section>
            )}

            {/* Showroom Catalog Section */}
            <section className="showroom-section">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <div className="section-tag" style={{ background: 'rgba(0, 242, 254, 0.05)', color: 'var(--secondary)', border: '1px solid rgba(0, 242, 254, 0.15)' }}>{t('showroom')}</div>
                  <h2 className="section-title" style={{ marginBottom: 0 }}>{t('browseCatalog')}</h2>
                </div>
              </div>

              {/* Popular Brands Quick Filter Bar (CarDekho Style) */}
              <div className="popular-brands-bar" style={{ marginBottom: '2rem' }}>
                <span className="popular-brands-label" style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: '600', marginBottom: '0.75rem' }}>{t('quickFilter')}</span>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  {['All', 'Maruti Suzuki', 'Tata', 'Hyundai', 'Mahindra', 'Honda', 'Toyota'].map(brand => (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrandFilter(brand)}
                      className={`brand-pill-btn ${selectedBrandFilter === brand ? 'active' : ''}`}
                      style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '9999px',
                        border: '1px solid var(--border-color)',
                        background: selectedBrandFilter === brand ? 'var(--primary)' : 'rgba(255,255,255,0.03)',
                        color: selectedBrandFilter === brand ? '#ffffff' : 'var(--text-primary)',
                        cursor: 'pointer',
                        fontWeight: '500',
                        fontSize: '0.85rem',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {brand === 'All' ? t('allBrands') : brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Results Grid */}
              <div className="showroom-content-grid-wrapper">
                {showroomCars.length > 0 ? (
                  <div className="cars-grid">
                    {showroomCars.map((car, index) => (
                      <CarCard
                        key={car._id || index}
                        car={car}
                        isRecommended={false}
                        onSelect={setSelectedCar}
                        language={language}
                        selectedVoiceName={selectedVoice}
                      />
                    ))}
                  </div>
                ) : loadingShowroom ? (
                  <div style={{ padding: '6rem 0' }}></div>
                ) : (
                  <div style={{ width: '100%' }}>
                    <div style={{ textAlign: 'center', padding: '4rem 2rem', border: '1px dashed var(--border-color)', borderRadius: '12px', marginBottom: '2.5rem' }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '48px', height: '48px', color: 'var(--warning)', margin: '0 auto 1.5rem', display: 'block' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <h3 style={{ color: 'var(--warning)', fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem' }}>{t('outOfStock')}</h3>
                      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1rem' }}>{t('noCarsMatch')}</p>
                      <button
                        onClick={clearAllFilters}
                        className="view-details-btn"
                        style={{ width: 'auto', padding: '0.6rem 1.5rem' }}
                      >
                        {t('resetFilters')}
                      </button>
                    </div>

                    <div>
                      <div className="section-tag" style={{ background: 'rgba(0, 242, 254, 0.05)', color: 'var(--secondary)', border: '1px solid rgba(0, 242, 254, 0.15)', marginBottom: '1.25rem' }}>
                        {t('suggestedAlternative')}
                      </div>
                      <h3 className="section-title" style={{ fontSize: '1.3rem', marginBottom: '1.5rem' }}>{t('exploreAlternatives')}</h3>
                      <div className="cars-grid">
                        {allCars.slice(0, 3).map((car, index) => (
                          <CarCard
                            key={car._id || index}
                            car={car}
                            isRecommended={false}
                            onSelect={setSelectedCar}
                            language={language}
                            selectedVoiceName={selectedVoice}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>
          </main>

          {/* Footer */}
          <footer style={{ marginTop: '5rem', padding: '2rem 0 1rem', borderTop: '1px solid var(--border-color)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            <p>© 2026 CarDekho. Build for evaluation purposes.</p>
          </footer>
        </div>
      </div>

      {/* Specification Details Modal */}
      {selectedCar && (
        <CarDetailsModal
          car={selectedCar}
          onClose={() => setSelectedCar(null)}
          language={language}
        />
      )}
    </div>
  );
}

import { CarRepository } from '@/repositories/CarRepository';
import groqClient from '@/lib/groq';
import { MOCK_TRANSLATIONS } from '@/utils/mockTranslations';

export class CarRecommendationService {
  static async generateRecommendations(userQuery, language = 'en') {
    if (!userQuery) {
      throw new Error('Query is required');
    }

    // 1. Fetch available cars from DB
    const cars = await CarRepository.getAvailableCarsWithSeedFallback();

    // Prepare car list data to send to Groq
    const carListStr = cars.map(c => 
      `Name: ${c.name}, Brand: ${c.brand}, Body: ${c.bodyType}, Fuel: ${c.fuelType}, Transmission: ${c.transmission}, Price: ${c.price}, Mileage: ${c.mileage}, Safety: ${c.safetyRating}, Seats: ${c.seats}`
    ).join('\n---\n');

    const apiKey = process.env.GROQ_API_KEY;
    
    // Attempt Groq API call
    if (apiKey && apiKey !== 'mock-key') {
      try {
        const langName = this.getLanguageName(language);
        const systemPrompt = this.buildSystemPrompt(carListStr, langName);

        const chatCompletion = await groqClient.chat.completions.create({
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: `My dilemma/query: "${userQuery}"` }
          ],
          model: 'llama-3.1-8b-instant',
          temperature: 0.2,
          max_tokens: 1000,
          response_format: { type: "json_object" }
        });

        const content = chatCompletion.choices[0]?.message?.content;
        const result = JSON.parse(content);
        
        // Match recommendations back to DB objects
        const enrichedRecommendations = result.recommendations.map(rec => {
          const matchedCar = cars.find(c => c.name.toLowerCase() === rec.carName.toLowerCase() || c.name.toLowerCase().includes(rec.carName.toLowerCase()));
          return {
            ...rec,
            car: matchedCar || null
          };
        }).filter(r => r.car !== null);

        return {
          explanation: result.explanation,
          verdict: result.verdict,
          recommendations: enrichedRecommendations,
          isMock: false
        };
      } catch (groqError) {
        console.error('Groq API Error, falling back to mock recommendation system:', groqError);
      }
    }

    // 2. Fallback Mock Generation
    return this.generateMockRecommendations(userQuery, language, cars);
  }

  static getLanguageName(language) {
    const langMap = {
      hi: 'Hindi (हिंदी)',
      ta: 'Tamil (தமிழ்)',
      te: 'Telugu (తెలుగు)',
      bn: 'Bengali (বাংলা)',
      en: 'English'
    };
    return langMap[language] || 'English';
  }

  static buildSystemPrompt(carListStr, langName) {
    return `You are a professional car consultant at CarDekho.com. 
Your job is to resolve the user's confusion about buying a car by analyzing their needs and recommending the most suitable cars from our inventory.

Here is our available inventory:
${carListStr}

Evaluate the user's message. Identify their budget, seating requirements, primary usage (city, highway, rough roads), fuel preferences, and key desires (mileage, safety, features).
Recommend the top 2 or 3 cars from our inventory that fit their profile.

CRITICAL LANGUAGE INSTRUCTION:
You MUST write all textual fields ('explanation', 'verdict', and the recommendation 'reason') in the requested language.
The requested language is: ${langName}.
Do not write them in English if a regional language is requested. Use the actual script, character set, and vocabulary of the requested language (e.g. write in Devnagari script for Hindi, Tamil script for Tamil, etc.).

CRITICAL INSTRUCTION FOR UNAVAILABLE BRANDS:
If the user asks for a specific luxury brand or model that we do NOT have in our inventory (e.g. BMW, Mercedes, Audi, Range Rover, Land Rover, Jaguar), you MUST:
1. Explain in the 'explanation' field that we do not currently stock that brand in our showroom.
2. Recommend the best premium alternative cars from our inventory (such as Skoda Superb, Toyota Camry Hybrid, BYD Seal, or Toyota Fortuner) that match their budget and requirements.
3. In the 'recommendations' array, return ONLY cars from our inventory. Do NOT return car names that are not in the provided inventory.

You MUST respond strictly with a JSON object. Do not include any markdown formatting wrappers (like \`\`\`json) or other text, just the raw JSON. The format must be:
{
  "explanation": "A friendly, expert summary addressing their query and proposing premium substitutes from our catalog in the requested language.",
  "verdict": "A brief, bulleted 1-2 sentence core reason of WHY the customer needs to buy the recommended car type based on their lifestyle in the requested language.",
  "recommendations": [
    {
      "carName": "Exact Car Name from Inventory",
      "matchScore": 95,
      "reason": "Personalized reason explaining exactly how this car fits their specific lifestyle/budget in the requested language."
    }
  ]
}`;
  }

  static generateMockRecommendations(userQuery, language, cars) {
    const lowercaseQuery = userQuery.toLowerCase();
    let explanation = "";
    let verdict = "";
    let recommendedCarNames = [];
    let reasons = {};

    const unavailableBrands = ['bmw', 'mercedes', 'audi', 'jaguar', 'lexus', 'volvo', 'porsche', 'land rover', 'range rover'];
    const requestedBrand = unavailableBrands.find(brand => lowercaseQuery.includes(brand));
    
    // Ensure English fallback translation exists in mock object
    const englishFallback = {
      brand_exp: "We currently do not stock that brand in our showroom database. However, we highly recommend these premium alternatives:",
      brand_verdict: "Get the Skoda Superb or Camry Hybrid for premium executive ride comfort and luxury specs.",
      brand_reasons: {
        "Skoda Superb": "An exceptional executive luxury sedan featuring massive legroom and high-end European ride dynamics.",
        "Toyota Camry Hybrid": "The gold standard of executive sedans, featuring reclining rear seats and silent hybrid efficiency.",
        "BYD Seal": "An ultra-premium electric sedan with sports car acceleration and high-end luxury styling."
      },
      ev_exp: "Since you are considering low running costs and clean mobility for city commutes, a modern Electric Vehicle (EV) is highly recommended.",
      ev_verdict: "Choose an EV to drop your running costs to just ₹1 per km and completely eliminate gear-shift fatigue in heavy city traffic.",
      ev_reasons: {
        "Tata Tiago EV": "It fits your criteria perfectly as an affordable, zero-emission city hatchback with a healthy range of 315 km."
      },
      family_exp: "For larger families, an SUV or MPV with high cabin space and 7 seats is highly recommended.",
      family_verdict: "Go for a 7-seater SUV or MPV to ensure full passenger comfort, proper third-row space, and ample cargo volume for family road trips.",
      family_reasons: {
        "Mahindra XUV700": "Excellent for premium road trips, safety (5-star rating), and features ADAS to protect your family.",
        "Maruti Suzuki Ertiga": "The perfect budget-friendly 7-seater with factory-fitted CNG to keep running costs extremely low."
      },
      commute_exp: "For daily commutes where fuel efficiency and budget are the primary concerns, a premium hatchback or compact sedan with petrol/CNG is the ideal path.",
      commute_verdict: "Opt for a highly fuel-efficient CNG or Petrol hatchback to keep daily operating costs under ₹2.5 per km.",
      commute_reasons: {
        "Maruti Suzuki Swift": "It returns an outstanding 24.8 kmpl mileage, has low maintenance, and is incredibly easy to park and maneuver.",
        "Tata Tiago EV": "If your commute is purely urban, going electric drops your running cost to nearly ₹1 per km, saving significant fuel costs."
      },
      safety_exp: "When highway traveling and safety are paramount, look for vehicles built on robust platforms boasting high crash-test ratings (4 or 5 Stars).",
      safety_verdict: "Select a 5-star GNCAP vehicle to ensure high crash-safety protection for your highway journeys.",
      safety_reasons: {
        "Tata Nexon": "Boasts a legendary 5-star GNCAP safety rating with robust side protection, making it highly secure for family highway trips.",
        "Honda City": "An executive sedan with 5-star safety, exceptional stability, and smooth power delivery at highway cruising speeds.",
        "Mahindra XUV700": "Offers a solid cabin shield along with radar-based Advanced Driver Assistance Systems (ADAS) like emergency braking."
      },
      default_exp: "Based on general preferences, a sub-compact SUV like the Tata Nexon is highly recommended.",
      default_verdict: "Get a sub-compact SUV like the Nexon to combine city ease with high ground clearance (200mm+) and safety.",
      default_reasons: {
        "Tata Nexon": "Perfect blend of safety, compact size for city streets, and turbo petrol/diesel punch.",
        "Hyundai Creta": "The benchmark midsize SUV offering luxurious features, a panoramic sunroof, and a smooth automatic drive."
      }
    };

    const trans = MOCK_TRANSLATIONS[language] || englishFallback;

    if (requestedBrand) {
      explanation = trans.brand_exp || trans.brand_explanation;
      verdict = trans.brand_verdict;
      recommendedCarNames = ["Skoda Superb", "Toyota Camry Hybrid", "BYD Seal"];
      reasons = trans.brand_reasons;
    } else if (lowercaseQuery.includes('electric') || lowercaseQuery.includes('ev') || lowercaseQuery.includes('charging') || lowercaseQuery.includes('battery')) {
      explanation = trans.ev_exp;
      verdict = trans.ev_verdict;
      recommendedCarNames = ["Tata Tiago EV"];
      reasons = trans.ev_reasons;
    } else if (lowercaseQuery.includes('family') || lowercaseQuery.includes('7 seat') || lowercaseQuery.includes('7seater') || lowercaseQuery.includes('kids') || lowercaseQuery.includes('parents')) {
      explanation = trans.family_exp;
      verdict = trans.family_verdict;
      recommendedCarNames = ["Mahindra XUV700", "Maruti Suzuki Ertiga"];
      reasons = trans.family_reasons;
    } else if (lowercaseQuery.includes('mileage') || lowercaseQuery.includes('efficient') || lowercaseQuery.includes('commute') || lowercaseQuery.includes('daily') || lowercaseQuery.includes('budget')) {
      explanation = trans.commute_exp;
      verdict = trans.commute_verdict;
      recommendedCarNames = ["Maruti Suzuki Swift", "Tata Tiago EV"];
      reasons = trans.commute_reasons;
    } else if (lowercaseQuery.includes('safety') || lowercaseQuery.includes('safe') || lowercaseQuery.includes('highway') || lowercaseQuery.includes('crash')) {
      explanation = trans.safety_exp;
      verdict = trans.safety_verdict;
      recommendedCarNames = ["Tata Nexon", "Honda City", "Mahindra XUV700"];
      reasons = trans.safety_reasons;
    } else {
      explanation = trans.default_exp;
      verdict = trans.default_verdict;
      recommendedCarNames = ["Tata Nexon", "Hyundai Creta"];
      reasons = trans.default_reasons;
    }

    const filteredRecommendations = recommendedCarNames.map(name => {
      const matchedCar = cars.find(c => c.name === name);
      if (!matchedCar) return null;
      return {
        carName: name,
        matchScore: Math.floor(Math.random() * 15) + 85,
        reason: reasons[name] || (language === 'hi' ? "आपकी पसंद के अनुकूल है।" : language === 'ta' ? "உங்கள் விருப்பத்திற்கு பொருந்துகிறது." : language === 'te' ? "మీ ప్రాధాన్యతలకు సరిపోతుంది." : language === 'bn' ? "আপনার পছন্দসই বৈশিষ্ট্যের সাথে মেলে।" : "Matches your preferences for space, utility, and fuel efficiency."),
        car: matchedCar
      };
    }).filter(r => r !== null);

    return {
      explanation,
      verdict,
      recommendations: filteredRecommendations,
      isMock: true
    };
  }
}

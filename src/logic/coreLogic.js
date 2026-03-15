/**
 * coreLogic.js
 * Migrated from Iteration 0 core.js
 * Now acts as a pure utility module mapped to accommodate Iteration 6 secondary attributes.
 */

export function calculateAatralScore(attributes) {
    // Attributes expected to be 1-10 scale
    const { mood, physical, emotional, social } = attributes;
    
    // Simple weightage algorithm
    const score = (mood * 3) + (emotional * 3) + (physical * 2) + (social * 2);
    // Max score is 100, Min score is 10.
    return Math.round(score);
}

export function analyzeStateAndPropensity(score, thoughtDump, secondaryData = null) {
    let state = "Neutral";
    let propensity = "Stable";
    
    // Very basic keyword mock analysis
    const lowerThoughts = thoughtDump.toLowerCase();
    const negativeKeywords = ['sad', 'tired', 'anxious', 'overwhelmed', 'lonely', 'stress'];
    const positiveKeywords = ['happy', 'energetic', 'calm', 'excited', 'connected', 'good'];
    
    let negCount = negativeKeywords.filter(k => lowerThoughts.includes(k)).length;
    let posCount = positiveKeywords.filter(k => lowerThoughts.includes(k)).length;

    // Iteration 6 context enrichments
    if (secondaryData) {
       if (secondaryData.moodKeywords.some(k => negativeKeywords.includes(k))) negCount++;
       if (secondaryData.sleep && secondaryData.sleep < 5) negCount++;
       if (secondaryData.painLevel && secondaryData.painLevel > 7) negCount++;
    }

    if (score >= 80) {
        state = "Thriving";
        propensity = "Growth-oriented";
    } else if (score >= 60) {
        state = "Balanced";
        propensity = "Maintaining";
        if (negCount > posCount) propensity = "Vulnerable to stress";
    } else if (score >= 40) {
        state = "Struggling";
        propensity = "Declining";
    } else {
        state = "Distressed";
        propensity = "High Risk / Burnout";
    }

    return { state, propensity, thoughtAnalysis: `Detected ${posCount} positive and ${negCount} negative themes.` };
}

export function getSmartSuggestions(state, secondaryData = null) {
    const baseMap = {
        "Thriving": [
            "Take on a new creative challenge.",
            "Mentor or help someone else today.",
            "Engage in high-intensity exercise."
        ],
        "Balanced": [
            "Maintain your current sleep schedule.",
            "Practice 10 minutes of mindfulness.",
            "Reach out to a friend for a casual chat."
        ],
        "Struggling": [
            "Prioritize sleep tonight (at least 8 hours).",
            "Take a short 15-minute nature walk.",
            "Do exactly one low-effort task and rest."
        ],
        "Distressed": [
            "Please reach out to a professional or a loved one.",
            "Focus only on basics: hydration, food, and rest.",
            "Practice 4-7-8 deep breathing exercises."
        ]
    };

    let suggestions = [...(baseMap[state] || baseMap["Balanced"])];

    // Iteration 6 context enrichments
    if (secondaryData) {
        if (secondaryData.sleep && secondaryData.sleep < 6) {
            suggestions.unshift("Action Required: Implement a strict wind-down routine 1 hour before bed tonight.");
        }
        if (secondaryData.painLevel && secondaryData.painLevel > 5) {
            suggestions.push(`Gentle stretching or consulting a professional about your ${secondaryData.painSource || 'pain'} is highly recommended.`);
        }
        if (secondaryData.workout && secondaryData.workout.duration === 0) {
             suggestions.push("Try adding just 5 minutes of light movement today.");
        }
    }

    return suggestions;
}

export function generatePlans(smartSuggestions, secondaryData = null) {
    let focus = "Consistency in basic wellness routines.";
    if (secondaryData) {
        if (secondaryData.sleep < 6) focus = "Prioritizing rest and recovery this week.";
        else if (secondaryData.workHours > 10) focus = "Establishing strong work-life boundaries.";
    }

    return {
        daily: {
            morning: smartSuggestions[0] ? smartSuggestions[0] : "Drink a glass of water and stretch.",
            afternoon: smartSuggestions[1] ? smartSuggestions[1] : "Take a 5-minute screen break.",
            evening: smartSuggestions[2] ? smartSuggestions[2] : "Wind down 30 minutes before bed without screens."
        },
        weekly: {
            focus: focus,
            activities: [
                "Track mood for 3 consecutive days.",
                "Complete one physically active session.",
                "Have one meaningful social interaction."
            ]
        }
    };
}

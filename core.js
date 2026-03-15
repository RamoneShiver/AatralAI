/**
 * AatralAI - Iteration 0: Core Logic (Terminal Only)
 * 
 * 1. Captures user's mood, physical, emotional, and social attributes -> Aatral Score
 * 2. Requests user thought dump
 * 3. Analyses general human state and propensity based on Score
 * 4. Tailors smart suggestions to assist with enhancement
 * 5. Builds daily and weekly plans
 */

// Step 1: Capture Attributes & Calculate Aatral Score (Mock Formula)
function calculateAatralScore(attributes) {
    // Attributes expected to be 1-10 scale
    const { mood, physical, emotional, social } = attributes;
    
    // Simple weightage algorithm for V1:
    // Mood: 30%, Emotional: 30%, Physical: 20%, Social: 20%
    const score = (mood * 3) + (emotional * 3) + (physical * 2) + (social * 2);
    // Max score is 100, Min score is 10.
    return Math.round(score);
}

// Step 2 & 3: Process Thought Dump & Analyze Propensity
function analyzeStateAndPropensity(score, thoughtDump) {
    let state = "Neutral";
    let propensity = "Stable";
    
    // Very basic keyword mock analysis for V1
    const lowerThoughts = thoughtDump.toLowerCase();
    const negativeKeywords = ['sad', 'tired', 'anxious', 'overwhelmed', 'lonely', 'stress'];
    const positiveKeywords = ['happy', 'energetic', 'calm', 'excited', 'connected', 'good'];
    
    let negCount = negativeKeywords.filter(k => lowerThoughts.includes(k)).length;
    let posCount = positiveKeywords.filter(k => lowerThoughts.includes(k)).length;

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

// Step 4: Tailor Smart Suggestions
function getSmartSuggestions(state) {
    const suggestionMap = {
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
    return suggestionMap[state] || suggestionMap["Balanced"];
}

// Step 5: Build Plans and Reports
function generatePlans(smartSuggestions) {
    return {
        daily: {
            morning: smartSuggestions[0] ? smartSuggestions[0] : "Drink a glass of water and stretch.",
            afternoon: smartSuggestions[1] ? smartSuggestions[1] : "Take a 5-minute screen break.",
            evening: smartSuggestions[2] ? smartSuggestions[2] : "Wind down 30 minutes before bed without screens."
        },
        weekly: {
            focus: "Consistency in basic wellness routines.",
            activities: [
                "Track mood for 3 consecutive days.",
                "Complete one physically active session.",
                "Have one meaningful social interaction."
            ]
        }
    };
}

// Main execution flow
function runAatralAI() {
    console.log("=== AatralAI Core Initialized ===\n");

    // Mock inputs for Iteration 0
    const userAttributes = {
        mood: 6,       // 1-10
        physical: 5,   // 1-10
        emotional: 5,  // 1-10
        social: 7      // 1-10
    };
    const userThoughtDump = "I've been feeling a bit overwhelmed and tired lately, but trying to stay positive and connected with friends.";

    console.log("1. Capturing Attributes & Calculating Aatral Score...");
    const aatralScore = calculateAatralScore(userAttributes);
    console.log(`   Attributes: ${JSON.stringify(userAttributes)}`);
    console.log(`   -> Aatral Score: ${aatralScore}/100\n`);

    console.log("2 & 3. Analyzing Thoughts & Propensity...");
    console.log(`   Thought Dump: "${userThoughtDump}"`);
    const analysis = analyzeStateAndPropensity(aatralScore, userThoughtDump);
    console.log(`   -> State: ${analysis.state}`);
    console.log(`   -> Propensity: ${analysis.propensity}`);
    console.log(`   -> Note: ${analysis.thoughtAnalysis}\n`);

    console.log("4. Tailoring Smart Suggestions...");
    const suggestions = getSmartSuggestions(analysis.state);
    suggestions.forEach((s, i) => console.log(`   * ${s}`));
    console.log("\n");

    console.log("5. Building Daily/Weekly Plans...");
    const plans = generatePlans(suggestions);
    console.log("   --- Daily Plan ---");
    console.log(`   Morning: ${plans.daily.morning}`);
    console.log(`   Afternoon: ${plans.daily.afternoon}`);
    console.log(`   Evening: ${plans.daily.evening}`);
    console.log("\n   --- Weekly Plan ---");
    console.log(`   Focus: ${plans.weekly.focus}`);
    plans.weekly.activities.forEach(a => console.log(`   - ${a}`));
    console.log("\n==================================");
}

if (typeof window === 'undefined') {
    // Execute Script only in terminal/Node.js
    runAatralAI();
}

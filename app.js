/**
 * app.js
 * Handles UI interactions and DOM updates.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    const form = document.getElementById('attribute-form');
    
    const moodInput = document.getElementById('input-mood');
    const physicalInput = document.getElementById('input-physical');
    const emotionalInput = document.getElementById('input-emotional');
    const socialInput = document.getElementById('input-social');

    const scoreValueEl = document.getElementById('score-value');
    const scoreCircleEl = document.getElementById('score-circle');
    const scoreMessageEl = document.getElementById('score-message');

    // Iteration 2 specific elements
    const thoughtSection = document.getElementById('thought-section');
    const thoughtForm = document.getElementById('thought-form');
    const thoughtInput = document.getElementById('input-thought');
    const analysisSection = document.getElementById('analysis-section');
    const outputState = document.getElementById('output-state');
    const outputPropensity = document.getElementById('output-propensity');
    const outputInsight = document.getElementById('output-insight');

    // Iteration 3 specific elements
    const suggestionsSection = document.getElementById('suggestions-section');
    const suggestionsList = document.getElementById('suggestions-list');

    // Iteration 4 specific elements
    const plansSection = document.getElementById('plans-section');
    const planMorning = document.getElementById('plan-morning');
    const planAfternoon = document.getElementById('plan-afternoon');
    const planEvening = document.getElementById('plan-evening');
    const planFocus = document.getElementById('plan-focus');
    const planActivities = document.getElementById('plan-activities');

    // Handle initial form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // 1. Update State
        State.attributes.mood = parseInt(moodInput.value, 10);
        State.attributes.physical = parseInt(physicalInput.value, 10);
        State.attributes.emotional = parseInt(emotionalInput.value, 10);
        State.attributes.social = parseInt(socialInput.value, 10);

        // 2. Calculate using Core Logic (assuming calculateAatralScore is global from core.js)
        // Note: For V1, we modified core.js slightly or assume calculateAatralScore is accessible.
        // We ensure functions in core.js don't just run on load if we want to reuse them, 
        // but for now we'll just replicate the calculation here OR modify core.js so it exports to window.
        // Let's use the function directly.
        
        if (typeof calculateAatralScore === 'function') {
            State.aatralScore = calculateAatralScore(State.attributes);
            updateScoreUI(State.aatralScore);
            
            // Show thought dump section after scoring
            thoughtSection.classList.remove('hidden');
            // Smoothly scroll to thought section
            thoughtSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            console.error("calculateAatralScore function not found. Ensure core.js is loaded.");
            alert("Error: Core logic not loaded.");
        }
    });

    // Handle Thought Dump submission
    thoughtForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const thoughts = thoughtInput.value.trim();
        if (!thoughts) return;

        State.thoughtDump = thoughts;

        if (typeof analyzeStateAndPropensity === 'function' && State.aatralScore) {
            State.analysis = analyzeStateAndPropensity(State.aatralScore, State.thoughtDump);
            updateAnalysisUI(State.analysis);

            // Iteration 3: Generate and display suggestions
            if (typeof getSmartSuggestions === 'function') {
                State.suggestions = getSmartSuggestions(State.analysis.state);
                updateSuggestionsUI(State.suggestions);

                // Iteration 4: Generate and display plans
                if (typeof generatePlans === 'function') {
                    State.plans = generatePlans(State.suggestions);
                    updatePlansUI(State.plans);
                }
            }
        } else {
            alert("Please calculate your score first or ensure logic is loaded.");
        }
    });

    function updateScoreUI(score) {
        // Animate counter
        let current = 0;
        const target = score;
        const interval = setInterval(() => {
            if (current >= target) {
                clearInterval(interval);
                scoreValueEl.innerText = target;
            } else {
                current += 1; // Speed can be adjusted
                scoreValueEl.innerText = current;
            }
        }, 15);

        // Update colors based on score
        scoreValueEl.classList.remove('text-gray-500');
        scoreValueEl.classList.add('text-white');
        
        scoreCircleEl.classList.remove('border-gray-700');
        if (score >= 80) {
            scoreCircleEl.className = 'relative flex items-center justify-center w-40 h-40 rounded-full border-4 border-emerald-400 mb-4 transition-colors duration-500 shadow-[0_0_15px_rgba(52,211,153,0.5)]';
            scoreMessageEl.innerText = "Excellent! You are thriving today.";
        } else if (score >= 60) {
            scoreCircleEl.className = 'relative flex items-center justify-center w-40 h-40 rounded-full border-4 border-blue-400 mb-4 transition-colors duration-500 shadow-[0_0_15px_rgba(96,165,250,0.5)]';
            scoreMessageEl.innerText = "Good job. You are maintaining balance.";
        } else if (score >= 40) {
            scoreCircleEl.className = 'relative flex items-center justify-center w-40 h-40 rounded-full border-4 border-yellow-400 mb-4 transition-colors duration-500 shadow-[0_0_15px_rgba(250,204,21,0.5)]';
            scoreMessageEl.innerText = "It's okay to feel this way. Focus on essentials.";
        } else {
            scoreCircleEl.className = 'relative flex items-center justify-center w-40 h-40 rounded-full border-4 border-red-400 mb-4 transition-colors duration-500 shadow-[0_0_15px_rgba(248,113,113,0.5)]';
            scoreMessageEl.innerText = "Please prioritize self-care immediately.";
        }
    }

    function updateAnalysisUI(analysis) {
        outputState.innerText = analysis.state;
        outputPropensity.innerText = analysis.propensity;
        outputInsight.innerText = analysis.thoughtAnalysis;

        // Apply some dynamic coloring based on state
        outputState.className = 'font-bold text-white px-2 py-1 rounded bg-opacity-20';
        if (analysis.state === "Thriving") outputState.classList.add('bg-emerald-400', 'text-emerald-400');
        else if (analysis.state === "Balanced") outputState.classList.add('bg-blue-400', 'text-blue-400');
        else if (analysis.state === "Struggling") outputState.classList.add('bg-yellow-400', 'text-yellow-400');
        else outputState.classList.add('bg-red-400', 'text-red-400');

        analysisSection.classList.remove('hidden');
    }

    function updateSuggestionsUI(suggestions) {
        suggestionsList.innerHTML = '';
        suggestions.forEach(suggestion => {
            const li = document.createElement('li');
            li.className = 'p-3 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-200 flex items-start';
            li.innerHTML = `
                <svg class="w-5 h-5 text-secondary mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <span>${suggestion}</span>
            `;
            suggestionsList.appendChild(li);
        });
        suggestionsSection.classList.remove('hidden');
    }

    function updatePlansUI(plans) {
        // Daily
        planMorning.innerText = plans.daily.morning;
        planAfternoon.innerText = plans.daily.afternoon;
        planEvening.innerText = plans.daily.evening;

        // Weekly
        planFocus.innerText = plans.weekly.focus;
        planActivities.innerHTML = '';
        plans.weekly.activities.forEach(activity => {
            const li = document.createElement('li');
            li.className = 'text-sm text-gray-300 flex items-center';
            li.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-secondary mr-2"></span>${activity}`;
            planActivities.appendChild(li);
        });

        plansSection.classList.remove('hidden');
        
        // Scroll to the latest revealed section (suggestions usually right above plans, scrolling to plans shows both well)
        plansSection.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
});

/**
 * app.js
 * Handles UI interactions, Welcome logic, Audio, and DOM updates.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Iteration 5: Zen Welcome Logic ---
    const bodyContainer = document.getElementById('body-container');
    const zenOverlay = document.getElementById('zen-overlay');
    const mainContent = document.getElementById('main-content');
    const zenCaption = document.getElementById('zen-caption');
    const btnProceed = document.getElementById('btn-proceed');
    const breatheText = document.getElementById('breathe-text');
    
    // Carousel
    const backgrounds = [
        document.getElementById('bg-1'),
        document.getElementById('bg-2'),
        document.getElementById('bg-3')
    ];
    let currentBg = 0;
    
    // Audio Context (Late init due to browser policies)
    let audioCtx = null;

    // --- Core Form Elements ---
    const form = document.getElementById('attribute-form');
    const btnCalculate = document.getElementById('btn-calculate');
    const ratingGroups = document.querySelectorAll('.rating-group');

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

    // --- Zen Welcome Implementation ---
    function initZenWelcome() {
        // Carousel logic (fade every 6s)
        setInterval(() => {
            backgrounds[currentBg].classList.remove('active');
            currentBg = (currentBg + 1) % backgrounds.length;
            backgrounds[currentBg].classList.add('active');
        }, 6000);

        // Web Audio Chime logic
        function playChime(frequency, duration) {
            if (!audioCtx) return;
            const oscillator = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            
            oscillator.type = 'sine';
            oscillator.frequency.value = frequency; // e.g., 432 Hz for calming effect
            
            oscillator.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            
            gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + 1); // Fade in
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration); // Fade out
            
            oscillator.start(audioCtx.currentTime);
            oscillator.stop(audioCtx.currentTime + duration);
        }

        // Breathing Visual/Audio logic (8 second cycle matching CSS)
        // Note: CSS animation handles visual scaling. We'll handle text & sound here.
        let isFocusing = true;
        
        // Setup clicking anywhere to initialize audio context
        const enableAudio = () => {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                
                // Play first chime and start breathing intervals
                playChime(396, 4); // Root frequency
                breatheText.innerText = "Inhale...";
                
                setInterval(() => {
                    isFocusing = !isFocusing;
                    if (isFocusing) {
                        breatheText.innerText = "Inhale...";
                        playChime(396, 4); // Rise
                    } else {
                        breatheText.innerText = "Exhale...";
                        playChime(285, 4); // Fall
                    }
                }, 4000); // 4 seconds in, 4 out. Matches CSS 8s cycle.
                
                document.removeEventListener('click', enableAudio);
            }
        };
        document.addEventListener('click', enableAudio);

        // Caption animation progressive typing
        const text = "Getting better. One step. One breath. One moment at time. Everyday.";
        zenCaption.classList.remove('opacity-0');
        zenCaption.classList.add('animate-fadeIn');
        let i = 0;
        
        // Wait 2 seconds before starting type animation
        setTimeout(() => {
            const typer = setInterval(() => {
                if (i < text.length) {
                    zenCaption.innerHTML += text.charAt(i);
                    i++;
                } else {
                    clearInterval(typer);
                    // Fade in proceed button 1.5 seconds after text finishes
                    setTimeout(() => {
                        btnProceed.classList.remove('opacity-0', 'pointer-events-none');
                        btnProceed.classList.add('opacity-100');
                    }, 1500);
                }
            }, 50); // Speed of typing
        }, 2000);

        // Transition to main app
        btnProceed.addEventListener('click', () => {
            zenOverlay.classList.add('opacity-0');
            setTimeout(() => {
                zenOverlay.classList.add('hidden');
                bodyContainer.classList.remove('overflow-hidden');
                mainContent.classList.remove('h-0', 'overflow-hidden', 'opacity-0');
                mainContent.classList.add('opacity-100');
            }, 1000); // Wait for fade out
        });
    }

    // --- Input Form Revamp Implementation ---
    function init10PointScale() {
        const colorScale = [
            'bg-red-500 hover:bg-red-400',       // 1
            'bg-orange-500 hover:bg-orange-400', // 2
            'bg-amber-500 hover:bg-amber-400',   // 3
            'bg-yellow-500 hover:bg-yellow-400', // 4
            'bg-yellow-400 hover:bg-yellow-300', // 5
            'bg-lime-500 hover:bg-lime-400',     // 6
            'bg-green-500 hover:bg-green-400',   // 7
            'bg-emerald-500 hover:bg-emerald-400',// 8
            'bg-teal-500 hover:bg-teal-400',     // 9
            'bg-cyan-500 hover:bg-cyan-400'      // 10
        ];

        let selectedInputs = { mood: false, physical: false, emotional: false, social: false };

        ratingGroups.forEach(group => {
            const targetAttr = group.getAttribute('data-target');
            
            for (let value = 1; value <= 10; value++) {
                const btn = document.createElement('button');
                btn.type = 'button';
                // Base classes
                btn.className = `rating-btn flex-1 h-10 md:h-12 rounded opacity-50 text-white font-bold text-sm border-2 border-transparent ${colorScale[value-1]}`;
                btn.innerText = value;
                
                btn.addEventListener('click', () => {
                    // Reset all in this group
                    group.querySelectorAll('button').forEach(b => {
                        b.classList.remove('selected', 'opacity-100');
                        b.classList.add('opacity-50');
                    });
                    
                    // Activate this one
                    btn.classList.add('selected', 'opacity-100');
                    btn.classList.remove('opacity-50');
                    
                    // Update State directly
                    State.attributes[targetAttr] = value;
                    selectedInputs[targetAttr] = true;
                    
                    // Check if all answered to enable button
                    if (Object.values(selectedInputs).every(v => v === true)) {
                        btnCalculate.disabled = false;
                        btnCalculate.classList.remove('opacity-50', 'cursor-not-allowed');
                    }
                });
                
                group.appendChild(btn);
            }
        });
    }

    // Initialize both
    initZenWelcome();
    init10PointScale();

    // Handle Check-in form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // 2. Calculate using Core Logic
        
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

// ================================
// LUMI - Dashboard JavaScript
// ================================

// State Management
const state = {
    beaconActive: false,
    currentStatus: null,
    currentSubject: null,
    nearbyUsers: [],
    studyGroups: [],
    sessionStartTime: null,
    studyStreak: parseInt(localStorage.getItem('lumi_study_streak') || '0'),
    totalStudyMinutes: parseInt(localStorage.getItem('lumi_total_minutes') || '0'),
    subjectHistory: JSON.parse(localStorage.getItem('lumi_subject_history') || '{}'),
    notifications: JSON.parse(localStorage.getItem('lumi_notifications') || '[]'),
    campusPulse: {
        library: { count: 0, subjects: {}, active: [] },
        cafeteria: { count: 0, subjects: {}, active: [] },
        dormitory: { count: 0, subjects: {}, active: [] },
        acadBuilding: { count: 0, subjects: {}, active: [] }
    },
    analytics: {
        dailyMinutes: {},
        weeklyGoal: 1800, // 30 hours per week
        productivityScore: 0
    }
};

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeClock();
    initializeBeaconControl();
    initializeCampusPulse();
    initializeProximityMatching();
    initializeNotifications();
    setupEventListeners();
    initializeKeyboardShortcuts();
    initializeTooltips();
    
    // Show welcome tutorial for first-time users
    setTimeout(() => {
        if (!localStorage.getItem('lumi_tutorial_completed')) {
            showWelcomeTutorial();
        }
    }, 1000);
});

// Welcome Tutorial
function showWelcomeTutorial() {
    const steps = [
        {
            title: '👋 Welcome to Lumi!',
            message: 'Let me show you around the dashboard. Click Next to continue.',
            highlight: null
        },
        {
            title: '🎯 Beacon Control',
            message: 'Here you can set your study status and subject. Try selecting a subject and status mode!',
            highlight: '.beacon-control-card'
        },
        {
            title: '🗺️ Campus Pulse',
            message: 'See where students are studying in real-time. Click on any zone to see details.',
            highlight: '.campus-pulse-card'
        },
        {
            title: '👥 Study Groups',
            message: 'Find active study groups nearby. Click "Join Group" to connect with peers!',
            highlight: '.study-groups-card'
        },
        {
            title: '⌨️ Keyboard Shortcuts',
            message: 'Press ? anytime to see keyboard shortcuts. Press Alt+B to toggle your beacon quickly!',
            highlight: null
        }
    ];
    
    let currentStep = 0;
    
    function showStep(index) {
        if (index >= steps.length) {
            localStorage.setItem('lumi_tutorial_completed', 'true');
            showNotification('🎉 Tutorial complete! You\'re all set. Happy studying!', 'success');
            removeTutorialOverlay();
            return;
        }
        
        const step = steps[index];
        
        // Create overlay
        let overlay = document.querySelector('.tutorial-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'tutorial-overlay';
            overlay.style.cssText = `
                position: fixed;
                inset: 0;
                background: rgba(0, 0, 0, 0.7);
                z-index: 9998;
                backdrop-filter: blur(3px);
            `;
            document.body.appendChild(overlay);
        }
        
        // Remove previous highlights
        document.querySelectorAll('.tutorial-highlight').forEach(el => {
            el.classList.remove('tutorial-highlight');
            el.style.position = '';
            el.style.zIndex = '';
        });
        
        // Highlight current element
        if (step.highlight) {
            const element = document.querySelector(step.highlight);
            if (element) {
                element.classList.add('tutorial-highlight');
                element.style.position = 'relative';
                element.style.zIndex = '9999';
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
        
        // Create tutorial popup
        let popup = document.querySelector('.tutorial-popup');
        if (!popup) {
            popup = document.createElement('div');
            popup.className = 'tutorial-popup';
            document.body.appendChild(popup);
        }
        
        popup.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--dark-card);
            padding: 2rem;
            border-radius: 1rem;
            border: 2px solid var(--primary);
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            z-index: 10000;
            max-width: 500px;
            text-align: center;
            animation: scaleIn 0.3s ease;
        `;
        
        popup.innerHTML = `
            <h2 style="margin-bottom: 1rem; color: var(--primary);">${step.title}</h2>
            <p style="margin-bottom: 1.5rem; color: var(--text-secondary);">${step.message}</p>
            <div style="display: flex; gap: 1rem; justify-content: center;">
                ${index > 0 ? '<button class="btn btn-outline tutorial-prev">Previous</button>' : ''}
                ${index < steps.length - 1 ? '<button class="btn btn-primary tutorial-next">Next</button>' : '<button class="btn btn-primary tutorial-finish">Finish</button>'}
                <button class="btn btn-outline tutorial-skip">Skip Tutorial</button>
            </div>
            <div style="margin-top: 1rem; color: var(--text-muted); font-size: 0.875rem;">
                Step ${index + 1} of ${steps.length}
            </div>
        `;
        
        // Event listeners
        const nextBtn = popup.querySelector('.tutorial-next');
        const prevBtn = popup.querySelector('.tutorial-prev');
        const skipBtn = popup.querySelector('.tutorial-skip');
        const finishBtn = popup.querySelector('.tutorial-finish');
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentStep++;
                showStep(currentStep);
            });
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentStep--;
                showStep(currentStep);
            });
        }
        
        if (skipBtn) {
            skipBtn.addEventListener('click', () => {
                localStorage.setItem('lumi_tutorial_completed', 'true');
                removeTutorialOverlay();
            });
        }
        
        if (finishBtn) {
            finishBtn.addEventListener('click', () => {
                localStorage.setItem('lumi_tutorial_completed', 'true');
                showNotification('🎉 Tutorial complete! You\'re all set. Happy studying!', 'success');
                removeTutorialOverlay();
            });
        }
    }
    
    function removeTutorialOverlay() {
        document.querySelector('.tutorial-overlay')?.remove();
        document.querySelector('.tutorial-popup')?.remove();
        document.querySelectorAll('.tutorial-highlight').forEach(el => {
            el.classList.remove('tutorial-highlight');
            el.style.position = '';
            el.style.zIndex = '';
        });
    }
    
    showStep(0);
}

// Add CSS for tutorial highlight
const tutorialStyle = document.createElement('style');
tutorialStyle.textContent = `
    .tutorial-highlight {
        box-shadow: 0 0 0 4px var(--primary), 0 0 20px rgba(99, 102, 241, 0.5) !important;
        border-radius: 1rem !important;
    }
`;
document.head.appendChild(tutorialStyle);

// Keyboard Shortcuts
function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Alt + B = Toggle Beacon
        if (e.altKey && e.key === 'b') {
            e.preventDefault();
            const activateBtn = document.getElementById('activateBeacon');
            const deactivateBtn = document.getElementById('deactivateBeacon');
            
            if (activateBtn && activateBtn.style.display !== 'none') {
                activateBtn.click();
            } else if (deactivateBtn) {
                deactivateBtn.click();
            }
            showNotification('Keyboard shortcut: Alt+B for Beacon toggle', 'info');
        }
        
        // Alt + S = Focus Search
        if (e.altKey && e.key === 's') {
            e.preventDefault();
            const searchInput = document.querySelector('.search-bar input');
            if (searchInput) {
                searchInput.focus();
                showNotification('Keyboard shortcut: Alt+S for Search', 'info');
            }
        }
        
        // Escape = Close Modal
        if (e.key === 'Escape') {
            const modal = document.getElementById('proximityModal');
            if (modal && modal.classList.contains('show')) {
                modal.classList.remove('show');
            }
        }
        
        // Alt + 1-4 = Quick status change
        if (e.altKey && ['1', '2', '3', '4'].includes(e.key)) {
            e.preventDefault();
            const statusButtons = document.querySelectorAll('.status-btn');
            const index = parseInt(e.key) - 1;
            if (statusButtons[index]) {
                statusButtons[index].click();
                showNotification(`Quick status: ${statusButtons[index].textContent.trim()}`, 'success');
            }
        }
        
        // ? = Show keyboard shortcuts
        if (e.key === '?' && !e.shiftKey) {
            e.preventDefault();
            showKeyboardHelp();
        }
    });
}

// Show Keyboard Shortcuts Help Modal
function showKeyboardHelp() {
    const helpModal = document.createElement('div');
    helpModal.className = 'modal-overlay';
    helpModal.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.8);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(5px);
        animation: fadeIn 0.3s ease;
    `;
    
    helpModal.innerHTML = `
        <div class="help-modal" style="
            background: var(--dark-card);
            padding: 2.5rem;
            border-radius: 1.5rem;
            border: 2px solid var(--primary);
            box-shadow: 0 25px 70px rgba(0, 0, 0, 0.7);
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            animation: slideUp 0.3s ease;
        ">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h2 style="color: var(--primary); display: flex; align-items: center; gap: 0.5rem;">
                    <i class="fas fa-keyboard"></i>
                    Keyboard Shortcuts
                </h2>
                <button class="close-help" style="
                    background: none;
                    border: none;
                    color: var(--text-secondary);
                    font-size: 1.5rem;
                    cursor: pointer;
                    padding: 0.5rem;
                    border-radius: 0.5rem;
                    transition: all 0.3s;
                " title="Close (Esc)">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div style="display: grid; gap: 1.5rem;">
                <div class="shortcut-section">
                    <h3 style="color: var(--primary); margin-bottom: 1rem; font-size: 1rem; opacity: 0.8;">
                        <i class="fas fa-bolt"></i> Quick Actions
                    </h3>
                    <div class="shortcuts-list" style="display: grid; gap: 0.75rem;">
                        <div class="shortcut-item" style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; background: var(--dark-bg); border-radius: 0.5rem;">
                            <span style="color: var(--text-secondary);">Toggle Beacon</span>
                            <kbd style="background: var(--dark-card); padding: 0.4rem 0.8rem; border-radius: 0.4rem; border: 1px solid rgba(255,255,255,0.1); color: var(--primary); font-family: monospace;">Alt + B</kbd>
                        </div>
                        <div class="shortcut-item" style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; background: var(--dark-bg); border-radius: 0.5rem;">
                            <span style="color: var(--text-secondary);">Focus Search</span>
                            <kbd style="background: var(--dark-card); padding: 0.4rem 0.8rem; border-radius: 0.4rem; border: 1px solid rgba(255,255,255,0.1); color: var(--primary); font-family: monospace;">Alt + S</kbd>
                        </div>
                        <div class="shortcut-item" style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; background: var(--dark-bg); border-radius: 0.5rem;">
                            <span style="color: var(--text-secondary);">Show Help</span>
                            <kbd style="background: var(--dark-card); padding: 0.4rem 0.8rem; border-radius: 0.4rem; border: 1px solid rgba(255,255,255,0.1); color: var(--primary); font-family: monospace;">?</kbd>
                        </div>
                    </div>
                </div>
                
                <div class="shortcut-section">
                    <h3 style="color: var(--success); margin-bottom: 1rem; font-size: 1rem; opacity: 0.8;">
                        <i class="fas fa-circle-dot"></i> Quick Status
                    </h3>
                    <div class="shortcuts-list" style="display: grid; gap: 0.75rem;">
                        <div class="shortcut-item" style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; background: var(--dark-bg); border-radius: 0.5rem;">
                            <span style="color: var(--text-secondary);">Set to Available</span>
                            <kbd style="background: var(--dark-card); padding: 0.4rem 0.8rem; border-radius: 0.4rem; border: 1px solid rgba(255,255,255,0.1); color: var(--success); font-family: monospace;">Alt + 1</kbd>
                        </div>
                        <div class="shortcut-item" style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; background: var(--dark-bg); border-radius: 0.5rem;">
                            <span style="color: var(--text-secondary);">Set to Busy</span>
                            <kbd style="background: var(--dark-card); padding: 0.4rem 0.8rem; border-radius: 0.4rem; border: 1px solid rgba(255,255,255,0.1); color: var(--error); font-family: monospace;">Alt + 2</kbd>
                        </div>
                        <div class="shortcut-item" style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; background: var(--dark-bg); border-radius: 0.5rem;">
                            <span style="color: var(--text-secondary);">Set to Break</span>
                            <kbd style="background: var(--dark-card); padding: 0.4rem 0.8rem; border-radius: 0.4rem; border: 1px solid rgba(255,255,255,0.1); color: var(--warning); font-family: monospace;">Alt + 3</kbd>
                        </div>
                        <div class="shortcut-item" style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; background: var(--dark-bg); border-radius: 0.5rem;">
                            <span style="color: var(--text-secondary);">Set to Offline</span>
                            <kbd style="background: var(--dark-card); padding: 0.4rem 0.8rem; border-radius: 0.4rem; border: 1px solid rgba(255,255,255,0.1); color: var(--text-muted); font-family: monospace;">Alt + 4</kbd>
                        </div>
                    </div>
                </div>
                
                <div class="shortcut-section">
                    <h3 style="color: var(--info); margin-bottom: 1rem; font-size: 1rem; opacity: 0.8;">
                        <i class="fas fa-circle-xmark"></i> Navigation
                    </h3>
                    <div class="shortcuts-list" style="display: grid; gap: 0.75rem;">
                        <div class="shortcut-item" style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; background: var(--dark-bg); border-radius: 0.5rem;">
                            <span style="color: var(--text-secondary);">Close Modal</span>
                            <kbd style="background: var(--dark-card); padding: 0.4rem 0.8rem; border-radius: 0.4rem; border: 1px solid rgba(255,255,255,0.1); color: var(--info); font-family: monospace;">Esc</kbd>
                        </div>
                        <div class="shortcut-item" style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; background: var(--dark-bg); border-radius: 0.5rem;">
                            <span style="color: var(--text-secondary);">Restart Tutorial</span>
                            <kbd onclick="localStorage.removeItem('lumi_tutorial_completed'); location.reload();" style="background: var(--dark-card); padding: 0.4rem 0.8rem; border-radius: 0.4rem; border: 1px solid rgba(255,255,255,0.1); color: var(--info); font-family: monospace; cursor: pointer;">Click here</kbd>
                        </div>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 2rem; padding: 1rem; background: rgba(99, 102, 241, 0.1); border-radius: 0.5rem; border-left: 3px solid var(--primary);">
                <p style="color: var(--text-secondary); font-size: 0.875rem; margin: 0;">
                    <i class="fas fa-lightbulb" style="color: var(--primary);"></i>
                    <strong style="color: var(--primary);">Pro Tip:</strong> Press <kbd style="background: var(--dark-card); padding: 0.2rem 0.5rem; border-radius: 0.3rem; font-family: monospace;">?</kbd> anytime to view these shortcuts!
                </p>
            </div>
        </div>
    `;
    
    document.body.appendChild(helpModal);
    
    // Close handlers
    const closeBtn = helpModal.querySelector('.close-help');
    closeBtn.addEventListener('click', () => helpModal.remove());
    closeBtn.addEventListener('mouseenter', function() {
        this.style.background = 'rgba(255, 255, 255, 0.1)';
        this.style.color = 'var(--error)';
    });
    closeBtn.addEventListener('mouseleave', function() {
        this.style.background = 'none';
        this.style.color = 'var(--text-secondary)';
    });
    
    helpModal.addEventListener('click', (e) => {
        if (e.target === helpModal) helpModal.remove();
    });
}

// Initialize Tooltips (UX enhancement)
function initializeTooltips() {
    const tooltipElements = [
        { selector: '#syncBeaconBtn', text: 'Sync your physical beacon device' },
        { selector: '.icon-btn .fa-bell', text: 'View notifications' },
        { selector: '.icon-btn .fa-cog', text: 'Open settings' },
        { selector: '.user-profile', text: 'View your profile' }
    ];
    
    tooltipElements.forEach(({ selector, text }) => {
        const element = document.querySelector(selector);
        if (element) {
            const parent = element.closest('button, .user-profile, a');
            if (parent) {
                parent.setAttribute('title', text);
                parent.style.position = 'relative';
            }
        }
    });
}

// Clock Update
function initializeClock() {
    function updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit'
        });
        const clockElement = document.getElementById('current-time');
        if (clockElement) {
            clockElement.textContent = timeString;
        }
    }
    
    updateTime();
    setInterval(updateTime, 1000);
}

// Beacon Control
function initializeBeaconControl() {
    const virtualBeacon = document.getElementById('virtualBeacon');
    const beaconRing = document.getElementById('beaconRing');
    const beaconLabel = document.getElementById('beaconLabel');
    const subjectSelect = document.getElementById('subjectSelect');
    const statusButtons = document.querySelectorAll('.status-btn');
    const activateBtn = document.getElementById('activateBeacon');
    const deactivateBtn = document.getElementById('deactivateBeacon');
    const syncBtn = document.getElementById('syncBeaconBtn');
    
    // Status button click handlers
    statusButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            statusButtons.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update state
            state.currentStatus = this.dataset.status;
            
            // Update beacon visual
            updateBeaconVisual();
        });
    });
    
    // Subject selection
    if (subjectSelect) {
        subjectSelect.addEventListener('change', function() {
            state.currentSubject = this.value;
            updateBeaconVisual();
        });
    }
    
    // Activate beacon
    if (activateBtn) {
        activateBtn.addEventListener('click', function() {
            if (!state.currentSubject) {
                showNotification('Please select a subject first', 'error');
                return;
            }
            
            if (!state.currentStatus) {
                showNotification('Please select a status mode', 'error');
                return;
            }
            
            state.beaconActive = true;
            state.sessionStartTime = Date.now();
            
            virtualBeacon.classList.add('active');
            activateBtn.style.display = 'none';
            deactivateBtn.style.display = 'inline-flex';
            
            updateBeaconVisual();
            startSessionTimer();
            checkAndUpdateStreak();
            updateSubjectHistory();
            showNotification('🎯 Beacon activated! Study session started.', 'success');
            
            // Simulate proximity matching
            setTimeout(() => {
                simulateProximityMatch();
            }, 5000);
        });
    }
    
    // Deactivate beacon
    if (deactivateBtn) {
        deactivateBtn.addEventListener('click', function() {
            if (state.sessionStartTime) {
                const duration = Math.floor((Date.now() - state.sessionStartTime) / 60000);
                endStudySession(duration);
            }
            
            state.beaconActive = false;
            state.sessionStartTime = null;
            
            virtualBeacon.classList.remove('active');
            beaconRing.className = 'beacon-ring';
            beaconLabel.textContent = 'Not Set';
            activateBtn.style.display = 'inline-flex';
            deactivateBtn.style.display = 'none';
            
            stopSessionTimer();
        });
    }
    
    // Sync beacon
    if (syncBtn) {
        syncBtn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            icon.classList.add('fa-spin');
            
            setTimeout(() => {
                icon.classList.remove('fa-spin');
                showNotification('Beacon synced successfully', 'success');
            }, 1500);
        });
    }
}

// Update Beacon Visual
function updateBeaconVisual() {
    const beaconRing = document.getElementById('beaconRing');
    const beaconLabel = document.getElementById('beaconLabel');
    
    if (!state.beaconActive) return;
    
    const statusConfig = {
        open: { color: 'green', label: 'Open Study', emoji: '🟢' },
        looking: { color: 'blue', label: 'Looking for Group', emoji: '🔵' },
        focus: { color: 'red', label: 'Deep Work', emoji: '🔴' },
        break: { color: 'yellow', label: 'Taking Break', emoji: '🟡' }
    };
    
    const config = statusConfig[state.currentStatus];
    if (config) {
        beaconRing.className = `beacon-ring ${config.color}`;
        
        const subjectText = document.querySelector(`#subjectSelect option[value="${state.currentSubject}"]`)?.textContent || '';
        beaconLabel.textContent = `${config.emoji} ${config.label}${subjectText ? ': ' + subjectText : ''}`;
        
        // Add glow effect to the card
        const beaconCard = document.querySelector('.beacon-control-card');
        if (beaconCard) {
            beaconCard.style.borderColor = `var(--beacon-${config.color})`;
            beaconCard.style.boxShadow = `0 0 20px rgba(${config.color === 'green' ? '16, 185, 129' : config.color === 'blue' ? '59, 130, 246' : config.color === 'red' ? '239, 68, 68' : '245, 158, 11'}, 0.3)`;
        }
    }
}

// Session Timer
let sessionTimerInterval = null;

function startSessionTimer() {
    // Display timer in beacon info or create new element
    const beaconInfo = document.querySelector('.beacon-info');
    if (!beaconInfo) return;
    
    let timerElement = document.getElementById('sessionTimer');
    if (!timerElement) {
        timerElement = document.createElement('div');
        timerElement.id = 'sessionTimer';
        timerElement.className = 'info-item';
        timerElement.innerHTML = '<i class="fas fa-stopwatch"></i><span>Session: <strong id="timerDisplay">00:00</strong></span>';
        beaconInfo.insertBefore(timerElement, beaconInfo.firstChild);
    }
    
    sessionTimerInterval = setInterval(() => {
        if (!state.sessionStartTime) return;
        
        const elapsed = Date.now() - state.sessionStartTime;
        const minutes = Math.floor(elapsed / 60000);
        const seconds = Math.floor((elapsed % 60000) / 1000);
        
        const display = document.getElementById('timerDisplay');
        if (display) {
            display.textContent = `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        }
        
        // Check for milestone notifications
        if (minutes === 15) {
            showNotification('🎉 15 minutes of focused study! Keep going!', 'success');
        } else if (minutes === 30) {
            showNotification('🔥 30 minutes! You\'re on fire!', 'success');
        } else if (minutes === 60) {
            showNotification('🏆 1 hour completed! Amazing focus!', 'success');
        }
    }, 1000);
}

function stopSessionTimer() {
    if (sessionTimerInterval) {
        clearInterval(sessionTimerInterval);
        sessionTimerInterval = null;
    }
    
    const timerElement = document.getElementById('sessionTimer');
    if (timerElement) {
        timerElement.remove();
    }
}

// End Study Session
function endStudySession(duration) {
    if (duration < 1) {
        showNotification('📊 Session too short to record', 'info');
        return;
    }
    
    // Update total minutes
    state.totalStudyMinutes += duration;
    localStorage.setItem('lumi_total_minutes', state.totalStudyMinutes.toString());
    
    // Update daily analytics
    const today = new Date().toISOString().split('T')[0];
    if (!state.analytics.dailyMinutes[today]) {
        state.analytics.dailyMinutes[today] = 0;
    }
    state.analytics.dailyMinutes[today] += duration;
    
    // Show session summary
    showSessionSummary(duration);
}

// Show Session Summary
function showSessionSummary(duration) {
    const hours = Math.floor(duration / 60);
    const mins = duration % 60;
    const timeStr = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.85);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(8px);
        animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div style="
            background: var(--dark-card);
            padding: 2.5rem;
            border-radius: 1.5rem;
            border: 2px solid var(--success);
            box-shadow: 0 25px 70px rgba(0, 0, 0, 0.7);
            max-width: 500px;
            width: 90%;
            text-align: center;
            animation: slideUp 0.3s ease;
        ">
            <div style="font-size: 4rem; margin-bottom: 1rem;">🎉</div>
            <h2 style="color: var(--success); margin-bottom: 1rem;">Session Complete!</h2>
            <div style="font-size: 2.5rem; color: var(--primary); font-weight: 700; margin-bottom: 1.5rem;">${timeStr}</div>
            
            <div style="display: grid; gap: 1rem; margin-bottom: 2rem;">
                <div style="padding: 1rem; background: var(--dark-bg); border-radius: 0.75rem;">
                    <div style="color: var(--text-muted); font-size: 0.875rem;">Subject</div>
                    <div style="color: var(--primary); font-weight: 600; font-size: 1.1rem;">${document.querySelector(`#subjectSelect option[value="${state.currentSubject}"]`)?.textContent || 'N/A'}</div>
                </div>
                <div style="padding: 1rem; background: var(--dark-bg); border-radius: 0.75rem;">
                    <div style="color: var(--text-muted); font-size: 0.875rem;">Study Streak</div>
                    <div style="color: var(--success); font-weight: 600; font-size: 1.1rem;">${state.studyStreak} days 🔥</div>
                </div>
                <div style="padding: 1rem; background: var(--dark-bg); border-radius: 0.75rem;">
                    <div style="color: var(--text-muted); font-size: 0.875rem;">Total Study Time</div>
                    <div style="color: var(--info); font-weight: 600; font-size: 1.1rem;">${Math.floor(state.totalStudyMinutes / 60)}h ${state.totalStudyMinutes % 60}m</div>
                </div>
            </div>
            
            <button class="btn btn-primary" onclick="this.closest('.modal-overlay').remove();" style="width: 100%;">
                <i class="fas fa-check"></i> Awesome!
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
    
    // Update UI
    updateStreakDisplay();
}

// Check and Update Streak
function checkAndUpdateStreak() {
    const lastStudy = localStorage.getItem('lumi_last_study_date');
    const today = new Date().toISOString().split('T')[0];
    
    if (!lastStudy) {
        // First time studying
        state.studyStreak = 1;
    } else {
        const lastDate = new Date(lastStudy);
        const todayDate = new Date(today);
        const daysDiff = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));
        
        if (daysDiff === 0) {
            // Same day, keep streak
        } else if (daysDiff === 1) {
            // Consecutive day, increase streak
            state.studyStreak += 1;
        } else {
            // Streak broken
            state.studyStreak = 1;
        }
    }
    
    localStorage.setItem('lumi_last_study_date', today);
    localStorage.setItem('lumi_study_streak', state.studyStreak.toString());
    updateStreakDisplay();
}

// Update Streak Display
function updateStreakDisplay() {
    const streakCard = document.querySelector('.stat-card .fa-fire')?.closest('.stat-card');
    if (streakCard) {
        const valueEl = streakCard.querySelector('.stat-value');
        if (valueEl) {
            valueEl.textContent = state.studyStreak;
        }
    }
}

// Update Subject History
function updateSubjectHistory() {
    if (!state.currentSubject) return;
    
    const today = new Date().toISOString().split('T')[0];
    if (!state.subjectHistory[state.currentSubject]) {
        state.subjectHistory[state.currentSubject] = {};
    }
    
    if (!state.subjectHistory[state.currentSubject][today]) {
        state.subjectHistory[state.currentSubject][today] = 0;
    }
    
    localStorage.setItem('lumi_subject_history', JSON.stringify(state.subjectHistory));
}

// Campus Pulse Map
function initializeCampusPulse() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const mapZones = document.querySelectorAll('.map-zone');
    
    // Filter button handlers
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            filterCampusZones(filter);
        });
    });
    
    // Zone click handler - Show detailed modal
    mapZones.forEach(zone => {
        zone.addEventListener('click', function() {
            const zoneName = this.dataset.zone;
            showZoneDetailsModal(zoneName);
        });
    });
    
    // Initialize real-time updates
    updateCampusPulseData();
    setInterval(() => {
        updateCampusPulseData();
    }, 5000); // Update every 5 seconds
    
    // Initialize heatmap
    updateActivityHeatmap();
    setInterval(() => {
        updateActivityHeatmap();
    }, 60000); // Update heatmap every minute
}

// Filter Campus Zones
function filterCampusZones(filter) {
    const mapZones = document.querySelectorAll('.map-zone');
    
    mapZones.forEach(zone => {
        const zoneName = zone.dataset.zone;
        
        if (filter === 'all') {
            zone.style.display = 'flex';
            zone.style.opacity = '1';
        } else {
            const matches = zoneName.toLowerCase().includes(filter.toLowerCase());
            zone.style.display = matches ? 'flex' : 'none';
            zone.style.opacity = matches ? '1' : '0.3';
        }
    });
}

// Show Zone Details Modal
function showZoneDetailsModal(zoneName) {
    const zoneData = state.campusPulse[zoneName] || generateZoneData(zoneName);
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.85);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(8px);
        animation: fadeIn 0.3s ease;
    `;
    
    const zoneIcons = {
        library: '📚',
        cafeteria: '🍽️',
        dormitory: '🏠',
        acadBuilding: '🏛️'
    };
    
    const subjectsHTML = Object.entries(zoneData.subjects)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([subject, count]) => `
            <div style="display: flex; justify-content: space-between; padding: 0.5rem; background: var(--dark-bg); border-radius: 0.5rem;">
                <span style="color: var(--text-secondary);">${subject}</span>
                <span style="color: var(--primary); font-weight: 600;">${count} students</span>
            </div>
        `).join('');
    
    const activeUsersHTML = zoneData.active.slice(0, 8).map(user => `
        <div style="display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; background: var(--dark-bg); border-radius: 0.5rem;">
            <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, var(--primary), var(--secondary)); display: flex; align-items: center; justify-content: center; font-weight: 600; color: white;">
                ${user.name.charAt(0)}
            </div>
            <div style="flex: 1;">
                <div style="color: var(--text-primary); font-weight: 500;">${user.name}</div>
                <div style="color: var(--text-muted); font-size: 0.875rem;">${user.subject}</div>
            </div>
            <div style="width: 8px; height: 8px; border-radius: 50%; background: var(--${user.status});"></div>
        </div>
    `).join('');
    
    modal.innerHTML = `
        <div style="
            background: var(--dark-card);
            padding: 2.5rem;
            border-radius: 1.5rem;
            border: 2px solid var(--primary);
            box-shadow: 0 25px 70px rgba(0, 0, 0, 0.7);
            max-width: 700px;
            width: 90%;
            max-height: 85vh;
            overflow-y: auto;
            animation: slideUp 0.3s ease;
        ">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h2 style="color: var(--primary); display: flex; align-items: center; gap: 0.75rem; font-size: 1.75rem;">
                    <span style="font-size: 2rem;">${zoneIcons[zoneName] || '📍'}</span>
                    ${zoneName.replace(/([A-Z])/g, ' $1').trim()}
                </h2>
                <button class="close-modal" style="
                    background: none;
                    border: none;
                    color: var(--text-secondary);
                    font-size: 1.5rem;
                    cursor: pointer;
                    padding: 0.5rem;
                    border-radius: 0.5rem;
                    transition: all 0.3s;
                " title="Close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <!-- Stats Cards -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
                <div style="padding: 1.25rem; background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1)); border-radius: 1rem; border: 1px solid rgba(99, 102, 241, 0.2);">
                    <div style="color: var(--text-muted); font-size: 0.875rem; margin-bottom: 0.5rem;">Active Now</div>
                    <div style="color: var(--primary); font-size: 2rem; font-weight: 700;">${zoneData.count}</div>
                </div>
                <div style="padding: 1.25rem; background: linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(59, 130, 246, 0.1)); border-radius: 1rem; border: 1px solid rgba(34, 197, 94, 0.2);">
                    <div style="color: var(--text-muted); font-size: 0.875rem; margin-bottom: 0.5rem;">Peak Today</div>
                    <div style="color: var(--success); font-size: 2rem; font-weight: 700;">${zoneData.count + Math.floor(Math.random() * 10)}</div>
                </div>
                <div style="padding: 1.25rem; background: linear-gradient(135deg, rgba(251, 191, 36, 0.1), rgba(245, 158, 11, 0.1)); border-radius: 1rem; border: 1px solid rgba(251, 191, 36, 0.2);">
                    <div style="color: var(--text-muted); font-size: 0.875rem; margin-bottom: 0.5rem;">Avg. Stay</div>
                    <div style="color: var(--warning); font-size: 2rem; font-weight: 700;">${Math.floor(45 + Math.random() * 60)}m</div>
                </div>
            </div>
            
            <!-- Top Subjects -->
            <div style="margin-bottom: 2rem;">
                <h3 style="color: var(--primary); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                    <i class="fas fa-book"></i> Top Subjects
                </h3>
                <div style="display: grid; gap: 0.75rem;">
                    ${subjectsHTML || '<p style="color: var(--text-muted); text-align: center; padding: 2rem;">No active study sessions</p>'}
                </div>
            </div>
            
            <!-- Active Students -->
            <div>
                <h3 style="color: var(--primary); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                    <i class="fas fa-users"></i> Active Students (${zoneData.active.length})
                </h3>
                <div style="display: grid; gap: 0.75rem; max-height: 300px; overflow-y: auto; padding-right: 0.5rem;">
                    ${activeUsersHTML || '<p style="color: var(--text-muted); text-align: center; padding: 2rem;">No students currently active</p>'}
                </div>
            </div>
            
            <div style="margin-top: 2rem; padding: 1rem; background: rgba(99, 102, 241, 0.1); border-radius: 0.5rem; border-left: 3px solid var(--primary);">
                <p style="color: var(--text-secondary); font-size: 0.875rem; margin: 0;">
                    <i class="fas fa-info-circle" style="color: var(--primary);"></i>
                    Data updates every 5 seconds. Click on a student to send a study request.
                </p>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close handlers
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => modal.remove());
    closeBtn.addEventListener('mouseenter', function() {
        this.style.background = 'rgba(255, 255, 255, 0.1)';
        this.style.color = 'var(--error)';
    });
    closeBtn.addEventListener('mouseleave', function() {
        this.style.background = 'none';
        this.style.color = 'var(--text-secondary)';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

// Generate Zone Data (Simulated)
function generateZoneData(zoneName) {
    const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Computer Science', 'Biology', 'Economics', 'Literature', 'History'];
    const names = ['Aditya', 'Priya', 'Rahul', 'Sneha', 'Arjun', 'Kavya', 'Rohan', 'Ananya', 'Vikram', 'Diya', 'Karthik', 'Meera'];
    const statuses = ['success', 'warning', 'error', 'info'];
    
    const count = Math.floor(Math.random() * 20) + 5;
    const subjectDistribution = {};
    const activeUsers = [];
    
    for (let i = 0; i < count; i++) {
        const subject = subjects[Math.floor(Math.random() * subjects.length)];
        subjectDistribution[subject] = (subjectDistribution[subject] || 0) + 1;
        
        if (i < 12) {
            activeUsers.push({
                name: names[Math.floor(Math.random() * names.length)] + ' ' + String.fromCharCode(65 + Math.floor(Math.random() * 26)),
                subject: subject,
                status: statuses[Math.floor(Math.random() * statuses.length)]
            });
        }
    }
    
    state.campusPulse[zoneName] = {
        count,
        subjects: subjectDistribution,
        active: activeUsers
    };
    
    return state.campusPulse[zoneName];
}

// Update Campus Pulse Data
function updateCampusPulseData() {
    const zones = ['library', 'cafeteria', 'dormitory', 'acadBuilding'];
    
    zones.forEach(zone => {
        generateZoneData(zone);
    });
    
    // Update UI counts
    const activityCounts = document.querySelectorAll('.activity-count');
    const zoneElements = document.querySelectorAll('.map-zone');
    
    zoneElements.forEach((element, index) => {
        const zoneName = element.dataset.zone;
        const zoneData = state.campusPulse[zoneName];
        
        if (zoneData && activityCounts[index]) {
            activityCounts[index].textContent = `${zoneData.count} active`;
        }
    });
}

// Update Activity Heatmap
function updateActivityHeatmap() {
    const currentHour = new Date().getHours();
    const zones = document.querySelectorAll('.map-zone');
    
    zones.forEach(zone => {
        const zoneName = zone.dataset.zone;
        let intensity = 0.3;
        
        // Library: Peak 9am-11pm
        if (zoneName === 'library' && currentHour >= 9 && currentHour <= 23) {
            intensity = 0.8 + (Math.random() * 0.2);
        }
        // Cafeteria: Peak meal times
        else if (zoneName === 'cafeteria' && (
            (currentHour >= 7 && currentHour <= 9) ||
            (currentHour >= 12 && currentHour <= 14) ||
            (currentHour >= 19 && currentHour <= 21)
        )) {
            intensity = 0.9;
        }
        // Dormitory: Peak late night
        else if (zoneName === 'dormitory' && (currentHour >= 22 || currentHour <= 6)) {
            intensity = 0.7;
        }
        // Academic Building: Peak class hours
        else if (zoneName === 'acadBuilding' && currentHour >= 9 && currentHour <= 17) {
            intensity = 0.85;
        }
        
        zone.style.opacity = intensity.toString();
    });
}

// Proximity Matching
function initializeProximityMatching() {
    // Simulated BLE proximity detection
    // In real implementation, this would use Web Bluetooth API
    
    // Generate mock study groups
    generateStudyGroups();
    
    // Simulate proximity detection every 30 seconds
    setInterval(() => {
        if (state.beaconActive && Math.random() > 0.7) {
            simulateProximityMatch();
        }
    }, 30000);
}

// Generate Study Groups
function generateStudyGroups() {
    const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Computer Science', 'Biology', 'Economics'];
    const topics = ['Problem Set', 'Exam Prep', 'Project Work', 'Concept Review', 'Lab Report', 'Assignment Help'];
    const locations = ['Central Library', 'Mini Library', 'Aibaan Common Room', 'Cafeteria Study Area', 'Academic Building'];
    const names = ['Rohan', 'Priya', 'Arjun', 'Sneha', 'Rahul', 'Kavya', 'Vikram', 'Ananya'];
    
    state.studyGroups = [];
    
    for (let i = 0; i < 5; i++) {
        const subject = subjects[Math.floor(Math.random() * subjects.length)];
        const topic = topics[Math.floor(Math.random() * topics.length)];
        const memberCount = Math.floor(Math.random() * 4) + 1;
        const members = [];
        
        for (let j = 0; j < memberCount; j++) {
            members.push({
                name: names[Math.floor(Math.random() * names.length)] + ' ' + String.fromCharCode(65 + Math.floor(Math.random() * 26)),
                avatar: `https://ui-avatars.com/api/?name=${names[j] || 'User'}&background=random&color=fff`
            });
        }
        
        state.studyGroups.push({
            id: `group_${i + 1}`,
            name: `${subject} ${topic}`,
            subject: subject,
            topic: topic,
            members: members,
            location: locations[Math.floor(Math.random() * locations.length)],
            startedAgo: Math.floor(Math.random() * 120) + 5,
            status: ['active', 'looking'][Math.floor(Math.random() * 2)],
            maxMembers: 6,
            messages: []
        });
    }
    
    updateStudyGroupsUI();
}

// Update Study Groups UI
function updateStudyGroupsUI() {
    const groupsList = document.querySelector('.study-groups-list');
    if (!groupsList) return;
    
    groupsList.innerHTML = state.studyGroups.map(group => `
        <div class="study-group-item" data-group-id="${group.id}">
            <div class="group-header">
                <div class="group-avatar-stack">
                    ${group.members.slice(0, 2).map(member => `
                        <img src="${member.avatar}" alt="${member.name}">
                    `).join('')}
                    ${group.members.length > 2 ? `<span class="avatar-count">+${group.members.length - 2}</span>` : ''}
                </div>
                <div class="group-info">
                    <h4>${group.name}</h4>
                    <p>${group.topic}</p>
                </div>
                <div class="group-status">
                    <span class="status-dot ${group.status === 'active' ? 'green' : 'blue'} pulse"></span>
                </div>
            </div>
            <div class="group-meta">
                <span><i class="fas fa-map-marker-alt"></i> ${group.location}</span>
                <span><i class="fas fa-clock"></i> ${formatTimeAgo(group.startedAgo)}</span>
                <span><i class="fas fa-users"></i> ${group.members.length}/${group.maxMembers}</span>
            </div>
            <div style="display: flex; gap: 0.5rem; margin-top: 0.75rem;">
                <button class="btn btn-sm btn-primary join-btn" style="flex: 1;">
                    <i class="fas fa-sign-in-alt"></i> Join Group
                </button>
                <button class="btn btn-sm btn-outline view-group-btn" style="flex: 1;">
                    <i class="fas fa-eye"></i> View Details
                </button>
            </div>
        </div>
    `).join('');
    
    // Add event listeners
    document.querySelectorAll('.join-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const groupId = this.closest('.study-group-item').dataset.groupId;
            joinStudyGroup(groupId);
        });
    });
    
    document.querySelectorAll('.view-group-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const groupId = this.closest('.study-group-item').dataset.groupId;
            showGroupDetails(groupId);
        });
    });
}

// Format Time Ago
function formatTimeAgo(minutes) {
    if (minutes < 1) return 'Just started';
    if (minutes < 60) return `Started ${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    return `Started ${hours}h ${minutes % 60}m ago`;
}

// Join Study Group
function joinStudyGroup(groupId) {
    const group = state.studyGroups.find(g => g.id === groupId);
    if (!group) return;
    
    if (group.members.length >= group.maxMembers) {
        showNotification('⚠️ This group is full', 'error');
        return;
    }
    
    // Add user to group
    group.members.push({
        name: 'You',
        avatar: 'https://ui-avatars.com/api/?name=You&background=6366f1&color=fff'
    });
    
    showNotification(`✅ Successfully joined "${group.name}"!`, 'success');
    updateStudyGroupsUI();
    
    // Open group chat
    setTimeout(() => {
        showGroupChat(groupId);
    }, 1000);
}

// Show Group Details
function showGroupDetails(groupId) {
    const group = state.studyGroups.find(g => g.id === groupId);
    if (!group) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.85);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(8px);
        animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div style="
            background: var(--dark-card);
            padding: 2.5rem;
            border-radius: 1.5rem;
            border: 2px solid var(--primary);
            box-shadow: 0 25px 70px rgba(0, 0, 0, 0.7);
            max-width: 600px;
            width: 90%;
            animation: slideUp 0.3s ease;
        ">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h2 style="color: var(--primary); display: flex; align-items: center; gap: 0.75rem;">
                    <i class="fas fa-users"></i>
                    ${group.name}
                </h2>
                <button class="close-modal" style="
                    background: none;
                    border: none;
                    color: var(--text-secondary);
                    font-size: 1.5rem;
                    cursor: pointer;
                    padding: 0.5rem;
                    border-radius: 0.5rem;
                    transition: all 0.3s;
                " title="Close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div style="display: grid; gap: 1.5rem;">
                <!-- Group Info -->
                <div style="padding: 1.5rem; background: var(--dark-bg); border-radius: 1rem;">
                    <div style="display: grid; gap: 1rem;">
                        <div style="display: flex; justify-content: space-between;">
                            <span style="color: var(--text-muted);">Subject</span>
                            <span style="color: var(--primary); font-weight: 600;">${group.subject}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span style="color: var(--text-muted);">Topic</span>
                            <span style="color: var(--text-secondary);">${group.topic}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span style="color: var(--text-muted);">Location</span>
                            <span style="color: var(--text-secondary);"><i class="fas fa-map-marker-alt"></i> ${group.location}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span style="color: var(--text-muted);">Duration</span>
                            <span style="color: var(--text-secondary);">${formatTimeAgo(group.startedAgo)}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span style="color: var(--text-muted);">Capacity</span>
                            <span style="color: var(--${group.members.length >= group.maxMembers ? 'error' : 'success'});">${group.members.length}/${group.maxMembers} members</span>
                        </div>
                    </div>
                </div>
                
                <!-- Members List -->
                <div>
                    <h3 style="color: var(--primary); margin-bottom: 1rem; font-size: 1.1rem;">
                        Members (${group.members.length})
                    </h3>
                    <div style="display: grid; gap: 0.75rem; max-height: 250px; overflow-y: auto;">
                        ${group.members.map(member => `
                            <div style="display: flex; align-items: center; gap: 1rem; padding: 1rem; background: var(--dark-bg); border-radius: 0.75rem;">
                                <img src="${member.avatar}" style="width: 45px; height: 45px; border-radius: 50%; border: 2px solid var(--primary);">
                                <div style="flex: 1;">
                                    <div style="color: var(--text-primary); font-weight: 500;">${member.name}</div>
                                    <div style="color: var(--text-muted); font-size: 0.875rem;">Active member</div>
                                </div>
                                <div style="width: 8px; height: 8px; border-radius: 50%; background: var(--success);"></div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <!-- Actions -->
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <button class="btn btn-primary" onclick="document.querySelector('.modal-overlay').remove(); joinStudyGroup('${group.id}');">
                        <i class="fas fa-sign-in-alt"></i> Join Group
                    </button>
                    <button class="btn btn-outline" onclick="document.querySelector('.modal-overlay').remove(); showGroupChat('${group.id}');">
                        <i class="fas fa-comments"></i> Open Chat
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

// Show Group Chat
function showGroupChat(groupId) {
    const group = state.studyGroups.find(g => g.id === groupId);
    if (!group) return;
    
    const chatModal = document.createElement('div');
    chatModal.className = 'modal-overlay chat-modal';
    chatModal.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.85);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(8px);
        animation: fadeIn 0.3s ease;
    `;
    
    chatModal.innerHTML = `
        <div style="
            background: var(--dark-card);
            border-radius: 1.5rem;
            border: 2px solid var(--primary);
            box-shadow: 0 25px 70px rgba(0, 0, 0, 0.7);
            max-width: 700px;
            width: 90%;
            height: 80vh;
            display: flex;
            flex-direction: column;
            animation: slideUp 0.3s ease;
        ">
            <!-- Chat Header -->
            <div style="padding: 1.5rem; border-bottom: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <h3 style="color: var(--primary); margin-bottom: 0.25rem;">${group.name}</h3>
                    <p style="color: var(--text-muted); font-size: 0.875rem;">${group.members.length} members • ${group.location}</p>
                </div>
                <button class="close-chat" style="
                    background: none;
                    border: none;
                    color: var(--text-secondary);
                    font-size: 1.5rem;
                    cursor: pointer;
                    padding: 0.5rem;
                    border-radius: 0.5rem;
                    transition: all 0.3s;
                " title="Close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <!-- Chat Messages -->
            <div class="chat-messages" style="
                flex: 1;
                padding: 1.5rem;
                overflow-y: auto;
                display: flex;
                flex-direction: column;
                gap: 1rem;
            ">
                <div style="text-align: center; padding: 1rem; color: var(--text-muted); font-size: 0.875rem;">
                    <i class="fas fa-info-circle"></i> Chat started ${formatTimeAgo(group.startedAgo)}
                </div>
                ${generateChatMessages(group).join('')}
            </div>
            
            <!-- Chat Input -->
            <div style="padding: 1.5rem; border-top: 1px solid rgba(255,255,255,0.1);">
                <div style="display: flex; gap: 0.75rem;">
                    <input type="text" class="chat-input" placeholder="Type your message..." style="
                        flex: 1;
                        padding: 0.875rem 1.25rem;
                        background: var(--dark-bg);
                        border: 1px solid rgba(255,255,255,0.1);
                        border-radius: 2rem;
                        color: var(--text-primary);
                        font-size: 0.9375rem;
                        outline: none;
                        transition: all 0.3s;
                    ">
                    <button class="btn btn-primary send-message" style="
                        border-radius: 50%;
                        width: 50px;
                        height: 50px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        padding: 0;
                    ">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(chatModal);
    
    // Event listeners
    const chatInput = chatModal.querySelector('.chat-input');
    const sendBtn = chatModal.querySelector('.send-message');
    const messagesContainer = chatModal.querySelector('.chat-messages');
    const closeBtn = chatModal.querySelector('.close-chat');
    
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        const messageEl = document.createElement('div');
        messageEl.style.cssText = 'display: flex; justify-content: flex-end;';
        messageEl.innerHTML = `
            <div style="max-width: 70%; padding: 0.875rem 1.25rem; background: linear-gradient(135deg, var(--primary), var(--secondary)); border-radius: 1.25rem 1.25rem 0.25rem 1.25rem; animation: slideInRight 0.3s ease;">
                <div style="color: white; margin-bottom: 0.25rem;">${message}</div>
                <div style="color: rgba(255,255,255,0.7); font-size: 0.75rem; text-align: right;">Just now</div>
            </div>
        `;
        
        messagesContainer.appendChild(messageEl);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        chatInput.value = '';
        
        // Simulate response
        setTimeout(() => {
            const responseEl = document.createElement('div');
            responseEl.style.cssText = 'display: flex; justify-content: flex-start;';
            responseEl.innerHTML = `
                <div style="max-width: 70%; padding: 0.875rem 1.25rem; background: var(--dark-bg); border-radius: 1.25rem 1.25rem 1.25rem 0.25rem; animation: slideInLeft 0.3s ease;">
                    <div style="color: var(--primary); font-weight: 600; font-size: 0.875rem; margin-bottom: 0.25rem;">${group.members[0].name}</div>
                    <div style="color: var(--text-primary); margin-bottom: 0.25rem;">Got it! Thanks for sharing.</div>
                    <div style="color: var(--text-muted); font-size: 0.75rem;">Just now</div>
                </div>
            `;
            messagesContainer.appendChild(responseEl);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }, 1500);
    }
    
    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
    
    chatInput.addEventListener('focus', function() {
        this.style.borderColor = 'var(--primary)';
        this.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
    });
    
    chatInput.addEventListener('blur', function() {
        this.style.borderColor = 'rgba(255,255,255,0.1)';
        this.style.boxShadow = 'none';
    });
    
    closeBtn.addEventListener('click', () => chatModal.remove());
    chatModal.addEventListener('click', (e) => {
        if (e.target === chatModal) chatModal.remove();
    });
    
    // Focus input
    setTimeout(() => chatInput.focus(), 300);
}

// Generate Chat Messages
function generateChatMessages(group) {
    const sampleMessages = [
        { sender: group.members[0]?.name, message: "Hey everyone! Ready to tackle this topic?", time: "45 min ago" },
        { sender: group.members[1]?.name, message: "Yes! I'm stuck on question 3, can we start there?", time: "43 min ago" },
        { sender: group.members[0]?.name, message: "Sure! Let me share my notes on that.", time: "40 min ago" },
        { sender: group.members[2]?.name, message: "This is really helpful, thanks!", time: "35 min ago" }
    ];
    
    return sampleMessages.map(msg => `
        <div style="display: flex; justify-content: flex-start;">
            <div style="max-width: 70%; padding: 0.875rem 1.25rem; background: var(--dark-bg); border-radius: 1.25rem 1.25rem 1.25rem 0.25rem;">
                <div style="color: var(--primary); font-weight: 600; font-size: 0.875rem; margin-bottom: 0.25rem;">${msg.sender}</div>
                <div style="color: var(--text-primary); margin-bottom: 0.25rem;">${msg.message}</div>
                <div style="color: var(--text-muted); font-size: 0.75rem;">${msg.time}</div>
            </div>
        </div>
    `);
}

function simulateProximityMatch() {
    const modal = document.getElementById('proximityModal');
    if (modal) {
        modal.classList.add('show');
        
        // Play a subtle sound (optional)
        // const audio = new Audio('sounds/match-found.mp3');
        // audio.play().catch(e => console.log('Audio play prevented'));
        
        // Vibrate if supported
        if (navigator.vibrate) {
            navigator.vibrate([200, 100, 200]);
        }
        
        // Auto-close after 10 seconds
        setTimeout(() => {
            modal.classList.remove('show');
        }, 10000);
    }
}

// Notifications
function initializeNotifications() {
    // Load notifications from localStorage
    loadNotifications();
    
    // Update notification badge
    updateNotificationBadge();
    
    const notificationBtn = document.querySelector('.icon-btn .fa-bell');
    if (notificationBtn) {
        notificationBtn.closest('.icon-btn').addEventListener('click', function() {
            showNotificationCenter();
        });
    }
    
    // Generate some initial notifications
    if (state.notifications.length === 0) {
        addNotification('Welcome to Lumi! 👋', 'Get started by activating your beacon.', 'info', 'high');
        addNotification('New Study Group Available', 'Calculus group forming at Central Library', 'success', 'medium');
    }
    
    // Simulate real-time notifications
    setInterval(() => {
        if (Math.random() > 0.9 && state.beaconActive) {
            const messages = [
                { title: 'Proximity Match Found!', body: 'Someone nearby is studying the same subject', type: 'success', priority: 'high' },
                { title: 'Study Reminder', body: 'You\'ve been studying for 45 minutes. Take a break?', type: 'info', priority: 'low' },
                { title: 'New Group Joined', body: 'Alex joined your study group', type: 'success', priority: 'medium' }
            ];
            const msg = messages[Math.floor(Math.random() * messages.length)];
            addNotification(msg.title, msg.body, msg.type, msg.priority);
        }
    }, 60000); // Every minute
}

// Load Notifications
function loadNotifications() {
    const saved = localStorage.getItem('lumi_notifications');
    if (saved) {
        try {
            state.notifications = JSON.parse(saved);
        } catch (e) {
            state.notifications = [];
        }
    }
}

// Add Notification
function addNotification(title, body, type = 'info', priority = 'medium') {
    const notification = {
        id: `notif_${Date.now()}`,
        title,
        body,
        type,
        priority,
        timestamp: Date.now(),
        read: false
    };
    
    state.notifications.unshift(notification);
    
    // Keep only last 50 notifications
    if (state.notifications.length > 50) {
        state.notifications = state.notifications.slice(0, 50);
    }
    
    localStorage.setItem('lumi_notifications', JSON.stringify(state.notifications));
    updateNotificationBadge();
    
    // Show toast
    showNotificationToast(notification);
}

// Show Notification Toast
function showNotificationToast(notification) {
    const toast = document.createElement('div');
    toast.className = 'notification-toast';
    toast.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        max-width: 350px;
        background: var(--dark-card);
        border: 1px solid var(--${notification.type});
        border-left: 4px solid var(--${notification.type});
        border-radius: 0.75rem;
        padding: 1rem 1.25rem;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
        cursor: pointer;
    `;
    
    const icon = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    }[notification.type] || 'fa-bell';
    
    toast.innerHTML = `
        <div style="display: flex; gap: 0.75rem; align-items: start;">
            <i class="fas ${icon}" style="color: var(--${notification.type}); font-size: 1.25rem; margin-top: 0.125rem;"></i>
            <div style="flex: 1;">
                <div style="color: var(--text-primary); font-weight: 600; margin-bottom: 0.25rem;">${notification.title}</div>
                <div style="color: var(--text-secondary); font-size: 0.875rem;">${notification.body}</div>
            </div>
            <button class="close-toast" style="background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 0; font-size: 1.25rem;">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    toast.querySelector('.close-toast').addEventListener('click', (e) => {
        e.stopPropagation();
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    });
    
    toast.addEventListener('click', () => {
        toast.remove();
        showNotificationCenter();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }
    }, 5000);
    
    // Vibrate if supported
    if (navigator.vibrate) {
        navigator.vibrate(200);
    }
}

// Update Notification Badge
function updateNotificationBadge() {
    const unreadCount = state.notifications.filter(n => !n.read).length;
    const bellIcon = document.querySelector('.icon-btn .fa-bell');
    
    if (!bellIcon) return;
    
    let badge = bellIcon.parentElement.querySelector('.notification-badge');
    
    if (unreadCount > 0) {
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'notification-badge';
            badge.style.cssText = `
                position: absolute;
                top: -5px;
                right: -5px;
                background: var(--error);
                color: white;
                font-size: 0.75rem;
                font-weight: 700;
                padding: 0.125rem 0.4rem;
                border-radius: 1rem;
                min-width: 18px;
                text-align: center;
                animation: pulse 2s infinite;
            `;
            bellIcon.parentElement.style.position = 'relative';
            bellIcon.parentElement.appendChild(badge);
        }
        badge.textContent = unreadCount > 99 ? '99+' : unreadCount;
    } else if (badge) {
        badge.remove();
    }
}

// Show Notification Center
function showNotificationCenter() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay notification-center';
    modal.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.85);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(8px);
        animation: fadeIn 0.3s ease;
    `;
    
    const filterButtons = ['all', 'unread', 'success', 'info', 'warning', 'error'];
    let activeFilter = 'all';
    
    function renderNotifications(filter = 'all') {
        let filtered = state.notifications;
        
        if (filter === 'unread') {
            filtered = state.notifications.filter(n => !n.read);
        } else if (filter !== 'all') {
            filtered = state.notifications.filter(n => n.type === filter);
        }
        
        const notifList = modal.querySelector('.notifications-list');
        if (!notifList) return;
        
        if (filtered.length === 0) {
            notifList.innerHTML = `
                <div style="text-align: center; padding: 3rem; color: var(--text-muted);">
                    <i class="fas fa-inbox" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                    <p>No notifications</p>
                </div>
            `;
            return;
        }
        
        notifList.innerHTML = filtered.map(notif => {
            const icon = {
                success: 'fa-check-circle',
                error: 'fa-exclamation-circle',
                warning: 'fa-exclamation-triangle',
                info: 'fa-info-circle'
            }[notif.type] || 'fa-bell';
            
            const timeAgo = formatNotificationTime(notif.timestamp);
            
            return `
                <div class="notification-item ${notif.read ? 'read' : 'unread'}" data-id="${notif.id}" style="
                    padding: 1rem 1.25rem;
                    border-bottom: 1px solid rgba(255,255,255,0.05);
                    cursor: pointer;
                    transition: all 0.3s;
                    background: ${notif.read ? 'transparent' : 'rgba(99, 102, 241, 0.05)'};
                    border-left: 3px solid ${notif.read ? 'transparent' : `var(--${notif.type})`};
                ">
                    <div style="display: flex; gap: 1rem; align-items: start;">
                        <i class="fas ${icon}" style="color: var(--${notif.type}); font-size: 1.25rem; margin-top: 0.25rem;"></i>
                        <div style="flex: 1;">
                            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.25rem;">
                                <div style="color: var(--text-primary); font-weight: ${notif.read ? '500' : '600'};">${notif.title}</div>
                                <div style="color: var(--text-muted); font-size: 0.75rem; white-space: nowrap; margin-left: 1rem;">${timeAgo}</div>
                            </div>
                            <div style="color: var(--text-secondary); font-size: 0.875rem; opacity: ${notif.read ? '0.7' : '1'};">${notif.body}</div>
                        </div>
                        <button class="delete-notif" data-id="${notif.id}" style="
                            background: none;
                            border: none;
                            color: var(--text-muted);
                            cursor: pointer;
                            padding: 0.25rem;
                            opacity: 0.5;
                            transition: all 0.3s;
                        " title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');
        
        // Add event listeners
        modal.querySelectorAll('.notification-item').forEach(item => {
            item.addEventListener('click', function(e) {
                if (!e.target.closest('.delete-notif')) {
                    const id = this.dataset.id;
                    markNotificationRead(id);
                    this.classList.remove('unread');
                    this.classList.add('read');
                    this.style.background = 'transparent';
                    this.style.borderLeft = '3px solid transparent';
                    const title = this.querySelector('div > div > div:first-child');
                    if (title) title.style.fontWeight = '500';
                }
            });
            
            item.addEventListener('mouseenter', function() {
                this.style.background = 'rgba(99, 102, 241, 0.1)';
            });
            
            item.addEventListener('mouseleave', function() {
                const isRead = this.classList.contains('read');
                this.style.background = isRead ? 'transparent' : 'rgba(99, 102, 241, 0.05)';
            });
        });
        
        modal.querySelectorAll('.delete-notif').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const id = this.dataset.id;
                deleteNotification(id);
                this.closest('.notification-item').style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => renderNotifications(activeFilter), 300);
            });
            
            btn.addEventListener('mouseenter', function() {
                this.style.opacity = '1';
                this.style.color = 'var(--error)';
            });
            
            btn.addEventListener('mouseleave', function() {
                this.style.opacity = '0.5';
                this.style.color = 'var(--text-muted)';
            });
        });
    }
    
    modal.innerHTML = `
        <div style="
            background: var(--dark-card);
            border-radius: 1.5rem;
            border: 2px solid var(--primary);
            box-shadow: 0 25px 70px rgba(0, 0, 0, 0.7);
            max-width: 700px;
            width: 90%;
            max-height: 85vh;
            display: flex;
            flex-direction: column;
            animation: slideUp 0.3s ease;
        ">
            <!-- Header -->
            <div style="padding: 1.5rem 2rem; border-bottom: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <h2 style="color: var(--primary); margin-bottom: 0.25rem; display: flex; align-items: center; gap: 0.5rem;">
                        <i class="fas fa-bell"></i>
                        Notifications
                    </h2>
                    <p style="color: var(--text-muted); font-size: 0.875rem;">${state.notifications.filter(n => !n.read).length} unread</p>
                </div>
                <button class="close-center" style="
                    background: none;
                    border: none;
                    color: var(--text-secondary);
                    font-size: 1.5rem;
                    cursor: pointer;
                    padding: 0.5rem;
                    border-radius: 0.5rem;
                    transition: all 0.3s;
                " title="Close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <!-- Filters -->
            <div style="padding: 1rem 2rem; border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; gap: 0.5rem; overflow-x: auto;">
                ${filterButtons.map(filter => `
                    <button class="filter-notif ${filter === 'all' ? 'active' : ''}" data-filter="${filter}" style="
                        padding: 0.5rem 1rem;
                        background: ${filter === 'all' ? 'var(--primary)' : 'var(--dark-bg)'};
                        border: 1px solid ${filter === 'all' ? 'var(--primary)' : 'rgba(255,255,255,0.1)'};
                        color: ${filter === 'all' ? 'white' : 'var(--text-secondary)'};
                        border-radius: 2rem;
                        font-size: 0.875rem;
                        cursor: pointer;
                        white-space: nowrap;
                        transition: all 0.3s;
                    ">
                        ${filter.charAt(0).toUpperCase() + filter.slice(1)}
                    </button>
                `).join('')}
            </div>
            
            <!-- Actions -->
            <div style="padding: 0.75rem 2rem; border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; justify-content: space-between; align-items: center;">
                <button class="mark-all-read" style="
                    background: none;
                    border: none;
                    color: var(--primary);
                    cursor: pointer;
                    font-size: 0.875rem;
                    padding: 0.5rem;
                    transition: all 0.3s;
                ">
                    <i class="fas fa-check-double"></i> Mark all read
                </button>
                <button class="clear-all" style="
                    background: none;
                    border: none;
                    color: var(--error);
                    cursor: pointer;
                    font-size: 0.875rem;
                    padding: 0.5rem;
                    transition: all 0.3s;
                ">
                    <i class="fas fa-trash-alt"></i> Clear all
                </button>
            </div>
            
            <!-- Notifications List -->
            <div class="notifications-list" style="
                flex: 1;
                overflow-y: auto;
            ">
                <!-- Will be populated by renderNotifications() -->
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Initial render
    renderNotifications('all');
    
    // Filter buttons
    modal.querySelectorAll('.filter-notif').forEach(btn => {
        btn.addEventListener('click', function() {
            modal.querySelectorAll('.filter-notif').forEach(b => {
                b.style.background = 'var(--dark-bg)';
                b.style.borderColor = 'rgba(255,255,255,0.1)';
                b.style.color = 'var(--text-secondary)';
                b.classList.remove('active');
            });
            
            this.style.background = 'var(--primary)';
            this.style.borderColor = 'var(--primary)';
            this.style.color = 'white';
            this.classList.add('active');
            
            activeFilter = this.dataset.filter;
            renderNotifications(activeFilter);
        });
    });
    
    // Mark all read
    modal.querySelector('.mark-all-read').addEventListener('click', function() {
        state.notifications.forEach(n => n.read = true);
        localStorage.setItem('lumi_notifications', JSON.stringify(state.notifications));
        updateNotificationBadge();
        renderNotifications(activeFilter);
        showNotification('All notifications marked as read', 'success');
    });
    
    // Clear all
    modal.querySelector('.clear-all').addEventListener('click', function() {
        if (confirm('Are you sure you want to delete all notifications?')) {
            state.notifications = [];
            localStorage.setItem('lumi_notifications', JSON.stringify(state.notifications));
            updateNotificationBadge();
            renderNotifications(activeFilter);
        }
    });
    
    // Close button
    const closeBtn = modal.querySelector('.close-center');
    closeBtn.addEventListener('click', () => modal.remove());
    closeBtn.addEventListener('mouseenter', function() {
        this.style.background = 'rgba(255, 255, 255, 0.1)';
        this.style.color = 'var(--error)';
    });
    closeBtn.addEventListener('mouseleave', function() {
        this.style.background = 'none';
        this.style.color = 'var(--text-secondary)';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

// Mark Notification as Read
function markNotificationRead(id) {
    const notif = state.notifications.find(n => n.id === id);
    if (notif) {
        notif.read = true;
        localStorage.setItem('lumi_notifications', JSON.stringify(state.notifications));
        updateNotificationBadge();
    }
}

// Delete Notification
function deleteNotification(id) {
    state.notifications = state.notifications.filter(n => n.id !== id);
    localStorage.setItem('lumi_notifications', JSON.stringify(state.notifications));
    updateNotificationBadge();
}

// Format Notification Time
function formatNotificationTime(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    
    return new Date(timestamp).toLocaleDateString();
}

// Setup Event Listeners
function setupEventListeners() {
    // Join Group buttons
    document.querySelectorAll('.join-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const groupName = this.closest('.study-group-item').querySelector('h4').textContent;
            const groupLocation = this.closest('.study-group-item').querySelector('.group-meta span:first-child').textContent;
            
            // Disable button and show loading
            this.disabled = true;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Joining...';
            
            // Simulate joining
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-check"></i> Joined!';
                this.style.background = 'var(--beacon-green)';
                showNotification(`Successfully joined ${groupName}! Meeting at ${groupLocation}`, 'success');
                
                // Update stats
                const partnerCount = document.querySelector('.stat-card:nth-child(2) .stat-value');
                if (partnerCount) {
                    const current = parseInt(partnerCount.textContent);
                    partnerCount.textContent = current + 1;
                }
            }, 1500);
        });
    });
    
    // Modal close
    const modalClose = document.querySelector('.modal-close');
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            document.getElementById('proximityModal').classList.remove('show');
        });
    }
    
    // Modal background click
    const modal = document.getElementById('proximityModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('show');
            }
        });
    }
    
    // Send Nudge button
    const sendNudgeBtn = document.querySelector('.match-modal .btn-primary');
    if (sendNudgeBtn) {
        sendNudgeBtn.addEventListener('click', function() {
            // Haptic feedback
            if (navigator.vibrate) {
                navigator.vibrate(50);
            }
            showNotification('Nudge sent! 👋 They will receive a gentle vibration.', 'success');
            document.getElementById('proximityModal').classList.remove('show');
            
            // Show confirmation animation
            this.innerHTML = '<i class="fas fa-check-circle"></i> Sent!';
            this.style.background = 'var(--beacon-green)';
        });
    }
    
    // Dismiss match
    const dismissBtn = document.querySelector('.match-modal .btn-outline');
    if (dismissBtn) {
        dismissBtn.addEventListener('click', function() {
            document.getElementById('proximityModal').classList.remove('show');
            showNotification('Match dismissed. You can always find them in Campus Pulse.', 'info');
        });
    }
    
    // Sidebar navigation items
    document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active from all
            document.querySelectorAll('.sidebar-nav .nav-item').forEach(i => i.classList.remove('active'));
            
            // Add active to clicked
            this.classList.add('active');
            
            // Get the section name
            const sectionName = this.querySelector('span').textContent;
            showNotification(`Navigating to ${sectionName}...`, 'info');
            
            // Scroll to relevant section or show coming soon
            if (sectionName === 'Dashboard') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                showNotification(`${sectionName} section - Full feature coming soon!`, 'info');
            }
        });
    });
    
    // Top bar notification button
    const notifBtn = document.querySelector('.icon-btn .fa-bell');
    if (notifBtn) {
        notifBtn.closest('.icon-btn').addEventListener('click', function() {
            showNotification('You have 3 new notifications:\n• New match nearby\n• Study group started\n• Achievement unlocked', 'info');
            
            // Remove notification dot
            const dot = this.querySelector('.notification-dot');
            if (dot) {
                dot.style.display = 'none';
            }
        });
    }
    
    // Settings button
    const settingsBtn = document.querySelector('.icon-btn .fa-cog');
    if (settingsBtn) {
        settingsBtn.closest('.icon-btn').addEventListener('click', function() {
            showNotification('Settings panel - Coming soon! You can configure notifications, privacy, and beacon preferences.', 'info');
        });
    }
    
    // Search bar
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('focus', function() {
            this.placeholder = 'Try searching: Calculus, Library, Data Structures...';
        });
        
        searchInput.addEventListener('blur', function() {
            this.placeholder = 'Search subjects, students, or locations...';
        });
        
        searchInput.addEventListener('input', function(e) {
            if (e.target.value.length > 2) {
                // Show search suggestions (simulated)
                console.log('Searching for:', e.target.value);
            }
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && this.value.trim()) {
                showNotification(`Searching for "${this.value}"... Found 5 results!`, 'success');
                this.value = '';
            }
        });
    }
    
    // Map zones - make fully interactive
    document.querySelectorAll('.map-zone').forEach(zone => {
        zone.addEventListener('click', function() {
            const zoneName = this.querySelector('h4').textContent;
            const activeCount = this.querySelector('.activity-count').textContent;
            const subjects = Array.from(this.querySelectorAll('.tag')).map(t => t.textContent).join(', ');
            
            showNotification(`📍 ${zoneName}\n${activeCount}\nActive subjects: ${subjects}`, 'info');
            
            // Visual feedback
            this.style.transform = 'scale(1.02)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
    
    // User profile click
    const userProfile = document.querySelector('.user-profile');
    if (userProfile) {
        userProfile.addEventListener('click', function() {
            showNotification('Profile settings - View your stats, achievements, and account settings', 'info');
        });
    }
    
    // View All link in activity
    const viewAllLink = document.querySelector('.view-all-link');
    if (viewAllLink) {
        viewAllLink.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Loading complete activity history...', 'info');
        });
    }
}

// Utility function to show notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ',
        warning: '⚠'
    };
    
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        info: '#6366f1',
        warning: '#f59e0b'
    };
    
    const icon = icons[type] || 'ℹ';
    
    notification.innerHTML = `
        <span style="margin-right: 10px; font-size: 1.2rem;">${icon}</span>
        <span style="white-space: pre-line;">${message}</span>
        <button class="notification-close" style="
            margin-left: auto;
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            padding: 0 0.5rem;
            opacity: 0.7;
            transition: opacity 0.2s;
        ">&times;</button>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${colors[type] || '#6366f1'};
        color: white;
        border-radius: 0.75rem;
        box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        display: flex;
        align-items: center;
        font-weight: 500;
        max-width: 400px;
        min-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('mouseenter', () => closeBtn.style.opacity = '1');
    closeBtn.addEventListener('mouseleave', () => closeBtn.style.opacity = '0.7');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, message.length > 100 ? 5000 : 3000); // Longer for longer messages
}

// Simulate real-time data updates
setInterval(() => {
    // Update online students count
    const onlineCount = document.querySelector('.status-value');
    if (onlineCount && onlineCount.textContent !== '--:--') {
        const currentCount = parseInt(onlineCount.textContent) || 47;
        const change = Math.floor(Math.random() * 7) - 3;
        const newCount = Math.max(30, Math.min(80, currentCount + change));
        onlineCount.textContent = newCount;
    }
}, 15000);

// Add interactive stats cards
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const statCards = document.querySelectorAll('.stat-card');
        statCards.forEach((card, index) => {
            card.style.cursor = 'pointer';
            card.addEventListener('click', function() {
                // Haptic feedback
                if (navigator.vibrate) {
                    navigator.vibrate(30);
                }
                
                // Animation
                this.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
                
                // Show analytics dashboard
                showAnalyticsDashboard(index);
            });
        });
    }, 1000);
});

// Show Analytics Dashboard
function showAnalyticsDashboard(cardIndex) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay analytics-modal';
    modal.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.85);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(8px);
        animation: fadeIn 0.3s ease;
    `;
    
    // Generate analytics data
    const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const subjects = Object.keys(state.subjectHistory).length > 0 ? Object.keys(state.subjectHistory) : ['Mathematics', 'Physics', 'Computer Science'];
    
    // Weekly study time (simulated)
    const weeklyData = weekDays.map(() => Math.floor(Math.random() * 120) + 30);
    const maxHours = Math.max(...weeklyData);
    
    // Subject distribution
    const subjectData = subjects.slice(0, 5).map(subject => ({
        name: subject,
        hours: Math.floor(Math.random() * 20) + 5,
        sessions: Math.floor(Math.random() * 15) + 3
    }));
    const totalSubjectHours = subjectData.reduce((sum, s) => sum + s.hours, 0);
    
    // Productivity insights
    const totalHours = Math.floor(state.totalStudyMinutes / 60);
    const avgSessionLength = totalHours > 0 ? Math.floor(state.totalStudyMinutes / Math.max(1, state.studyStreak)) : 45;
    const weeklyGoalProgress = Math.min(100, Math.floor((totalHours / (state.analytics.weeklyGoal / 60)) * 100));
    
    const modalContent = cardIndex === 0 ? `
        <!-- Streak Analytics -->
        <h2 style="color: var(--primary); margin-bottom: 2rem; display: flex; align-items: center; gap: 0.75rem;">
            <span style="font-size: 2.5rem;">🔥</span>
            <div>
                <div>${state.studyStreak} Day Streak</div>
                <p style="font-size: 0.875rem; color: var(--text-muted); font-weight: normal; margin-top: 0.25rem;">Keep studying daily to maintain your streak!</p>
            </div>
        </h2>
        
        <div style="display: grid; gap: 1.5rem;">
            <!-- Weekly Activity -->
            <div style="padding: 1.5rem; background: var(--dark-bg); border-radius: 1rem;">
                <h3 style="color: var(--primary); margin-bottom: 1rem; font-size: 1.1rem;">📅 This Week's Activity</h3>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; height: 150px; gap: 0.75rem;">
                    ${weekDays.map((day, i) => `
                        <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
                            <div style="flex: 1; width: 100%; background: linear-gradient(to top, var(--primary), var(--secondary)); border-radius: 0.5rem 0.5rem 0 0; position: relative; height: ${(weeklyData[i] / maxHours) * 100}%;">
                                <span style="position: absolute; top: -20px; left: 50%; transform: translateX(-50%); font-size: 0.75rem; color: var(--text-secondary);">${weeklyData[i]}m</span>
                            </div>
                            <span style="font-size: 0.75rem; color: var(--text-muted);">${day}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <!-- Streak Stats -->
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
                <div style="padding: 1.25rem; background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(34, 197, 94, 0.1)); border-radius: 1rem; border: 1px solid rgba(16, 185, 129, 0.2);">
                    <div style="color: var(--text-muted); font-size: 0.875rem; margin-bottom: 0.5rem;">Current Streak</div>
                    <div style="color: var(--success); font-size: 2rem; font-weight: 700;">${state.studyStreak} days</div>
                </div>
                <div style="padding: 1.25rem; background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(99, 102, 241, 0.1)); border-radius: 1rem; border: 1px solid rgba(59, 130, 246, 0.2);">
                    <div style="color: var(--text-muted); font-size: 0.875rem; margin-bottom: 0.5rem;">Best Streak</div>
                    <div style="color: var(--info); font-size: 2rem; font-weight: 700;">${Math.max(state.studyStreak, Math.floor(Math.random() * 10) + state.studyStreak)} days</div>
                </div>
                <div style="padding: 1.25rem; background: linear-gradient(135deg, rgba(251, 191, 36, 0.1), rgba(245, 158, 11, 0.1)); border-radius: 1rem; border: 1px solid rgba(251, 191, 36, 0.2);">
                    <div style="color: var(--text-muted); font-size: 0.875rem; margin-bottom: 0.5rem;">Total Study Days</div>
                    <div style="color: var(--warning); font-size: 2rem; font-weight: 700;">${state.studyStreak + Math.floor(Math.random() * 20)}</div>
                </div>
                <div style="padding: 1.25rem; background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(168, 85, 247, 0.1)); border-radius: 1rem; border: 1px solid rgba(139, 92, 246, 0.2);">
                    <div style="color: var(--text-muted); font-size: 0.875rem; margin-bottom: 0.5rem;">Avg. Session</div>
                    <div style="color: var(--secondary); font-size: 2rem; font-weight: 700;">${avgSessionLength}m</div>
                </div>
            </div>
            
            <div style="padding: 1rem; background: rgba(16, 185, 129, 0.1); border-radius: 0.5rem; border-left: 3px solid var(--success);">
                <p style="color: var(--text-secondary); font-size: 0.875rem; margin: 0;">
                    <i class="fas fa-lightbulb" style="color: var(--success);"></i>
                    <strong style="color: var(--success);">Pro Tip:</strong> Study at the same time each day to build a stronger habit!
                </p>
            </div>
        </div>
    ` : cardIndex === 2 ? `
        <!-- Study Time Analytics -->
        <h2 style="color: var(--primary); margin-bottom: 2rem; display: flex; align-items: center; gap: 0.75rem;">
            <span style="font-size: 2.5rem;">⏰</span>
            <div>
                <div>Study Analytics</div>
                <p style="font-size: 0.875rem; color: var(--text-muted); font-weight: normal; margin-top: 0.25rem;">Insights into your study patterns</p>
            </div>
        </h2>
        
        <div style="display: grid; gap: 1.5rem;">
            <!-- Subject Breakdown -->
            <div style="padding: 1.5rem; background: var(--dark-bg); border-radius: 1rem;">
                <h3 style="color: var(--primary); margin-bottom: 1rem; font-size: 1.1rem;">📚 Subject Distribution</h3>
                <div style="display: grid; gap: 1rem;">
                    ${subjectData.map((subject, i) => {
                        const percentage = Math.floor((subject.hours / totalSubjectHours) * 100);
                        const colors = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ec4899'];
                        return `
                            <div>
                                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                    <span style="color: var(--text-secondary); font-size: 0.875rem;">${subject.name}</span>
                                    <span style="color: var(--primary); font-weight: 600;">${subject.hours}h (${percentage}%)</span>
                                </div>
                                <div style="background: rgba(255,255,255,0.05); height: 8px; border-radius: 1rem; overflow: hidden;">
                                    <div style="background: ${colors[i]}; height: 100%; width: ${percentage}%; border-radius: 1rem; transition: width 0.5s ease;"></div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
            
            <!-- Weekly Goal Progress -->
            <div style="padding: 1.5rem; background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1)); border-radius: 1rem; border: 1px solid rgba(99, 102, 241, 0.2);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                    <h3 style="color: var(--primary); font-size: 1.1rem; margin: 0;">🎯 Weekly Goal</h3>
                    <span style="color: var(--primary); font-weight: 700; font-size: 1.5rem;">${weeklyGoalProgress}%</span>
                </div>
                <div style="background: rgba(0,0,0,0.2); height: 16px; border-radius: 1rem; overflow: hidden; margin-bottom: 0.75rem;">
                    <div style="background: linear-gradient(90deg, var(--primary), var(--secondary)); height: 100%; width: ${weeklyGoalProgress}%; border-radius: 1rem; transition: width 0.5s ease;"></div>
                </div>
                <p style="color: var(--text-secondary); font-size: 0.875rem; margin: 0;">${totalHours}h / ${state.analytics.weeklyGoal / 60}h this week</p>
            </div>
            
            <!-- Stats Grid -->
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
                <div style="padding: 1rem; background: var(--dark-bg); border-radius: 0.75rem; text-align: center;">
                    <div style="color: var(--text-muted); font-size: 0.75rem; margin-bottom: 0.5rem;">Today</div>
                    <div style="color: var(--success); font-size: 1.5rem; font-weight: 700;">${Math.floor(Math.random() * 180) + 30}m</div>
                </div>
                <div style="padding: 1rem; background: var(--dark-bg); border-radius: 0.75rem; text-align: center;">
                    <div style="color: var(--text-muted); font-size: 0.75rem; margin-bottom: 0.5rem;">This Week</div>
                    <div style="color: var(--primary); font-size: 1.5rem; font-weight: 700;">${totalHours}h</div>
                </div>
                <div style="padding: 1rem; background: var(--dark-bg); border-radius: 0.75rem; text-align: center;">
                    <div style="color: var(--text-muted); font-size: 0.75rem; margin-bottom: 0.5rem;">All Time</div>
                    <div style="color: var(--info); font-size: 1.5rem; font-weight: 700;">${totalHours + Math.floor(Math.random() * 100)}h</div>
                </div>
            </div>
            
            <div style="padding: 1rem; background: rgba(99, 102, 241, 0.1); border-radius: 0.5rem; border-left: 3px solid var(--primary);">
                <p style="color: var(--text-secondary); font-size: 0.875rem; margin: 0;">
                    <i class="fas fa-trophy" style="color: var(--primary);"></i>
                    <strong style="color: var(--primary);">Achievement:</strong> You're studying ${Math.floor((weeklyGoalProgress / 100) * 100)}% more than the campus average!
                </p>
            </div>
        </div>
    ` : `
        <!-- General Analytics -->
        <h2 style="color: var(--primary); margin-bottom: 2rem; display: flex; align-items: center; gap: 0.75rem;">
            <span style="font-size: 2.5rem;">📊</span>
            <div>
                <div>Your Progress</div>
                <p style="font-size: 0.875rem; color: var(--text-muted); font-weight: normal; margin-top: 0.25rem;">Track your academic journey</p>
            </div>
        </h2>
        
        <div style="display: grid; gap: 1.5rem;">
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
                <div style="padding: 1.5rem; background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1)); border-radius: 1rem; border: 1px solid rgba(99, 102, 241, 0.2);">
                    <div style="color: var(--text-muted); font-size: 0.875rem; margin-bottom: 0.5rem;">Study Partners</div>
                    <div style="color: var(--primary); font-size: 2.5rem; font-weight: 700;">8</div>
                    <div style="color: var(--text-secondary); font-size: 0.75rem; margin-top: 0.5rem;">+2 this week</div>
                </div>
                <div style="padding: 1.5rem; background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(34, 197, 94, 0.1)); border-radius: 1rem; border: 1px solid rgba(16, 185, 129, 0.2);">
                    <div style="color: var(--text-muted); font-size: 0.875rem; margin-bottom: 0.5rem;">Karma Points</div>
                    <div style="color: var(--success); font-size: 2.5rem; font-weight: 700;">247</div>
                    <div style="color: var(--text-secondary); font-size: 0.75rem; margin-top: 0.5rem;">+32 this week</div>
                </div>
            </div>
            
            <div style="padding: 1.5rem; background: var(--dark-bg); border-radius: 1rem;">
                <h3 style="color: var(--primary); margin-bottom: 1rem; font-size: 1.1rem;">🏆 Recent Achievements</h3>
                <div style="display: grid; gap: 0.75rem;">
                    ${[
                        { icon: '🔥', title: 'Week Warrior', desc: 'Studied 7 days in a row', color: 'var(--error)' },
                        { icon: '📚', title: 'Subject Master', desc: 'Completed 10 hours in Mathematics', color: 'var(--primary)' },
                        { icon: '👥', title: 'Team Player', desc: 'Joined 5 study groups', color: 'var(--success)' },
                        { icon: '⏰', title: 'Early Bird', desc: 'Studied before 8 AM 3 times', color: 'var(--warning)' }
                    ].map(achievement => `
                        <div style="display: flex; align-items: center; gap: 1rem; padding: 1rem; background: rgba(255,255,255,0.03); border-radius: 0.75rem;">
                            <span style="font-size: 2rem;">${achievement.icon}</span>
                            <div style="flex: 1;">
                                <div style="color: var(--text-primary); font-weight: 600;">${achievement.title}</div>
                                <div style="color: var(--text-muted); font-size: 0.875rem;">${achievement.desc}</div>
                            </div>
                            <i class="fas fa-check-circle" style="color: ${achievement.color}; font-size: 1.25rem;"></i>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    modal.innerHTML = `
        <div style="
            background: var(--dark-card);
            padding: 2.5rem;
            border-radius: 1.5rem;
            border: 2px solid var(--primary);
            box-shadow: 0 25px 70px rgba(0, 0, 0, 0.7);
            max-width: 800px;
            width: 90%;
            max-height: 85vh;
            overflow-y: auto;
            animation: slideUp 0.3s ease;
        ">
            <button class="close-analytics" style="
                position: absolute;
                top: 1.5rem;
                right: 1.5rem;
                background: none;
                border: none;
                color: var(--text-secondary);
                font-size: 1.5rem;
                cursor: pointer;
                padding: 0.5rem;
                border-radius: 0.5rem;
                transition: all 0.3s;
                z-index: 1;
            " title="Close">
                <i class="fas fa-times"></i>
            </button>
            
            ${modalContent}
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const closeBtn = modal.querySelector('.close-analytics');
    closeBtn.addEventListener('click', () => modal.remove());
    closeBtn.addEventListener('mouseenter', function() {
        this.style.background = 'rgba(255, 255, 255, 0.1)';
        this.style.color = 'var(--error)';
    });
    closeBtn.addEventListener('mouseleave', function() {
        this.style.background = 'none';
        this.style.color = 'var(--text-secondary)';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

// Export state for debugging
if (typeof window !== 'undefined') {
    window.lumiState = state;
    
    // Add console easter egg
    console.log('%c🌟 Lumi Dashboard Loaded!', 'color: #6366f1; font-size: 20px; font-weight: bold;');
    console.log('%cTip: All buttons and cards are now interactive! Click around to explore.', 'color: #10b981; font-size: 14px;');
    console.log('%cAccess app state via: window.lumiState', 'color: #8b5cf6; font-size: 12px;');
    console.log('%cKeyboard Shortcuts: Press ? to view all shortcuts', 'color: #f59e0b; font-size: 12px;');
}

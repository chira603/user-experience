// My Beacon Page JavaScript
console.log('💡 My Beacon Module Loaded');

// Beacon state
let beaconState = {
    isActive: false,
    subject: null,
    startTime: null,
    elapsedSeconds: 0,
    timerInterval: null
};

// Session history
const sessionHistory = [
    { date: '2025-11-22', subject: 'Math', duration: 120, breaks: 2, completed: true },
    { date: '2025-11-22', subject: 'Physics', duration: 90, breaks: 1, completed: true },
    { date: '2025-11-21', subject: 'CS', duration: 180, breaks: 3, completed: true },
    { date: '2025-11-21', subject: 'Math', duration: 60, breaks: 1, completed: true },
    { date: '2025-11-20', subject: 'Chemistry', duration: 150, breaks: 2, completed: true },
];

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    renderSessionHistory();
    loadPreferences();
});

function setupEventListeners() {
    // Activate beacon
    document.getElementById('activateBeacon').addEventListener('click', () => {
        document.getElementById('subjectSelector').style.display = 'block';
        document.getElementById('activateBeacon').style.display = 'none';
    });

    // Subject selection
    document.querySelectorAll('.subject-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const subject = btn.dataset.subject;
            const color = btn.dataset.color;
            activateBeacon(subject, color);
        });
    });

    // Deactivate beacon
    document.getElementById('deactivateBeacon').addEventListener('click', () => {
        deactivateBeacon();
    });

    // Modal close
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
        });
    });

    // View all sessions
    document.getElementById('viewAllSessions').addEventListener('click', () => {
        showNotification('Viewing complete session history...', 'info');
        // Navigate to analytics page with sessions view
        setTimeout(() => {
            window.location.href = 'analytics.html?view=sessions';
        }, 500);
    });

    // Save preferences on change
    ['autoActivate', 'allowJoin', 'breakReminders', 'visibilityRange'].forEach(id => {
        const element = document.getElementById(id);
        element.addEventListener('change', savePreferences);
    });
}

function activateBeacon(subject, color) {
    beaconState.isActive = true;
    beaconState.subject = subject;
    beaconState.startTime = Date.now();
    beaconState.elapsedSeconds = 0;

    // Update UI
    const beaconCircle = document.getElementById('beaconCircle');
    const beaconStatus = document.getElementById('beaconStatus');
    
    beaconCircle.classList.add('active');
    beaconCircle.style.setProperty('--beacon-color', color);
    
    beaconStatus.innerHTML = `
        <span class="status-dot online"></span>
        <span class="status-text">Studying ${subject}</span>
    `;

    // Show timer and hide subject selector
    document.getElementById('subjectSelector').style.display = 'none';
    document.getElementById('sessionTimer').style.display = 'block';
    document.getElementById('deactivateBeacon').style.display = 'block';

    // Start timer
    startTimer();

    // Show notification
    showNotification(`Beacon activated for ${subject}!`, 'success');
}

function deactivateBeacon() {
    if (!beaconState.isActive) return;

    const duration = Math.floor(beaconState.elapsedSeconds / 60); // minutes

    if (confirm(`End your ${beaconState.subject} session?\n\nDuration: ${formatDuration(beaconState.elapsedSeconds)}`)) {
        // Stop timer
        if (beaconState.timerInterval) {
            clearInterval(beaconState.timerInterval);
        }

        // Show session summary
        showSessionSummary(beaconState.subject, beaconState.elapsedSeconds);

        // Reset beacon
        const beaconCircle = document.getElementById('beaconCircle');
        const beaconStatus = document.getElementById('beaconStatus');
        
        beaconCircle.classList.remove('active');
        beaconStatus.innerHTML = `
            <span class="status-dot offline"></span>
            <span class="status-text">Beacon Offline</span>
        `;

        // Reset UI
        document.getElementById('sessionTimer').style.display = 'none';
        document.getElementById('deactivateBeacon').style.display = 'none';
        document.getElementById('activateBeacon').style.display = 'block';
        document.getElementById('timerDisplay').textContent = '00:00:00';

        // Add to history
        sessionHistory.unshift({
            date: new Date().toISOString().split('T')[0],
            subject: beaconState.subject,
            duration: duration,
            breaks: Math.floor(duration / 50),
            completed: true
        });

        // Reset state
        beaconState = {
            isActive: false,
            subject: null,
            startTime: null,
            elapsedSeconds: 0,
            timerInterval: null
        };

        // Update history display
        renderSessionHistory();
    }
}

function startTimer() {
    beaconState.timerInterval = setInterval(() => {
        beaconState.elapsedSeconds++;
        updateTimerDisplay();

        // Break reminder every 50 minutes
        if (document.getElementById('breakReminders').checked && 
            beaconState.elapsedSeconds % 3000 === 0 && 
            beaconState.elapsedSeconds > 0) {
            showNotification('Time for a break! 🧘', 'info');
        }
    }, 1000);
}

function updateTimerDisplay() {
    const display = document.getElementById('timerDisplay');
    display.textContent = formatDuration(beaconState.elapsedSeconds);
}

function formatDuration(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function showSessionSummary(subject, duration) {
    const modal = document.getElementById('sessionSummaryModal');
    const body = document.getElementById('sessionSummaryBody');

    const minutes = Math.floor(duration / 60);
    const breaks = Math.floor(minutes / 50);
    const points = minutes * 2; // 2 points per minute

    body.innerHTML = `
        <div class="session-summary">
            <div class="summary-icon">
                <i class="fas fa-trophy"></i>
            </div>
            <h3>Great Session! 🎉</h3>
            <p>You just completed a ${subject} study session</p>

            <div class="summary-stats">
                <div class="summary-stat">
                    <i class="fas fa-clock"></i>
                    <div class="summary-stat-value">${formatDuration(duration)}</div>
                    <div class="summary-stat-label">Duration</div>
                </div>
                <div class="summary-stat">
                    <i class="fas fa-coffee"></i>
                    <div class="summary-stat-value">${breaks}</div>
                    <div class="summary-stat-label">Breaks Taken</div>
                </div>
                <div class="summary-stat">
                    <i class="fas fa-star"></i>
                    <div class="summary-stat-value">+${points}</div>
                    <div class="summary-stat-label">Points Earned</div>
                </div>
            </div>

            <div class="achievements-earned">
                <h4>🏆 Achievements</h4>
                ${minutes >= 120 ? '<div class="achievement-badge">📚 Marathon Student - Studied 2+ hours!</div>' : ''}
                ${breaks >= 2 ? '<div class="achievement-badge">🧘 Healthy Studier - Took regular breaks!</div>' : ''}
                ${sessionHistory.length + 1 >= 5 ? '<div class="achievement-badge">⭐ Dedicated Learner - 5+ sessions this week!</div>' : ''}
            </div>

            <div class="summary-actions">
                <button class="btn btn-primary" onclick="startNewSession()">
                    <i class="fas fa-redo"></i> Start New Session
                </button>
                <button class="btn btn-outline close-modal">
                    <i class="fas fa-check"></i> Done
                </button>
            </div>
        </div>
    `;

    modal.classList.add('active');

    // Update points
    const currentPoints = parseInt(document.getElementById('points').textContent);
    document.getElementById('points').textContent = currentPoints + points;
}

function renderSessionHistory() {
    const container = document.getElementById('sessionsList');
    
    if (sessionHistory.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-history"></i>
                <p>No study sessions yet</p>
                <p class="empty-desc">Activate your beacon to start tracking!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = sessionHistory.slice(0, 5).map(session => {
        const hours = Math.floor(session.duration / 60);
        const minutes = session.duration % 60;
        const timeStr = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

        return `
            <div class="session-item">
                <div class="session-icon ${session.completed ? 'completed' : 'cancelled'}">
                    <i class="fas ${session.completed ? 'fa-check' : 'fa-times'}"></i>
                </div>
                <div class="session-info">
                    <div class="session-subject">${session.subject}</div>
                    <div class="session-meta">
                        <span><i class="fas fa-calendar"></i> ${formatDate(session.date)}</span>
                        <span><i class="fas fa-clock"></i> ${timeStr}</span>
                        <span><i class="fas fa-coffee"></i> ${session.breaks} breaks</span>
                    </div>
                </div>
                <div class="session-points">
                    +${session.duration * 2} pts
                </div>
            </div>
        `;
    }).join('');
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
        return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
        return 'Yesterday';
    } else {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `toast-notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(notification);

    setTimeout(() => notification.classList.add('show'), 100);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function loadPreferences() {
    // Load from localStorage or use defaults
    const prefs = {
        autoActivate: localStorage.getItem('pref_autoActivate') === 'true',
        allowJoin: localStorage.getItem('pref_allowJoin') !== 'false', // default true
        breakReminders: localStorage.getItem('pref_breakReminders') !== 'false', // default true
        visibilityRange: localStorage.getItem('pref_visibilityRange') || 'same-building'
    };

    document.getElementById('autoActivate').checked = prefs.autoActivate;
    document.getElementById('allowJoin').checked = prefs.allowJoin;
    document.getElementById('breakReminders').checked = prefs.breakReminders;
    document.getElementById('visibilityRange').value = prefs.visibilityRange;
}

function savePreferences() {
    localStorage.setItem('pref_autoActivate', document.getElementById('autoActivate').checked);
    localStorage.setItem('pref_allowJoin', document.getElementById('allowJoin').checked);
    localStorage.setItem('pref_breakReminders', document.getElementById('breakReminders').checked);
    localStorage.setItem('pref_visibilityRange', document.getElementById('visibilityRange').value);
    
    showNotification('Preferences saved!', 'success');
}

function startNewSession() {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
    document.getElementById('activateBeacon').click();
}

// Export for global access
window.myBeaconModule = {
    activateBeacon,
    deactivateBeacon,
    startNewSession
};

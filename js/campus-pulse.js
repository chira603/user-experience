// Campus Pulse Page JavaScript
console.log('🗺️ Campus Pulse Module Loaded');

// Campus Zones Data
const campusZones = [
    { id: 1, name: 'Main Library', students: 45, capacity: 60, activity: 'high', subjects: ['Math', 'Physics', 'CS'], floor: 2 },
    { id: 2, name: 'Study Hall A', students: 28, capacity: 40, activity: 'medium', subjects: ['Biology', 'Chemistry'], floor: 1 },
    { id: 3, name: 'CS Lab', students: 18, capacity: 30, activity: 'medium', subjects: ['Programming', 'AI', 'Data Structures'], floor: 3 },
    { id: 4, name: 'Cafe Lounge', students: 12, capacity: 25, activity: 'low', subjects: ['Economics', 'Literature'], floor: 1 },
    { id: 5, name: 'Library Quiet Zone', students: 8, capacity: 15, activity: 'low', subjects: ['Research', 'Writing'], floor: 3 },
    { id: 6, name: 'Study Hall B', students: 35, capacity: 50, activity: 'high', subjects: ['Engineering', 'Math'], floor: 2 },
    { id: 7, name: 'Outdoor Garden', students: 15, capacity: 30, activity: 'low', subjects: ['Reading', 'Art'], floor: 0 },
    { id: 8, name: 'Group Study Room', students: 22, capacity: 30, activity: 'high', subjects: ['Physics', 'Chemistry', 'Math'], floor: 2 }
];

// Activity feed data
let activityFeed = [];

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    initializeCampusPulse();
    renderZones();
    renderCampusMap();
    generateActivityFeed();
    startLiveUpdates();
    setupEventListeners();
});

function initializeCampusPulse() {
    updateStats();
    console.log('Campus Pulse initialized');
}

function updateStats() {
    const totalStudents = campusZones.reduce((sum, zone) => sum + zone.students, 0);
    const hotZones = campusZones.filter(z => z.activity === 'high').length;
    const busiestZone = campusZones.reduce((max, zone) => zone.students > max.students ? zone : max);
    
    // Get most common subject
    const subjectCounts = {};
    campusZones.forEach(zone => {
        zone.subjects.forEach(subject => {
            subjectCounts[subject] = (subjectCounts[subject] || 0) + 1;
        });
    });
    const topSubject = Object.keys(subjectCounts).reduce((a, b) => subjectCounts[a] > subjectCounts[b] ? a : b);

    document.getElementById('activeStudents').textContent = totalStudents;
    document.getElementById('hotZones').textContent = hotZones;
    document.getElementById('topLocation').textContent = busiestZone.name.split(' ')[0];
    document.getElementById('topSubject').textContent = topSubject;
}

function renderZones() {
    const grid = document.getElementById('zonesGrid');
    grid.innerHTML = campusZones.map(zone => createZoneCard(zone)).join('');

    // Add click listeners
    document.querySelectorAll('.zone-card').forEach(card => {
        card.addEventListener('click', () => {
            const zoneId = parseInt(card.dataset.zoneId);
            showZoneDetails(zoneId);
        });
    });
}

function createZoneCard(zone) {
    const percentage = Math.round((zone.students / zone.capacity) * 100);
    const activityColors = {
        high: '#10b981',
        medium: '#f59e0b',
        low: '#6366f1'
    };
    const activityLabels = {
        high: 'Busy',
        medium: 'Moderate',
        low: 'Quiet'
    };

    return `
        <div class="zone-card" data-zone-id="${zone.id}" data-activity="${zone.activity}">
            <div class="zone-header">
                <h4>${zone.name}</h4>
                <span class="zone-badge" style="background: ${activityColors[zone.activity]};">
                    ${activityLabels[zone.activity]}
                </span>
            </div>
            <div class="zone-stats">
                <div class="zone-stat">
                    <i class="fas fa-users"></i>
                    <span>${zone.students} / ${zone.capacity}</span>
                </div>
                <div class="zone-stat">
                    <i class="fas fa-layer-group"></i>
                    <span>Floor ${zone.floor}</span>
                </div>
            </div>
            <div class="occupancy-bar">
                <div class="occupancy-fill" style="width: ${percentage}%; background: ${activityColors[zone.activity]};"></div>
            </div>
            <div class="zone-subjects">
                ${zone.subjects.slice(0, 3).map(s => `<span class="subject-tag">${s}</span>`).join('')}
            </div>
        </div>
    `;
}

function renderCampusMap() {
    const map = document.getElementById('campusMap');
    
    const mapHTML = `
        <div class="map-grid">
            ${campusZones.map((zone, index) => {
                const activityColors = {
                    high: '#10b981',
                    medium: '#f59e0b',
                    low: '#6366f1'
                };
                return `
                    <div class="map-zone" 
                         data-zone-id="${zone.id}"
                         style="background: ${activityColors[zone.activity]}; grid-area: zone${index + 1};">
                        <div class="map-zone-label">${zone.name}</div>
                        <div class="map-zone-count">${zone.students}</div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
    
    map.innerHTML = mapHTML;

    // Add click listeners
    document.querySelectorAll('.map-zone').forEach(el => {
        el.addEventListener('click', () => {
            const zoneId = parseInt(el.dataset.zoneId);
            showZoneDetails(zoneId);
        });
    });
}

function showZoneDetails(zoneId) {
    const zone = campusZones.find(z => z.id === zoneId);
    if (!zone) return;

    const modal = document.getElementById('zoneModal');
    const title = document.getElementById('zoneModalTitle');
    const body = document.getElementById('zoneModalBody');

    const percentage = Math.round((zone.students / zone.capacity) * 100);
    const activityColors = {
        high: '#10b981',
        medium: '#f59e0b',
        low: '#6366f1'
    };

    title.innerHTML = `<i class="fas fa-location-dot"></i> ${zone.name}`;
    
    body.innerHTML = `
        <div class="zone-details-content">
            <div class="detail-stats-grid">
                <div class="detail-stat">
                    <div class="detail-stat-icon" style="background: ${activityColors[zone.activity]};">
                        <i class="fas fa-users"></i>
                    </div>
                    <div>
                        <div class="detail-stat-label">Current Occupancy</div>
                        <div class="detail-stat-value">${zone.students} / ${zone.capacity}</div>
                    </div>
                </div>
                <div class="detail-stat">
                    <div class="detail-stat-icon" style="background: #3b82f6;">
                        <i class="fas fa-percentage"></i>
                    </div>
                    <div>
                        <div class="detail-stat-label">Capacity</div>
                        <div class="detail-stat-value">${percentage}%</div>
                    </div>
                </div>
                <div class="detail-stat">
                    <div class="detail-stat-icon" style="background: #8b5cf6;">
                        <i class="fas fa-layer-group"></i>
                    </div>
                    <div>
                        <div class="detail-stat-label">Floor Level</div>
                        <div class="detail-stat-value">Floor ${zone.floor}</div>
                    </div>
                </div>
            </div>

            <div class="zone-detail-section">
                <h4><i class="fas fa-book"></i> Active Subjects</h4>
                <div class="subjects-list">
                    ${zone.subjects.map(s => `<span class="subject-tag-large">${s}</span>`).join('')}
                </div>
            </div>

            <div class="zone-detail-section">
                <h4><i class="fas fa-clock"></i> Typical Activity Pattern</h4>
                <div class="activity-chart">
                    ${generateActivityChart(zone)}
                </div>
            </div>

            <div class="zone-actions">
                <button class="btn btn-primary" onclick="navigateToZone(${zone.id})">
                    <i class="fas fa-directions"></i> Get Directions
                </button>
                <button class="btn btn-outline" onclick="joinZoneStudy(${zone.id})">
                    <i class="fas fa-users"></i> Join Study Group Here
                </button>
            </div>
        </div>
    `;

    modal.classList.add('active');
}

function generateActivityChart(zone) {
    const hours = ['9AM', '11AM', '1PM', '3PM', '5PM', '7PM', '9PM'];
    const values = hours.map(() => Math.floor(Math.random() * 100));
    
    return hours.map((hour, i) => `
        <div class="chart-bar-container">
            <div class="chart-bar" style="height: ${values[i]}%;">
                <span class="bar-value">${values[i]}%</span>
            </div>
            <div class="chart-label">${hour}</div>
        </div>
    `).join('');
}

function generateActivityFeed() {
    const activities = [
        { type: 'join', user: 'Alex Kumar', zone: 'Main Library', subject: 'Math', time: '2m ago' },
        { type: 'beacon', user: 'Sarah Chen', zone: 'Study Hall A', subject: 'Physics', time: '5m ago' },
        { type: 'group', user: 'Mike Johnson', zone: 'CS Lab', subject: 'Programming', time: '8m ago' },
        { type: 'join', user: 'Emma Wilson', zone: 'Library Quiet Zone', subject: 'Research', time: '12m ago' },
        { type: 'beacon', user: 'David Lee', zone: 'Study Hall B', subject: 'Engineering', time: '15m ago' },
    ];

    const feed = document.getElementById('activityFeed');
    feed.innerHTML = activities.map(activity => createActivityItem(activity)).join('');
}

function createActivityItem(activity) {
    const icons = {
        join: 'fa-user-plus',
        beacon: 'fa-lightbulb',
        group: 'fa-users'
    };
    const colors = {
        join: '#10b981',
        beacon: '#f59e0b',
        group: '#6366f1'
    };

    return `
        <div class="activity-item">
            <div class="activity-icon" style="background: ${colors[activity.type]};">
                <i class="fas ${icons[activity.type]}"></i>
            </div>
            <div class="activity-content">
                <div class="activity-text">
                    <strong>${activity.user}</strong> 
                    ${activity.type === 'join' ? 'started studying' : activity.type === 'beacon' ? 'activated beacon for' : 'joined group studying'}
                    <strong>${activity.subject}</strong> at <strong>${activity.zone}</strong>
                </div>
                <div class="activity-time">${activity.time}</div>
            </div>
        </div>
    `;
}

function startLiveUpdates() {
    // Simulate live updates every 10 seconds
    setInterval(() => {
        // Randomly update zone occupancy
        campusZones.forEach(zone => {
            const change = Math.floor(Math.random() * 5) - 2;
            zone.students = Math.max(0, Math.min(zone.capacity, zone.students + change));
            
            // Update activity level
            const percentage = (zone.students / zone.capacity) * 100;
            if (percentage > 70) zone.activity = 'high';
            else if (percentage > 40) zone.activity = 'medium';
            else zone.activity = 'low';
        });

        updateStats();
        renderZones();
        renderCampusMap();
    }, 10000);
}

function setupEventListeners() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            filterZones(filter);
        });
    });

    // Refresh button
    document.getElementById('refreshPulse').addEventListener('click', () => {
        const btn = document.getElementById('refreshPulse');
        btn.querySelector('i').classList.add('fa-spin');
        
        setTimeout(() => {
            updateStats();
            renderZones();
            renderCampusMap();
            generateActivityFeed();
            btn.querySelector('i').classList.remove('fa-spin');
        }, 1000);
    });

    // Modal close
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
        });
    });

    // Click outside modal to close
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });

    // Full screen map
    document.getElementById('viewFullMap').addEventListener('click', () => {
        document.getElementById('campusMap').requestFullscreen?.() || 
        document.getElementById('campusMap').webkitRequestFullscreen?.();
    });
}

function filterZones(filter) {
    const cards = document.querySelectorAll('.zone-card');
    
    cards.forEach(card => {
        if (filter === 'all') {
            card.style.display = 'block';
        } else {
            const mapping = {
                'busy': 'high',
                'moderate': 'medium',
                'quiet': 'low'
            };
            
            if (card.dataset.activity === mapping[filter]) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        }
    });
}

function navigateToZone(zoneId) {
    const zone = campusZones.find(z => z.id === zoneId);
    showToast(`📍 Directions to ${zone.name} on Floor ${zone.floor}`, 'info');
    document.getElementById('zoneModal').classList.remove('active');
}

function joinZoneStudy(zoneId) {
    const zone = campusZones.find(z => z.id === zoneId);
    showToast(`Redirecting to Study Groups at ${zone.name}...`, 'success');
    setTimeout(() => {
        window.location.href = 'study-groups.html';
    }, 1000);
}

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    toast.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'info' ? 'fa-info-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 100);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Export for global access
window.campusPulseModule = {
    showZoneDetails,
    navigateToZone,
    joinZoneStudy
};

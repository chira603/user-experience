// Analytics Page JavaScript
console.log('📊 Analytics Module Loaded');

// Analytics data
const analyticsData = {
    subjects: [
        { name: 'Math', hours: 18.5, sessions: 12, avgLength: 92, color: '#10b981' },
        { name: 'Physics', hours: 12.3, sessions: 8, avgLength: 92, color: '#3b82f6' },
        { name: 'CS', hours: 15.7, sessions: 10, avgLength: 94, color: '#8b5cf6' },
        { name: 'Chemistry', hours: 8.2, sessions: 6, avgLength: 82, color: '#f59e0b' },
        { name: 'Biology', hours: 5.8, sessions: 4, avgLength: 87, color: '#ec4899' }
    ],
    weeklyTime: [2.5, 1.8, 3.2, 2.1, 2.9, 0, 0], // Last 7 days
    achievements: [
        { id: 1, name: '7-Day Streak', icon: 'fa-fire', unlocked: true, date: 'Today', color: '#f59e0b' },
        { id: 2, name: 'Marathon Student', icon: 'fa-running', unlocked: true, date: '2 days ago', color: '#10b981' },
        { id: 3, name: 'Social Learner', icon: 'fa-users', unlocked: true, date: '3 days ago', color: '#3b82f6' },
        { id: 4, name: 'Early Bird', icon: 'fa-sun', unlocked: false, date: null, color: '#fbbf24' },
        { id: 5, name: 'Night Owl', icon: 'fa-moon', unlocked: false, date: null, color: '#6366f1' },
        { id: 6, name: '100 Hours', icon: 'fa-clock', unlocked: false, date: null, color: '#8b5cf6' }
    ]
};

let currentRange = 'week';

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    renderSubjectPerformance();
    renderAchievements();
    setupEventListeners();
    drawCharts();
});

function setupEventListeners() {
    // Time range selector
    document.querySelectorAll('.time-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentRange = btn.dataset.range;
            updateAnalytics();
        });
    });

    // Export data
    document.getElementById('exportData').addEventListener('click', () => {
        exportAnalytics();
    });
}

function renderSubjectPerformance() {
    const container = document.getElementById('subjectPerformance');
    
    container.innerHTML = analyticsData.subjects.map(subject => {
        const progress = Math.min((subject.hours / 20) * 100, 100);
        
        return `
            <div class="subject-perf-item">
                <div class="subject-header">
                    <div class="subject-name">
                        <span class="subject-color" style="background: ${subject.color};"></span>
                        <strong>${subject.name}</strong>
                    </div>
                    <div class="subject-stats">
                        <span class="stat-pill">
                            <i class="fas fa-clock"></i> ${subject.hours}h
                        </span>
                        <span class="stat-pill">
                            <i class="fas fa-calendar"></i> ${subject.sessions} sessions
                        </span>
                        <span class="stat-pill">
                            <i class="fas fa-chart-line"></i> ${subject.avgLength}% avg focus
                        </span>
                    </div>
                </div>
                <div class="progress-bar-container">
                    <div class="progress-bar-fill" style="width: ${progress}%; background: ${subject.color};"></div>
                </div>
            </div>
        `;
    }).join('');
}

function renderAchievements() {
    const container = document.getElementById('achievementsGrid');
    
    container.innerHTML = analyticsData.achievements.map(achievement => `
        <div class="achievement-badge ${achievement.unlocked ? 'unlocked' : 'locked'}">
            <div class="achievement-icon" style="background: ${achievement.unlocked ? achievement.color : '#64748b'};">
                <i class="fas ${achievement.icon}"></i>
            </div>
            <div class="achievement-info">
                <div class="achievement-name">${achievement.name}</div>
                <div class="achievement-status">
                    ${achievement.unlocked 
                        ? `<span class="unlocked-text"><i class="fas fa-check"></i> ${achievement.date}</span>` 
                        : '<span class="locked-text"><i class="fas fa-lock"></i> Locked</span>'}
                </div>
            </div>
        </div>
    `).join('');
}

function drawCharts() {
    drawStudyTimeChart();
    drawSubjectChart();
}

function drawStudyTimeChart() {
    const canvas = document.getElementById('studyTimeChart');
    const ctx = canvas.getContext('2d');
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    canvas.width = canvas.offsetWidth;
    canvas.height = 300;
    
    const padding = 40;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;
    const maxValue = Math.max(...analyticsData.weeklyTime, 4);
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw grid lines
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
        const y = padding + (chartHeight / 4) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(canvas.width - padding, y);
        ctx.stroke();
        
        // Y-axis labels
        ctx.fillStyle = '#94a3b8';
        ctx.font = '12px Inter';
        ctx.textAlign = 'right';
        ctx.fillText((maxValue - (maxValue / 4) * i).toFixed(1) + 'h', padding - 10, y + 4);
    }
    
    // Draw line chart
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    const barWidth = chartWidth / days.length;
    
    analyticsData.weeklyTime.forEach((hours, i) => {
        const x = padding + (barWidth * i) + barWidth / 2;
        const y = padding + chartHeight - (hours / maxValue) * chartHeight;
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.stroke();
    
    // Draw points
    analyticsData.weeklyTime.forEach((hours, i) => {
        const x = padding + (barWidth * i) + barWidth / 2;
        const y = padding + chartHeight - (hours / maxValue) * chartHeight;
        
        // Point
        ctx.fillStyle = '#6366f1';
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
        
        // Day label
        ctx.fillStyle = '#94a3b8';
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(days[i], x, canvas.height - padding + 20);
    });
}

function drawSubjectChart() {
    const canvas = document.getElementById('subjectChart');
    const ctx = canvas.getContext('2d');
    
    canvas.width = canvas.offsetWidth;
    canvas.height = 300;
    
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 40;
    
    const total = analyticsData.subjects.reduce((sum, s) => sum + s.hours, 0);
    let currentAngle = -Math.PI / 2;
    
    // Draw pie slices
    analyticsData.subjects.forEach((subject, index) => {
        const sliceAngle = (subject.hours / total) * Math.PI * 2;
        
        ctx.fillStyle = subject.color;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fill();
        
        // Draw label
        const labelAngle = currentAngle + sliceAngle / 2;
        const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7);
        const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7);
        
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 14px Inter';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        const percentage = ((subject.hours / total) * 100).toFixed(0);
        ctx.fillText(`${percentage}%`, labelX, labelY);
        ctx.font = '12px Inter';
        ctx.fillText(subject.name, labelX, labelY + 18);
        
        currentAngle += sliceAngle;
    });
}

function showDetailedChart(type) {
    const typeNames = {
        'time': 'Study Time Breakdown',
        'sessions': 'Session History',
        'streak': 'Streak Milestones',
        'avg': 'Session Length Analytics'
    };
    
    showToast(`Opening ${typeNames[type]}...`, 'info');
    
    // Scroll to relevant chart section
    const chartSection = document.querySelector('.analytics-grid');
    if (chartSection) {
        chartSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function updateAnalytics() {
    // Simulate data update for different time ranges
    if (currentRange === 'month') {
        document.getElementById('weeklyTime').textContent = '52.3 hrs';
        document.getElementById('sessionCount').textContent = '76';
    } else if (currentRange === 'year') {
        document.getElementById('weeklyTime').textContent = '624 hrs';
        document.getElementById('sessionCount').textContent = '892';
    } else {
        document.getElementById('weeklyTime').textContent = '12.5 hrs';
        document.getElementById('sessionCount').textContent = '18';
    }
    
    drawCharts();
}

function exportAnalytics() {
    const data = {
        period: currentRange,
        subjects: analyticsData.subjects,
        weeklyTime: analyticsData.weeklyTime,
        achievements: analyticsData.achievements.filter(a => a.unlocked),
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `lumi-analytics-${currentRange}-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    
    URL.revokeObjectURL(url);
    
    showToast('Analytics data exported successfully!', 'success');
}

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    toast.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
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
window.analyticsModule = {
    showDetailedChart,
    exportAnalytics
};

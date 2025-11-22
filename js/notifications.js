// Notifications Page JavaScript
console.log('🔔 Notifications Module Loaded');

// Notifications data
let notifications = [
    {
        id: 1,
        type: 'groups',
        title: 'New member joined your group',
        message: 'Sarah Chen joined "Calculus Study Session"',
        time: new Date(Date.now() - 5 * 60000), // 5 mins ago
        read: false,
        icon: 'fa-user-plus',
        color: '#10b981',
        actionUrl: 'study-groups.html',
        actionText: 'View Group'
    },
    {
        id: 2,
        type: 'beacons',
        title: 'Study beacon nearby',
        message: 'Alex Kumar is studying Physics in Main Library',
        time: new Date(Date.now() - 15 * 60000), // 15 mins ago
        read: false,
        icon: 'fa-lightbulb',
        color: '#f59e0b',
        actionUrl: 'campus-pulse.html',
        actionText: 'View Location'
    },
    {
        id: 3,
        type: 'achievements',
        title: 'Achievement unlocked!',
        message: 'You earned "7-Day Streak" badge 🔥',
        time: new Date(Date.now() - 30 * 60000), // 30 mins ago
        read: false,
        icon: 'fa-trophy',
        color: '#8b5cf6',
        actionUrl: 'analytics.html',
        actionText: 'View Achievement'
    },
    {
        id: 4,
        type: 'groups',
        title: 'Group session starting soon',
        message: 'Quantum Mechanics Group starts in 30 minutes',
        time: new Date(Date.now() - 60 * 60000), // 1 hour ago
        read: true,
        icon: 'fa-clock',
        color: '#3b82f6',
        actionUrl: 'study-groups.html',
        actionText: 'Join Session'
    },
    {
        id: 5,
        type: 'beacons',
        title: 'Study goal achieved',
        message: 'You reached your weekly goal of 10 hours! 🎉',
        time: new Date(Date.now() - 2 * 60 * 60000), // 2 hours ago
        read: true,
        icon: 'fa-flag-checkered',
        color: '#10b981',
        actionUrl: 'my-beacon.html',
        actionText: 'View Stats'
    },
    {
        id: 6,
        type: 'beacons',
        title: 'Reminder: Take a break',
        message: 'You have been studying for 50 minutes. Time for a break!',
        time: new Date(Date.now() - 3 * 60 * 60000), // 3 hours ago
        read: true,
        icon: 'fa-coffee',
        color: '#f59e0b',
        actionUrl: 'my-beacon.html',
        actionText: 'View Session'
    },
    {
        id: 7,
        type: 'achievements',
        title: 'New rank achieved',
        message: 'You are now ranked #15 on the campus leaderboard!',
        time: new Date(Date.now() - 24 * 60 * 60000), // 1 day ago
        read: true,
        icon: 'fa-medal',
        color: '#ec4899',
        actionUrl: 'analytics.html',
        actionText: 'View Leaderboard'
    },
    {
        id: 8,
        type: 'system',
        title: 'App update available',
        message: 'New features available! Update to version 2.1',
        time: new Date(Date.now() - 2 * 24 * 60 * 60000), // 2 days ago
        read: true,
        icon: 'fa-download',
        color: '#6366f1',
        actionUrl: 'coming-soon.html',
        actionText: 'See What\'s New'
    }
];

let currentFilter = 'all';

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    renderNotifications();
    setupEventListeners();
    updateCounts();
});

function setupEventListeners() {
    // Filter buttons
    document.querySelectorAll('.notif-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.notif-filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderNotifications();
        });
    });

    // Mark all as read
    document.getElementById('markAllRead').addEventListener('click', () => {
        notifications.forEach(n => n.read = true);
        renderNotifications();
        updateCounts();
        showToast('All notifications marked as read', 'success');
    });

    // Clear all
    document.getElementById('clearAll').addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all notifications?')) {
            notifications = [];
            renderNotifications();
            updateCounts();
            showToast('All notifications cleared', 'success');
        }
    });
}

function renderNotifications() {
    const container = document.getElementById('notificationsList');
    
    let filtered = notifications;
    if (currentFilter === 'unread') {
        filtered = notifications.filter(n => !n.read);
    } else if (currentFilter !== 'all') {
        filtered = notifications.filter(n => n.type === currentFilter);
    }

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-bell-slash"></i>
                <p>No notifications</p>
                <p class="empty-desc">${currentFilter === 'unread' ? 'All caught up!' : 'No notifications in this category'}</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(notif => createNotificationCard(notif)).join('');

    // Add event listeners for actions
    container.querySelectorAll('.notif-action').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const action = btn.dataset.action;
            const id = parseInt(btn.dataset.id);
            const url = btn.dataset.url;
            
            if (action === 'navigate' && url) {
                window.location.href = url;
            } else {
                handleNotificationAction(action, id);
            }
        });
    });

    // Mark as read on click
    container.querySelectorAll('.notification-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.id);
            markAsRead(id);
        });
    });
}

function createNotificationCard(notif) {
    const timeAgo = getTimeAgo(notif.time);
    
    return `
        <div class="notification-card ${notif.read ? 'read' : 'unread'}" data-id="${notif.id}">
            <div class="notif-icon" style="background: ${notif.color};">
                <i class="fas ${notif.icon}"></i>
            </div>
            <div class="notif-content">
                <div class="notif-header">
                    <h4 class="notif-title">${notif.title}</h4>
                    <span class="notif-time">${timeAgo}</span>
                </div>
                <p class="notif-message">${notif.message}</p>
                <div class="notif-actions">
                    ${notif.actionUrl ? `
                        <button class="notif-action" data-action="navigate" data-url="${notif.actionUrl}">
                            <i class="fas fa-arrow-right"></i> ${notif.actionText}
                        </button>
                    ` : ''}
                    ${!notif.read ? `
                        <button class="notif-action" data-action="read" data-id="${notif.id}">
                            <i class="fas fa-check"></i> Mark Read
                        </button>
                    ` : ''}
                    <button class="notif-action" data-action="delete" data-id="${notif.id}">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
            ${!notif.read ? '<div class="unread-indicator"></div>' : ''}
        </div>
    `;
}

function getTimeAgo(date) {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function handleNotificationAction(action, id) {
    if (action === 'read') {
        markAsRead(id);
    } else if (action === 'delete') {
        deleteNotification(id);
    } else if (action === 'navigate') {
        // Navigation is handled separately
    }
}

function markAsRead(id) {
    const notif = notifications.find(n => n.id === id);
    if (notif && !notif.read) {
        notif.read = true;
        renderNotifications();
        updateCounts();
    }
}

function deleteNotification(id) {
    const index = notifications.findIndex(n => n.id === id);
    if (index > -1) {
        notifications.splice(index, 1);
        renderNotifications();
        updateCounts();
        showToast('Notification deleted', 'success');
    }
}

function updateCounts() {
    const unreadCount = notifications.filter(n => !n.read).length;
    
    // Update badge
    const badge = document.getElementById('notifBadge');
    if (unreadCount > 0) {
        badge.textContent = unreadCount;
        badge.style.display = 'inline-block';
    } else {
        badge.style.display = 'none';
    }

    // Update filter counts
    document.querySelector('[data-filter="all"] .filter-count').textContent = notifications.length;
    document.querySelector('[data-filter="unread"] .filter-count').textContent = unreadCount;
    document.querySelector('[data-filter="groups"] .filter-count').textContent = 
        notifications.filter(n => n.type === 'groups').length;
    document.querySelector('[data-filter="beacons"] .filter-count').textContent = 
        notifications.filter(n => n.type === 'beacons').length;
    document.querySelector('[data-filter="achievements"] .filter-count').textContent = 
        notifications.filter(n => n.type === 'achievements').length;
    document.querySelector('[data-filter="system"] .filter-count').textContent = 
        notifications.filter(n => n.type === 'system').length;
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

// Simulate new notifications
function addNotification(notif) {
    notifications.unshift({
        ...notif,
        id: Math.max(...notifications.map(n => n.id)) + 1,
        time: new Date(),
        read: false
    });
    renderNotifications();
    updateCounts();
}

// Export for global access
window.notificationsModule = {
    addNotification,
    markAsRead,
    deleteNotification
};

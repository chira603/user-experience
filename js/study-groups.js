// Study Groups Page JavaScript
console.log('👥 Study Groups Module Loaded');

// Study Groups Data
const studyGroups = [
    {
        id: 1,
        name: 'Calculus Study Session',
        subject: 'Math',
        location: 'Main Library',
        host: 'Alex Kumar',
        members: 4,
        maxMembers: 6,
        startTime: '15:00',
        duration: 2,
        description: 'Working on integration techniques and applications',
        level: 'Intermediate',
        isActive: true,
        tags: ['Calculus', 'Problem Solving']
    },
    {
        id: 2,
        name: 'Quantum Mechanics Group',
        subject: 'Physics',
        location: 'Study Hall A',
        host: 'Sarah Chen',
        members: 3,
        maxMembers: 5,
        startTime: '14:00',
        duration: 3,
        description: 'Discussing wave functions and Schrödinger equation',
        level: 'Advanced',
        isActive: true,
        tags: ['Quantum', 'Theory']
    },
    {
        id: 3,
        name: 'Data Structures Practice',
        subject: 'CS',
        location: 'CS Lab',
        host: 'Mike Johnson',
        members: 5,
        maxMembers: 8,
        startTime: '16:00',
        duration: 2,
        description: 'Coding practice: Trees, Graphs, and Dynamic Programming',
        level: 'Intermediate',
        isActive: true,
        tags: ['Algorithms', 'Coding']
    },
    {
        id: 4,
        name: 'Organic Chemistry',
        subject: 'Chemistry',
        location: 'Study Hall B',
        host: 'Emma Wilson',
        members: 3,
        maxMembers: 6,
        startTime: '13:00',
        duration: 2,
        description: 'Reaction mechanisms and synthesis pathways',
        level: 'Intermediate',
        isActive: false,
        tags: ['Organic', 'Lab Prep']
    },
    {
        id: 5,
        name: 'Linear Algebra Study',
        subject: 'Math',
        location: 'Main Library',
        host: 'David Lee',
        members: 2,
        maxMembers: 4,
        startTime: '17:00',
        duration: 1.5,
        description: 'Eigenvalues, eigenvectors, and matrix transformations',
        level: 'Beginner',
        isActive: true,
        tags: ['Linear Algebra', 'Matrices']
    },
    {
        id: 6,
        name: 'Web Development Workshop',
        subject: 'CS',
        location: 'CS Lab',
        host: 'Lisa Park',
        members: 6,
        maxMembers: 10,
        startTime: '18:00',
        duration: 3,
        description: 'Building full-stack applications with React and Node.js',
        level: 'Intermediate',
        isActive: true,
        tags: ['Web Dev', 'React', 'Node.js']
    }
];

// My active groups (user is member of)
const myActiveGroups = [1, 3]; // Group IDs

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    renderMyGroups();
    renderAllGroups();
    setupEventListeners();
});

function renderMyGroups() {
    const container = document.getElementById('myGroupsList');
    const myGroups = studyGroups.filter(g => myActiveGroups.includes(g.id));

    if (myGroups.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-users-slash"></i>
                <p>You haven't joined any groups yet</p>
                <button class="btn btn-primary" onclick="scrollToAvailable()">
                    Browse Available Groups
                </button>
            </div>
        `;
        return;
    }

    container.innerHTML = myGroups.map(group => `
        <div class="my-group-card">
            <div class="my-group-header">
                <div>
                    <h4>${group.name}</h4>
                    <div class="group-meta">
                        <span><i class="fas fa-book"></i> ${group.subject}</span>
                        <span><i class="fas fa-map-marker-alt"></i> ${group.location}</span>
                        <span><i class="fas fa-clock"></i> ${group.startTime} (${group.duration}h)</span>
                    </div>
                </div>
                <div class="group-status-badge ${group.isActive ? 'active' : 'scheduled'}">
                    ${group.isActive ? '🟢 Active Now' : '📅 Scheduled'}
                </div>
            </div>
            <div class="my-group-actions">
                <button class="btn btn-sm btn-primary" onclick="openGroupChat(${group.id})">
                    <i class="fas fa-comments"></i> Open Chat
                </button>
                <button class="btn btn-sm btn-outline" onclick="viewGroupDetails(${group.id})">
                    <i class="fas fa-info-circle"></i> Details
                </button>
                <button class="btn btn-sm btn-danger" onclick="leaveGroup(${group.id})">
                    <i class="fas fa-sign-out-alt"></i> Leave
                </button>
            </div>
        </div>
    `).join('');
}

function renderAllGroups() {
    const grid = document.getElementById('groupsGrid');
    const availableGroups = studyGroups.filter(g => !myActiveGroups.includes(g.id));

    grid.innerHTML = availableGroups.map(group => createGroupCard(group)).join('');
}

function createGroupCard(group) {
    const isFull = group.members >= group.maxMembers;
    const percentage = Math.round((group.members / group.maxMembers) * 100);
    
    const levelColors = {
        'Beginner': '#10b981',
        'Intermediate': '#f59e0b',
        'Advanced': '#ef4444'
    };

    return `
        <div class="group-card" data-subject="${group.subject}">
            <div class="group-card-header">
                <div class="group-icon">
                    <i class="fas fa-users"></i>
                </div>
                <span class="group-level" style="background: ${levelColors[group.level]};">
                    ${group.level}
                </span>
            </div>
            
            <h4 class="group-title">${group.name}</h4>
            
            <div class="group-info">
                <div class="info-item">
                    <i class="fas fa-book"></i>
                    <span>${group.subject}</span>
                </div>
                <div class="info-item">
                    <i class="fas fa-user"></i>
                    <span>Host: ${group.host}</span>
                </div>
                <div class="info-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${group.location}</span>
                </div>
                <div class="info-item">
                    <i class="fas fa-clock"></i>
                    <span>${group.startTime} - ${group.duration}h</span>
                </div>
            </div>

            <div class="group-members-bar">
                <div class="members-info">
                    <i class="fas fa-users"></i>
                    <span>${group.members} / ${group.maxMembers} members</span>
                </div>
                <div class="members-progress">
                    <div class="members-fill" style="width: ${percentage}%;"></div>
                </div>
            </div>

            <div class="group-tags">
                ${group.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>

            <div class="group-card-actions">
                <button class="btn btn-sm btn-outline" onclick="viewGroupDetails(${group.id})">
                    <i class="fas fa-info-circle"></i> Details
                </button>
                <button class="btn btn-sm btn-primary" onclick="joinGroup(${group.id})" ${isFull ? 'disabled' : ''}>
                    <i class="fas fa-user-plus"></i> ${isFull ? 'Full' : 'Join'}
                </button>
            </div>
        </div>
    `;
}

function setupEventListeners() {
    // Create group button
    document.getElementById('createGroupBtn').addEventListener('click', () => {
        document.getElementById('createGroupModal').classList.add('active');
    });

    // Create group form
    document.getElementById('createGroupForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Group created successfully! 🎉', 'success');
        document.getElementById('createGroupModal').classList.remove('active');
        e.target.reset();
        
        // Refresh the groups list
        setTimeout(() => renderAllGroups(), 500);
    });

    // Search
    document.getElementById('groupSearch').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        filterGroups(query);
    });

    // Subject filters
    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            
            const subject = chip.dataset.subject;
            filterBySubject(subject);
        });
    });

    // View toggle
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const view = btn.dataset.view;
            const grid = document.getElementById('groupsGrid');
            
            if (view === 'list') {
                grid.classList.add('list-view');
            } else {
                grid.classList.remove('list-view');
            }
        });
    });

    // Modal close
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
        });
    });

    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
}

function filterGroups(query) {
    const cards = document.querySelectorAll('.group-card');
    
    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(query)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function filterBySubject(subject) {
    const cards = document.querySelectorAll('.group-card');
    
    cards.forEach(card => {
        if (subject === 'all' || card.dataset.subject === subject) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function viewGroupDetails(groupId) {
    const group = studyGroups.find(g => g.id === groupId);
    if (!group) return;

    const modal = document.getElementById('groupDetailsModal');
    const title = document.getElementById('groupDetailsTitle');
    const body = document.getElementById('groupDetailsBody');

    const isMember = myActiveGroups.includes(groupId);
    const isFull = group.members >= group.maxMembers;

    title.innerHTML = `<i class="fas fa-users"></i> ${group.name}`;
    
    body.innerHTML = `
        <div class="group-details-content">
            <div class="detail-header">
                <div class="detail-badges">
                    <span class="badge-large subject">${group.subject}</span>
                    <span class="badge-large level">${group.level}</span>
                    ${group.isActive ? '<span class="badge-large active">🟢 Active Now</span>' : '<span class="badge-large">📅 Scheduled</span>'}
                </div>
            </div>

            <div class="detail-section">
                <h4><i class="fas fa-info-circle"></i> About</h4>
                <p>${group.description}</p>
            </div>

            <div class="detail-grid">
                <div class="detail-item">
                    <i class="fas fa-user-tie"></i>
                    <div>
                        <div class="detail-label">Host</div>
                        <div class="detail-value">${group.host}</div>
                    </div>
                </div>
                <div class="detail-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <div>
                        <div class="detail-label">Location</div>
                        <div class="detail-value">${group.location}</div>
                    </div>
                </div>
                <div class="detail-item">
                    <i class="fas fa-clock"></i>
                    <div>
                        <div class="detail-label">Time</div>
                        <div class="detail-value">${group.startTime}</div>
                    </div>
                </div>
                <div class="detail-item">
                    <i class="fas fa-hourglass-half"></i>
                    <div>
                        <div class="detail-label">Duration</div>
                        <div class="detail-value">${group.duration} hours</div>
                    </div>
                </div>
                <div class="detail-item">
                    <i class="fas fa-users"></i>
                    <div>
                        <div class="detail-label">Participants</div>
                        <div class="detail-value">${group.members} / ${group.maxMembers}</div>
                    </div>
                </div>
            </div>

            <div class="detail-section">
                <h4><i class="fas fa-tags"></i> Topics</h4>
                <div class="tags-list">
                    ${group.tags.map(tag => `<span class="tag-large">${tag}</span>`).join('')}
                </div>
            </div>

            ${isMember ? `
                <div class="detail-actions">
                    <button class="btn btn-primary" onclick="openGroupChat(${group.id})">
                        <i class="fas fa-comments"></i> Open Group Chat
                    </button>
                    <button class="btn btn-outline" onclick="getDirections('${group.location}')">
                        <i class="fas fa-directions"></i> Get Directions
                    </button>
                    <button class="btn btn-danger" onclick="leaveGroup(${group.id})">
                        <i class="fas fa-sign-out-alt"></i> Leave Group
                    </button>
                </div>
            ` : `
                <div class="detail-actions">
                    <button class="btn btn-primary" onclick="joinGroup(${group.id})" ${isFull ? 'disabled' : ''}>
                        <i class="fas fa-user-plus"></i> ${isFull ? 'Group is Full' : 'Join This Group'}
                    </button>
                    <button class="btn btn-outline" onclick="getDirections('${group.location}')">
                        <i class="fas fa-directions"></i> Get Directions
                    </button>
                </div>
            `}
        </div>
    `;

    modal.classList.add('active');
}

function joinGroup(groupId) {
    const group = studyGroups.find(g => g.id === groupId);
    if (!group) return;

    if (group.members >= group.maxMembers) {
        showToast('Sorry, this group is full!', 'error');
        return;
    }

    group.members++;
    myActiveGroups.push(groupId);
    
    showToast(`Successfully joined "${group.name}"! 🎉`, 'success');
    
    renderMyGroups();
    renderAllGroups();
    
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
}

function leaveGroup(groupId) {
    const group = studyGroups.find(g => g.id === groupId);
    if (!group) return;

    if (confirm(`Are you sure you want to leave "${group.name}"?`)) {
        group.members--;
        const index = myActiveGroups.indexOf(groupId);
        if (index > -1) {
            myActiveGroups.splice(index, 1);
        }
        
        showToast('You have left the group.', 'success');
        
        renderMyGroups();
        renderAllGroups();
        
        document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
    }
}

function openGroupChat(groupId) {
    const group = studyGroups.find(g => g.id === groupId);
    showToast(`Opening chat for "${group.name}"...`, 'info');
    // Future: Open dedicated chat interface
}

function getDirections(location) {
    showToast(`📍 Directions to ${location}`, 'info');
    // Navigate to campus pulse with location highlighted
    setTimeout(() => {
        window.location.href = `campus-pulse.html?location=${encodeURIComponent(location)}`;
    }, 1000);
}

function scrollToAvailable() {
    document.getElementById('groupsGrid').scrollIntoView({ behavior: 'smooth' });
}

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    toast.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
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
window.studyGroupsModule = {
    viewGroupDetails,
    joinGroup,
    leaveGroup,
    openGroupChat,
    getDirections
};

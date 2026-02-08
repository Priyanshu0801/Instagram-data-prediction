// ===== Global Variables =====
let allUsers = [];
let currentSortBy = 'username';

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    loadAnalytics();
    loadUsers();
    setupSearchFunctionality();
    setupSortFunctionality();
}

// ===== Navigation Setup =====
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked
            this.classList.add('active');
            
            // Hide all sections
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active');
            });
            
            // Show selected section
            const sectionId = this.dataset.section;
            document.getElementById(sectionId).classList.add('active');
        });
    });
}

// ===== Load Analytics =====
function loadAnalytics() {
    fetch('/api/analytics')
        .then(response => response.json())
        .then(data => {
            displayAnalytics(data);
        })
        .catch(error => {
            console.error('Error loading analytics:', error);
            showError('Failed to load analytics');
        });
}

function displayAnalytics(data) {
    // Update total users
    document.getElementById('totalUsers').textContent = data.total_users;
    
    // Update total categories
    document.getElementById('totalCategories').textContent = data.category_count;
    
    // Display max posts
    if (data.max_posts) {
        document.getElementById('maxPosts').innerHTML = `
            <div class="user-highlight">
                <div class="username">${data.max_posts.username}</div>
                <div class="stat">📸 Posts: ${data.max_posts['No of posts'].toLocaleString()}</div>
                <div class="stat">👤 Name: ${data.max_posts.Name}</div>
                <div class="stat">📂 Category: ${data.max_posts.type_of_page}</div>
            </div>
        `;
    }
    
    // Display max followers
    if (data.max_followers) {
        document.getElementById('maxFollowers').innerHTML = `
            <div class="user-highlight">
                <div class="username">${data.max_followers.username}</div>
                <div class="stat">⭐ Followers: ${Number(data.max_followers['No of followers']).toLocaleString()}</div>
                <div class="stat">👤 Name: ${data.max_followers.Name}</div>
                <div class="stat">📂 Category: ${data.max_followers.type_of_page}</div>
            </div>
        `;
    }
    
    // Display max following
    if (data.max_following) {
        document.getElementById('maxFollowing').innerHTML = `
            <div class="user-highlight">
                <div class="username">${data.max_following.username}</div>
                <div class="stat">🔗 Following: ${Number(data.max_following['No of following']).toLocaleString()}</div>
                <div class="stat">👤 Name: ${data.max_following.Name}</div>
                <div class="stat">📂 Category: ${data.max_following.type_of_page}</div>
            </div>
        `;
    }
    
    // Display categories
    if (data.categories && data.categories.length > 0) {
        const categoriesList = document.getElementById('categoriesList');
        categoriesList.innerHTML = data.categories
            .map(category => `<span class="category-tag">${category || 'Unknown'}</span>`)
            .join('');
    }
}

// ===== Load Users =====
function loadUsers() {
    fetch('/api/users')
        .then(response => response.json())
        .then(data => {
            allUsers = data;
            displayUsers(allUsers);
        })
        .catch(error => {
            console.error('Error loading users:', error);
            showError('Failed to load users');
        });
}

function displayUsers(users) {
    const usersList = document.getElementById('usersList');
    
    if (users.length === 0) {
        usersList.innerHTML = '<p class="loading">No users found</p>';
        return;
    }
    
    usersList.innerHTML = users
        .map(user => createUserCard(user))
        .join('');
}

function createUserCard(user) {
    return `
        <div class="user-card">
            <h4>@${user.username}</h4>
            <div class="user-info">
                <div class="info-row">
                    <span class="info-label">Posts</span>
                    <span class="info-value">${user['No of posts'].toLocaleString()}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Followers</span>
                    <span class="info-value">${Number(user['No of followers']).toLocaleString()}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Following</span>
                    <span class="info-value">${Number(user['No of following']).toLocaleString()}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Category</span>
                    <span class="info-value">${user.type_of_page || 'Unknown'}</span>
                </div>
            </div>
            <div class="user-name">👤 ${user.Name}</div>
            ${user.Bio ? `<div class="user-bio" style="margin-top: 10px; color: var(--text-secondary); font-size: 0.85em;">📝 ${user.Bio.substring(0, 100)}...</div>` : ''}
        </div>
    `;
}

// ===== Sort Functionality =====
function setupSortFunctionality() {
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', function() {
        currentSortBy = this.value;
        sortAndDisplayUsers();
    });
}

function sortAndDisplayUsers() {
    let sortedUsers = [...allUsers];
    
    switch(currentSortBy) {
        case 'followers':
            sortedUsers.sort((a, b) => Number(b['No of followers']) - Number(a['No of followers']));
            break;
        case 'posts':
            sortedUsers.sort((a, b) => Number(b['No of posts']) - Number(a['No of posts']));
            break;
        case 'following':
            sortedUsers.sort((a, b) => Number(b['No of following']) - Number(a['No of following']));
            break;
        case 'username':
        default:
            sortedUsers.sort((a, b) => a.username.localeCompare(b.username));
    }
    
    displayUsers(sortedUsers);
}

// ===== Search Functionality =====
function setupSearchFunctionality() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

function performSearch() {
    const query = document.getElementById('searchInput').value.trim();
    
    if (!query) {
        document.getElementById('searchResults').innerHTML = 
            '<p class="info">Enter a search term to find users</p>';
        return;
    }
    
    fetch(`/api/search?q=${encodeURIComponent(query)}`)
        .then(response => response.json())
        .then(data => {
            const searchResults = document.getElementById('searchResults');
            
            if (data.length === 0) {
                searchResults.innerHTML = '<p class="info">No users found matching your search</p>';
            } else {
                searchResults.innerHTML = data
                    .map(user => createUserCard(user))
                    .join('');
            }
        })
        .catch(error => {
            console.error('Error searching users:', error);
            showError('Search failed. Please try again.');
        });
}

// ===== Error Handling =====
function showError(message) {
    console.error(message);
    // Could be extended to show a toast notification
}

// ===== Utility Functions =====
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

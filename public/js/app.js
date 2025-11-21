const API_URL = 'http://localhost:3000/api';

// Helper to get token
const getToken = () => localStorage.getItem('token');

// Helper to check if logged in
const isLoggedIn = () => !!getToken();

// Helper to logout
const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    window.location.href = 'index.html';
};

// Helper for authorized fetch
const authFetch = async (url, options = {}) => {
    const token = getToken();
    const headers = {
        ...options.headers,
        'x-auth-token': token
    };

    const response = await fetch(url, { ...options, headers });

    if (response.status === 401) {
        logout();
        return null;
    }

    return response;
};

// Update Navbar based on auth state
const updateNavbar = () => {
    const navLinks = document.getElementById('nav-links');
    if (!navLinks) return;

    let links = `<li><a href="notes.html">Notes</a></li>`;

    if (isLoggedIn()) {
        const role = localStorage.getItem('role');
        if (role === 'teacher') {
            links += `<li><a href="upload.html">Upload</a></li>`;
        }
        links += `<li><a href="#" onclick="logout()">Logout</a></li>`;
    } else {
        links += `
      <li><a href="login.html">Login</a></li>
      <li><a href="register.html">Register</a></li>
    `;
    }
    navLinks.innerHTML = links;
};

// Show Alert
// Show Alert
const showAlert = (msg, type = 'error') => {
    // Remove existing alerts
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) existingAlert.remove();

    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.appendChild(document.createTextNode(msg));

    const form = document.querySelector('form');

    if (form) {
        form.parentNode.insertBefore(alertDiv, form);
    } else {
        // Find the main container (not the navbar one)
        const containers = document.querySelectorAll('.container');
        // Usually the second container is the main content if navbar is present
        const mainContainer = containers.length > 1 ? containers[1] : containers[0];

        if (mainContainer) {
            mainContainer.insertBefore(alertDiv, mainContainer.firstChild);
        }
    }

    setTimeout(() => {
        const alert = document.querySelector('.alert');
        if (alert) alert.remove();
    }, 3000);
};

document.addEventListener('DOMContentLoaded', updateNavbar);

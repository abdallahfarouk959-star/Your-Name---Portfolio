// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Sample recommendations data
const sampleRecommendations = [
    {
        id: 1,
        name: 'John Doe',
        message: 'A talented developer with great attention to detail. Delivered the project ahead of schedule!'
    },
    {
        id: 2,
        name: 'Jane Smith',
        message: 'Excellent problem-solving skills and always willing to help the team. A true asset to any project.'
    },
    {
        id: 3,
        name: 'Mike Johnson',
        message: 'Creative and dedicated professional who consistently delivers high-quality work.'
    }
];

// DOM Elements
const recommendationsList = document.getElementById('recommendations-list');
const recommendationForm = document.getElementById('recommendation-form');
const successMessage = document.createElement('div');
successMessage.className = 'success-message';
successMessage.textContent = 'Thank you for your recommendation!';
document.body.appendChild(successMessage);

// Display sample recommendations
function displayRecommendations(recommendations) {
    recommendationsList.innerHTML = ''; // Clear existing recommendations
    
    recommendations.forEach(rec => {
        const recommendationElement = document.createElement('div');
        recommendationElement.className = 'recommendation';
        recommendationElement.innerHTML = `
            <p>"${rec.message}"</p>
            <p class="author">— ${rec.name || 'Anonymous'}</p>
        `;
        recommendationsList.appendChild(recommendationElement);
    });
}

// Add new recommendation
function addRecommendation(name, message) {
    const newRecommendation = {
        id: Date.now(),
        name: name.trim() || 'Anonymous',
        message: message.trim()
    };
    
    // Add to the beginning of the array
    sampleRecommendations.unshift(newRecommendation);
    
    // Update the display
    displayRecommendations(sampleRecommendations);
    
    // Show success message
    showSuccessMessage();
}

// Show success message
function showSuccessMessage() {
    successMessage.style.display = 'block';
    
    // Hide after 3 seconds
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 3000);
}

// Form submission handler
recommendationForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nameInput = document.getElementById('name');
    const messageInput = document.getElementById('message');
    
    addRecommendation(nameInput.value, messageInput.value);
    
    // Reset form
    recommendationForm.reset();
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Adjust for fixed header
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            const navLinks = document.querySelector('.nav-links');
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        }
    });
});

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        const navLinks = document.querySelector('.nav-links');
        navLinks.classList.toggle('active');
    });
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Display sample recommendations
    displayRecommendations(sampleRecommendations);
    
    // Add animation on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.skill, .project-card, .recommendation');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('animate');
            }
        });
    };
    
    // Initial check
    animateOnScroll();
    
    // Check on scroll
    window.addEventListener('scroll', animateOnScroll);
});

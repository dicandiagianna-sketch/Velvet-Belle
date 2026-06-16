document.addEventListener('DOMContentLoaded', () => {
    // 1) Navigation Scroll Effect
    const header = document.querySelector('.main-header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check on load

    // 2) Mobile Navigation Toggle
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 3) Interactive Search Bar suggestions
    const searchBox = document.querySelector('.search-box');
    const searchInput = document.getElementById('product-search');
    const searchDropdown = document.getElementById('search-results');
    const searchResultItems = document.querySelectorAll('.search-result-item');

    if (searchInput && searchDropdown) {
        // Toggle focus classes
        searchInput.addEventListener('focus', () => {
            searchBox.classList.add('focused');
            searchBox.classList.add('active');
            if (searchInput.value.trim().length > 0) {
                searchDropdown.classList.add('open');
            }
        });

        searchInput.addEventListener('blur', (e) => {
            searchBox.classList.remove('focused');
            if (searchInput.value.trim().length === 0) {
                searchBox.classList.remove('active');
            }
            // Delay closing slightly to allow clicks on search suggestions
            setTimeout(() => {
                if (document.activeElement !== searchInput) {
                    searchDropdown.classList.remove('open');
                }
            }, 200);
        });

        // Filter list items based on user input
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase().trim();
            
            if (query.length > 0) {
                searchBox.classList.add('active');
                searchDropdown.classList.add('open');
                
                let matchesCount = 0;
                searchResultItems.forEach(item => {
                    const title = item.querySelector('.item-title').textContent.toLowerCase();
                    const category = item.querySelector('.item-category').textContent.toLowerCase();
                    
                    if (title.includes(query) || category.includes(query)) {
                        item.style.display = 'flex';
                        matchesCount++;
                    } else {
                        item.style.display = 'none';
                    }
                });
                
                // Show a header indicating count, or adjust header
                const headerText = searchDropdown.querySelector('.search-dropdown-header');
                if (matchesCount === 0) {
                    headerText.textContent = 'No products found';
                } else {
                    headerText.textContent = `Matching Products (${matchesCount})`;
                }
            } else {
                searchDropdown.classList.remove('open');
            }
        });
    }

    // 4) Registration Form & Modal Flow
    const registerForm = document.getElementById('circle-form');
    const successModal = document.getElementById('success-modal');
    const registeredNameSpan = document.getElementById('registered-name');
    const closeModalBtn = document.getElementById('close-modal');
    const modalOkBtn = document.getElementById('modal-ok-btn');

    if (registerForm && successModal) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('user-name');
            const emailInput = document.getElementById('user-email');
            
            if (nameInput.value.trim() && emailInput.value.trim()) {
                // Set name in success message
                registeredNameSpan.textContent = nameInput.value.trim();
                
                // Open modal with smooth fade-in
                successModal.classList.add('open');
                document.body.style.overflow = 'hidden'; // Lock scrolling
                
                // Clear input fields
                registerForm.reset();
                // Reset floating label inputs state
                nameInput.blur();
                emailInput.blur();
            }
        });

        // Close functions
        const closeModal = () => {
            successModal.classList.remove('open');
            document.body.style.overflow = ''; // Restore scrolling
        };

        closeModalBtn.addEventListener('click', closeModal);
        modalOkBtn.addEventListener('click', closeModal);
        
        // Close modal when clicking outside content area
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                closeModal();
            }
        });
    }

    // 5) Scroll Reveal Transitions
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Stop observing once animated in
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null, // viewport
            threshold: 0.15, // 15% element is visible
            rootMargin: '0px 0px -50px 0px' // offset bottom triggers slightly
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for older browsers
        revealElements.forEach(element => {
            element.classList.add('active');
        });
    }
});

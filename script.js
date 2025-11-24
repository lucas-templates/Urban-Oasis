// Project Gallery Data
const projects = [
    {
        id: 1,
        title: "Downtown Office Complex",
        category: "commercial",
        description: "A stunning 500 sq ft vertical garden transforming the lobby",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%234CAF50' width='400' height='300'/%3E%3Cpath d='M100 200 L120 100 L140 150 L160 80 L180 120 L200 60 L220 100 L240 140 L260 90 L280 130 L300 70' stroke='%23ffffff' stroke-width='8' fill='none'/%3E%3Ccircle cx='120' cy='100' r='15' fill='%23EC407A'/%3E%3Ccircle cx='200' cy='60' r='15' fill='%239C27B0'/%3E%3Ccircle cx='280' cy='130' r='15' fill='%23EC407A'/%3E%3C/svg%3E"
    },
    {
        id: 2,
        title: "Residential Rooftop Garden",
        category: "residential",
        description: "Private vertical garden creating a serene urban oasis",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%234CAF50' width='400' height='300'/%3E%3Cpath d='M80 220 L100 120 L120 170 L140 100 L160 140 L180 80 L200 120 L220 160 L240 110 L260 150 L280 90 L300 130 L320 180' stroke='%23ffffff' stroke-width='8' fill='none'/%3E%3Ccircle cx='100' cy='120' r='12' fill='%239C27B0'/%3E%3Ccircle cx='180' cy='80' r='12' fill='%23EC407A'/%3E%3Ccircle cx='260' cy='150' r='12' fill='%239C27B0'/%3E%3Ccircle cx='320' cy='180' r='12' fill='%23EC407A'/%3E%3C/svg%3E"
    },
    {
        id: 3,
        title: "City Park Installation",
        category: "public",
        description: "Community vertical garden enhancing public space",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%234CAF50' width='400' height='300'/%3E%3Cpath d='M60 240 L80 140 L100 190 L120 120 L140 160 L160 100 L180 140 L200 80 L220 120 L240 160 L260 110 L280 150 L300 90 L320 130 L340 180' stroke='%23ffffff' stroke-width='7' fill='none'/%3E%3Ccircle cx='80' cy='140' r='14' fill='%23EC407A'/%3E%3Ccircle cx='160' cy='100' r='14' fill='%239C27B0'/%3E%3Ccircle cx='240' cy='160' r='14' fill='%23EC407A'/%3E%3Ccircle cx='320' cy='130' r='14' fill='%239C27B0'/%3E%3C/svg%3E"
    },
    {
        id: 4,
        title: "Modern Apartment Building",
        category: "residential",
        description: "Elegant green wall system for luxury apartments",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%234CAF50' width='400' height='300'/%3E%3Cpath d='M90 210 L110 110 L130 160 L150 90 L170 130 L190 70 L210 110 L230 150 L250 100 L270 140 L290 80 L310 120' stroke='%23ffffff' stroke-width='8' fill='none'/%3E%3Ccircle cx='110' cy='110' r='13' fill='%239C27B0'/%3E%3Ccircle cx='190' cy='70' r='13' fill='%23EC407A'/%3E%3Ccircle cx='270' cy='140' r='13' fill='%239C27B0'/%3E%3C/svg%3E"
    },
    {
        id: 5,
        title: "Shopping Mall Centerpiece",
        category: "commercial",
        description: "Impressive 800 sq ft living wall as mall centerpiece",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%234CAF50' width='400' height='300'/%3E%3Cpath d='M70 230 L90 130 L110 180 L130 110 L150 150 L170 90 L190 130 L210 170 L230 120 L250 160 L270 100 L290 140 L310 190' stroke='%23ffffff' stroke-width='7' fill='none'/%3E%3Ccircle cx='90' cy='130' r='15' fill='%23EC407A'/%3E%3Ccircle cx='170' cy='90' r='15' fill='%239C27B0'/%3E%3Ccircle cx='250' cy='160' r='15' fill='%23EC407A'/%3E%3Ccircle cx='310' cy='190' r='15' fill='%239C27B0'/%3E%3C/svg%3E"
    },
    {
        id: 6,
        title: "University Campus Green Wall",
        category: "public",
        description: "Educational vertical garden promoting sustainability",
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%234CAF50' width='400' height='300'/%3E%3Cpath d='M100 200 L120 100 L140 150 L160 80 L180 120 L200 60 L220 100 L240 140 L260 90 L280 130 L300 70 L320 110' stroke='%23ffffff' stroke-width='8' fill='none'/%3E%3Ccircle cx='120' cy='100' r='14' fill='%239C27B0'/%3E%3Ccircle cx='200' cy='60' r='14' fill='%23EC407A'/%3E%3Ccircle cx='280' cy='130' r='14' fill='%239C27B0'/%3E%3Ccircle cx='320' cy='110' r='14' fill='%23EC407A'/%3E%3C/svg%3E"
    }
];

// Initialize Gallery
function initGallery() {
    const galleryContainer = document.getElementById('gallery-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Render all projects initially
    renderProjects(projects);
    
    // Add event listeners to filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter projects
            const filter = button.getAttribute('data-filter');
            const filteredProjects = filter === 'all' 
                ? projects 
                : projects.filter(project => project.category === filter);
            
            renderProjects(filteredProjects);
        });
    });
}

// Render Projects
function renderProjects(projectsToRender) {
    const galleryContainer = document.getElementById('gallery-container');
    galleryContainer.innerHTML = '';
    
    if (projectsToRender.length === 0) {
        galleryContainer.innerHTML = '<div class="col-12 text-center"><p>No projects found in this category.</p></div>';
        return;
    }
    
    projectsToRender.forEach(project => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4';
        
        col.innerHTML = `
            <div class="gallery-item" data-category="${project.category}">
                <img src="${project.image}" alt="${project.title}">
                <div class="gallery-item-overlay">
                    <h3 class="gallery-item-title">${project.title}</h3>
                    <p class="gallery-item-category">${project.category}</p>
                    <p class="mt-2">${project.description}</p>
                </div>
            </div>
        `;
        
        galleryContainer.appendChild(col);
    });
}

// Air Quality Calculator
function initCalculator() {
    const calculatorForm = document.getElementById('calculator-form');
    const resultsContainer = document.getElementById('calculator-results');
    
    calculatorForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const wallArea = parseFloat(document.getElementById('wall-area').value);
        const plantDensity = document.getElementById('plant-density').value;
        const spaceVolume = parseFloat(document.getElementById('space-volume').value);
        
        // Calculate air quality improvement
        const densityMultiplier = {
            low: 0.5,
            medium: 1,
            high: 2
        };
        
        const plants = wallArea * densityMultiplier[plantDensity];
        const co2Reduction = (plants * 0.5).toFixed(1); // kg per year
        const oxygenProduction = (plants * 0.1).toFixed(1); // kg per day
        const airPurification = ((plants / spaceVolume) * 100).toFixed(1); // percentage improvement
        
        // Calculate air quality index improvement
        const aqiImprovement = Math.min(airPurification * 0.3, 40).toFixed(1);
        
        // Display results
        resultsContainer.innerHTML = `
            <div class="result-card">
                <i class="bi bi-wind"></i>
                <h3>Air Quality Impact</h3>
                <div class="result-metric">${aqiImprovement}%</div>
                <p class="result-description">Air Quality Index Improvement</p>
                <div class="mt-4">
                    <p class="result-text">
                        <strong>${co2Reduction} kg</strong> CO₂ removed per year
                    </p>
                    <p class="result-text">
                        <strong>${oxygenProduction} kg</strong> oxygen produced per day
                    </p>
                    <p class="result-text">
                        <strong>${plants.toFixed(0)}</strong> plants in your vertical garden
                    </p>
                </div>
            </div>
        `;
        
        // Smooth scroll to results
        resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
}

// Smooth scroll for navigation links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initGallery();
    initCalculator();
    initSmoothScroll();
});


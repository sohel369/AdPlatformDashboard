/**
 * Geo-Targeting JavaScript - Functional Map & Radius
 * Features: Canvas-based map, radius circle, real-time calculations
 */

// Map state
const mapState = {
    radius: 30,
    centerX: 300,
    centerY: 200,
    scale: 3 // pixels per mile
};

/**
 * Draw map on canvas
 */
function drawMap() {
    const canvas = document.getElementById('map-canvas');
    const ctx = canvas.getContext('2d');

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#E6F0FF');
    gradient.addColorStop(1, '#F7F9FC');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = '#E1E8ED';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 50) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
    }
    for (let i = 0; i < canvas.height; i += 50) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
    }

    // Draw radius circle
    const radiusPixels = mapState.radius * mapState.scale;

    // Outer circle (border)
    ctx.beginPath();
    ctx.arc(mapState.centerX, mapState.centerY, radiusPixels, 0, 2 * Math.PI);
    ctx.strokeStyle = '#0066FF';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Inner fill (semi-transparent)
    ctx.beginPath();
    ctx.arc(mapState.centerX, mapState.centerY, radiusPixels, 0, 2 * Math.PI);
    ctx.fillStyle = 'rgba(0, 102, 255, 0.1)';
    ctx.fill();

    // Draw center marker
    ctx.beginPath();
    ctx.arc(mapState.centerX, mapState.centerY, 8, 0, 2 * Math.PI);
    ctx.fillStyle = '#FF4757';
    ctx.fill();
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw radius label
    ctx.font = 'bold 14px -apple-system, sans-serif';
    ctx.fillStyle = '#0066FF';
    ctx.textAlign = 'center';
    ctx.fillText(`${mapState.radius} miles`, mapState.centerX, mapState.centerY - radiusPixels - 10);

    // Draw location pins (simulated)
    drawLocationPin(ctx, mapState.centerX + 40, mapState.centerY - 30);
    drawLocationPin(ctx, mapState.centerX - 50, mapState.centerY + 20);
    drawLocationPin(ctx, mapState.centerX + 60, mapState.centerY + 40);
}

/**
 * Draw location pin
 */
function drawLocationPin(ctx, x, y) {
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, 2 * Math.PI);
    ctx.fillStyle = '#6C63FF';
    ctx.fill();
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 1;
    ctx.stroke();
}

/**
 * Calculate coverage statistics
 */
function calculateStats(radius) {
    const area = Math.PI * radius * radius;
    const reach = Math.floor(area * 850); // ~850 users per square mile

    return {
        reach: reach,
        area: Math.floor(area)
    };
}

/**
 * Format number with commas
 */
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * Update all displays
 */
function updateDisplays(radius) {
    const stats = calculateStats(radius);

    // Update slider value
    document.getElementById('slider-value').textContent = radius;

    // Update radius display
    document.getElementById('radius-display').textContent = `${radius} miles`;

    // Update reach display
    document.getElementById('reach-display').textContent = `${(stats.reach / 1000000).toFixed(1)}M users`;

    // Update stats
    document.getElementById('stat-reach').textContent = `${formatNumber(stats.reach)} users`;
    document.getElementById('stat-area').textContent = `${formatNumber(stats.area)} sq mi`;

    // Update map state and redraw
    mapState.radius = radius;
    drawMap();
}

/**
 * Initialize radius slider
 */
function initRadiusSlider() {
    const slider = document.getElementById('radius-slider');

    slider.addEventListener('input', (e) => {
        const radius = parseInt(e.target.value);
        updateDisplays(radius);
    });

    // Initialize with default value
    updateDisplays(slider.value);
}

/**
 * Initialize postcode input
 */
function initPostcodeInput() {
    const postcodeInput = document.getElementById('postcode');

    postcodeInput.addEventListener('change', (e) => {
        const postcode = e.target.value.trim();
        if (postcode) {
            console.log('Postcode entered:', postcode);
            // In a real app, this would geocode the postcode
            // For now, we just log it and simulate a map update
            animateMapCenter();
        }
    });
}

/**
 * Animate map center (simulated location change)
 */
function animateMapCenter() {
    const canvas = document.getElementById('map-canvas');
    const originalX = mapState.centerX;
    const originalY = mapState.centerY;
    const newX = 200 + Math.random() * 200;
    const newY = 150 + Math.random() * 100;

    let progress = 0;
    const duration = 500; // ms
    const startTime = Date.now();

    function animate() {
        const elapsed = Date.now() - startTime;
        progress = Math.min(elapsed / duration, 1);

        // Ease in-out
        const eased = progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        mapState.centerX = originalX + (newX - originalX) * eased;
        mapState.centerY = originalY + (newY - originalY) * eased;

        drawMap();

        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }

    animate();
}

/**
 * Initialize buttons
 */
function initButtons() {
    const resetBtn = document.getElementById('reset-btn');
    const applyBtn = document.getElementById('apply-btn');

    resetBtn.addEventListener('click', () => {
        document.getElementById('radius-slider').value = 30;
        document.getElementById('postcode').value = '';
        mapState.centerX = 300;
        mapState.centerY = 200;
        updateDisplays(30);
    });

    applyBtn.addEventListener('click', () => {
        const postcode = document.getElementById('postcode').value.trim();
        const radius = parseInt(document.getElementById('radius-slider').value);

        const settings = {
            postcode: postcode || 'Not specified',
            radius: radius,
            estimatedReach: calculateStats(radius).reach,
            savedAt: new Date().toISOString()
        };

        localStorage.setItem('geo_targeting_settings', JSON.stringify(settings));
        alert('Geo-targeting settings applied successfully! ✓');
        console.log('Applied settings:', settings);
    });
}

/**
 * Load saved settings
 */
function loadSettings() {
    const saved = localStorage.getItem('geo_targeting_settings');
    if (saved) {
        const settings = JSON.parse(saved);
        if (settings.postcode && settings.postcode !== 'Not specified') {
            document.getElementById('postcode').value = settings.postcode;
        }
        if (settings.radius) {
            document.getElementById('radius-slider').value = settings.radius;
            updateDisplays(settings.radius);
        }
        console.log('Loaded saved settings:', settings);
    }
}

/**
 * Initialize geo-targeting page
 */
function initGeoTargeting() {
    console.log('Initializing geo-targeting...');

    // Set canvas size
    const canvas = document.getElementById('map-canvas');
    canvas.width = 600;
    canvas.height = 400;

    initRadiusSlider();
    initPostcodeInput();
    initButtons();
    loadSettings();

    console.log('Geo-targeting ready!');
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initGeoTargeting);

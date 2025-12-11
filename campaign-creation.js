/**
 * Campaign Creation JavaScript - Fully Functional
 * Features: Drag-and-drop upload, file validation, preview, localStorage, contenteditable
 */

// State management
const campaignState = {
    files: [],
    formData: {}
};

// Supported file types
const SUPPORTED_TYPES = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/gif': '.gif',
    'video/mp4': '.mp4',
    'video/quicktime': '.mov'
};

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

/**
 * Initialize drag-and-drop upload
 */
function initDragAndDrop() {
    const uploadZone = document.getElementById('upload-zone');
    const fileInput = document.getElementById('file-input');
    const browseBtn = document.getElementById('browse-btn');

    // Prevent default drag behaviors
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadZone.addEventListener(eventName, preventDefaults, false);
        document.body.addEventListener(eventName, preventDefaults, false);
    });

    // Highlight drop zone when item is dragged over it
    ['dragenter', 'dragover'].forEach(eventName => {
        uploadZone.addEventListener(eventName, () => {
            uploadZone.classList.add('drag-over');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        uploadZone.addEventListener(eventName, () => {
            uploadZone.classList.remove('drag-over');
        }, false);
    });

    // Handle dropped files
    uploadZone.addEventListener('drop', handleDrop, false);

    // Browse button click
    browseBtn.addEventListener('click', () => fileInput.click());

    // File input change
    fileInput.addEventListener('change', (e) => {
        handleFiles(e.target.files);
    });

    // Click on upload zone
    uploadZone.addEventListener('click', (e) => {
        if (e.target === uploadZone || e.target.closest('.upload-text, .upload-subtext')) {
            fileInput.click();
        }
    });
}

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    handleFiles(files);
}

/**
 * Handle file uploads
 */
function handleFiles(files) {
    const errorEl = document.getElementById('upload-error');
    errorEl.classList.remove('show');

    Array.from(files).forEach(file => {
        // Validate file type
        if (!SUPPORTED_TYPES[file.type]) {
            showError(`File type not supported: ${file.name}. Please use JPG, PNG, GIF, MP4, or MOV`);
            return;
        }

        // Validate file size
        if (file.size > MAX_FILE_SIZE) {
            showError(`File too large: ${file.name}. Maximum size is 50MB`);
            return;
        }

        // Add to state
        campaignState.files.push(file);

        // Display file
        displayFile(file);

        // Update previews
        updatePreviews(file);
    });
}

/**
 * Display uploaded file in list
 */
function displayFile(file) {
    const fileList = document.getElementById('file-list');
    const fileId = `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    const fileItem = document.createElement('div');
    fileItem.className = 'file-item';
    fileItem.dataset.fileId = fileId;
    fileItem.innerHTML = `
    <div class="file-info">
      <div class="file-icon">${getFileIcon(file.type)}</div>
      <div class="file-details">
        <div class="file-name">${file.name}</div>
        <div class="file-size">${formatFileSize(file.size)}</div>
      </div>
    </div>
    <button class="file-remove" onclick="removeFile('${fileId}', '${file.name}')">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </button>
  `;

    fileList.appendChild(fileItem);
}

/**
 * Remove file from upload list
 */
function removeFile(fileId, fileName) {
    // Remove from state
    campaignState.files = campaignState.files.filter(f => f.name !== fileName);

    // Remove from DOM
    const fileItem = document.querySelector(`[data-file-id="${fileId}"]`);
    if (fileItem) {
        fileItem.remove();
    }

    // Clear previews if no files left
    if (campaignState.files.length === 0) {
        clearPreviews();
    }
}

/**
 * Update ad preview frames
 */
function updatePreviews(file) {
    const previewIds = ['preview-728x90', 'preview-300x250', 'preview-320x50'];

    if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
            previewIds.forEach(id => {
                const container = document.getElementById(id);
                container.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
                container.classList.add('has-media');
            });
        };
        reader.readAsDataURL(file);
    } else if (file.type.startsWith('video/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
            previewIds.forEach(id => {
                const container = document.getElementById(id);
                container.innerHTML = `<video src="${e.target.result}" autoplay loop muted></video>`;
                container.classList.add('has-media');
            });
        };
        reader.readAsDataURL(file);
    }
}

/**
 * Clear preview frames
 */
function clearPreviews() {
    const previewIds = ['preview-728x90', 'preview-300x250', 'preview-320x50'];
    previewIds.forEach(id => {
        const container = document.getElementById(id);
        container.innerHTML = `<span>Preview Area</span>`;
        container.classList.remove('has-media');
    });
}

/**
 * Show error message
 */
function showError(message) {
    const errorEl = document.getElementById('upload-error');
    errorEl.textContent = message;
    errorEl.classList.add('show');

    setTimeout(() => {
        errorEl.classList.remove('show');
    }, 5000);
}

/**
 * Get file icon based on type
 */
function getFileIcon(type) {
    if (type.startsWith('image/')) return '📷';
    if (type.startsWith('video/')) return '🎬';
    return '📄';
}

/**
 * Format file size
 */
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Character count for inputs
 */
function initCharacterCount() {
    const headline = document.getElementById('headline');
    const headlineCount = document.getElementById('headline-count');
    const description = document.getElementById('description');
    const descriptionCount = document.getElementById('description-count');

    headline.addEventListener('input', () => {
        headlineCount.textContent = headline.value.length;
    });

    description.addEventListener('input', () => {
        const text = description.textContent;
        descriptionCount.textContent = text.length;

        // Limit to 200 characters
        if (text.length > 200) {
            description.textContent = text.substring(0, 200);
            // Move cursor to end
            const range = document.createRange();
            const sel = window.getSelection();
            range.selectNodeContents(description);
            range.collapse(false);
            sel.removeAllRanges();
            sel.addRange(range);
        }
    });
}

/**
 * Save campaign to localStorage
 */
function saveCampaign() {
    const formData = {
        name: document.getElementById('campaign-name').value,
        budget: document.getElementById('campaign-budget').value,
        startDate: document.getElementById('start-date').value,
        endDate: document.getElementById('end-date').value,
        headline: document.getElementById('headline').value,
        description: document.getElementById('description').textContent,
        ctaText: document.getElementById('cta-text').value,
        destinationUrl: document.getElementById('destination-url').value,
        files: campaignState.files.map(f => ({ name: f.name, size: f.size, type: f.type })),
        savedAt: new Date().toISOString()
    };

    localStorage.setItem('campaign_draft', JSON.stringify(formData));
    alert('Campaign saved as draft successfully! ✓');
    console.log('Saved campaign:', formData);
}

/**
 * Load draft from localStorage
 */
function loadDraft() {
    const draft = localStorage.getItem('campaign_draft');
    if (draft) {
        const data = JSON.parse(draft);
        document.getElementById('campaign-name').value = data.name || '';
        document.getElementById('campaign-budget').value = data.budget || '';
        document.getElementById('start-date').value = data.startDate || '';
        document.getElementById('end-date').value = data.endDate || '';
        document.getElementById('headline').value = data.headline || '';
        document.getElementById('description').textContent = data.description || '';
        document.getElementById('cta-text').value = data.ctaText || '';
        document.getElementById('destination-url').value = data.destinationUrl || '';

        console.log('Loaded draft campaign:', data);
    }
}

/**
 * Form submission
 */
function initFormSubmit() {
    const form = document.getElementById('campaign-form');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate form
        if (!form.checkValidity()) {
            alert('Please fill in all required fields');
            return;
        }

        if (campaignState.files.length === 0) {
            alert('Please upload at least one creative asset');
            return;
        }

        // Save and redirect
        saveCampaign();
        alert('Campaign launched successfully! 🚀');

        // In a real app, this would send to API
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    });
}

/**
 * Initialize campaign creation page
 */
function initCampaignCreation() {
    console.log('Initializing campaign creation...');

    initDragAndDrop();
    initCharacterCount();
    initFormSubmit();
    loadDraft();

    // Save draft buttons
    document.getElementById('save-draft-btn').addEventListener('click', saveCampaign);
    document.getElementById('save-draft-footer').addEventListener('click', saveCampaign);

    console.log('Campaign creation page ready!');
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initCampaignCreation);

// Make removeFile global for onclick handler
window.removeFile = removeFile;

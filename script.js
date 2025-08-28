// File upload functionality
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const fileInfo = document.getElementById('fileInfo');
const fileName = document.getElementById('fileName');
const fileSize = document.getElementById('fileSize');
const analyzeBtn = document.getElementById('analyzeBtn');
const resultsSection = document.getElementById('resultsSection');

let selectedFile = null;

// Upload area click handler
uploadArea.addEventListener('click', () => {
    fileInput.click();
});

// Drag and drop handlers
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFileSelect(files[0]);
    }
});

// File input change handler
fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFileSelect(e.target.files[0]);
    }
});

// Handle file selection
function handleFileSelect(file) {
    const allowedTypes = ['.pdf', '.doc', '.docx'];
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
    
    if (!allowedTypes.includes(fileExtension)) {
        alert('Please select a PDF, DOC, or DOCX file.');
        return;
    }
    
    if (file.size > maxSize) {
        alert('File size must be less than 5MB.');
        return;
    }
    
    selectedFile = file;
    fileName.textContent = file.name;
    fileSize.textContent = formatFileSize(file.size);
    fileInfo.style.display = 'block';
    analyzeBtn.classList.add('active');
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Analyze button handler
analyzeBtn.addEventListener('click', () => {
    if (!selectedFile) return;
    
    // Show loading state
    const btnText = analyzeBtn.querySelector('.btn-text');
    const originalText = btnText.textContent;
    btnText.innerHTML = '<span class="loading"></span>Analyzing...';
    analyzeBtn.disabled = true;
    
    // Simulate AI analysis (replace with actual API call later)
    setTimeout(() => {
        const score = Math.floor(Math.random() * 30) + 70; // Random 70-100
        const feedback = generateMockFeedback();
        
        displayResults(score, feedback);
        
        // Reset button
        btnText.textContent = originalText;
        analyzeBtn.disabled = false;
        
        // Scroll to results
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }, 3000);
});

// Generate mock feedback
function generateMockFeedback() {
    return [
        {
            title: "Content Quality",
            score: Math.floor(Math.random() * 20) + 80,
            feedback: "Strong professional experience highlighted effectively."
        },
        {
            title: "Formatting",
            score: Math.floor(Math.random() * 25) + 75,
            feedback: "Clean layout with good use of white space."
        },
        {
            title: "Keywords",
            score: Math.floor(Math.random() * 30) + 70,
            feedback: "Consider adding more industry-specific keywords."
        },
        {
            title: "Length",
            score: Math.floor(Math.random() * 20) + 80,
            feedback: "Appropriate length for your experience level."
        },
        {
            title: "Skills Section",
            score: Math.floor(Math.random() * 25) + 75,
            feedback: "Well-organized skills relevant to your field."
        },
        {
            title: "Experience Details",
            score: Math.floor(Math.random() * 30) + 70,
            feedback: "Include more quantifiable achievements."
        }
    ];
}

// Display results
function displayResults(score, feedback) {
    const scoreCircle = document.getElementById('scoreCircle');
    const scoreText = document.getElementById('scoreText');
    const scoreDegrees = (score / 100) * 360;
    
    scoreCircle.style.setProperty('--score-deg', scoreDegrees + 'deg');
    scoreText.textContent = score;
    
    const feedbackGrid = document.getElementById('feedbackGrid');
    feedbackGrid.innerHTML = '';
    
    feedback.forEach(item => {
        const card = document.createElement('div');
        card.className = 'feedback-card';
        card.innerHTML = `
            <h4>${item.title}</h4>
            <div class="feedback-score">${item.score}/100</div>
            <p>${item.feedback}</p>
        `;
        feedbackGrid.appendChild(card);
    });
    
    resultsSection.style.display = 'block';
}

// Smooth scrolling for all CTA buttons
document.querySelectorAll('.cta-button').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('upload').scrollIntoView({ behavior: 'smooth' });
    });
});

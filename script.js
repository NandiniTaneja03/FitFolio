// grade resume script -------------------
const fileInput = document.getElementById('fileInput');
const uploadArea = document.getElementById('uploadArea');
const fileInfo = document.getElementById('fileInfo');
const fileName = document.getElementById('fileName');
const fileSize = document.getElementById('fileSize');
const analyzeBtn = document.getElementById('analyzeBtn');
const resultsSection = document.getElementById('resultsSection');
const scoreText = document.getElementById('scoreText');
const feedbackGrid = document.getElementById('feedbackGrid');

let fileUploaded = false;

fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];
    if(file){
        fileUploaded = true;
        fileInfo.style.display = 'block';
        fileName.textContent = file.name;
        fileSize.textContent = (file.size/1024).toFixed(2);
    }
});

uploadArea.addEventListener('click', () => fileInput.click());

uploadArea.addEventListener('dragover', e => { e.preventDefault(); uploadArea.classList.add('dragover'); });
uploadArea.addEventListener('dragleave', () => { uploadArea.classList.remove('dragover'); });
uploadArea.addEventListener('drop', e => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    const file = e.dataTransfer.files[0];
    if(file){
        fileInput.files = e.dataTransfer.files;
        fileUploaded = true;
        fileInfo.style.display = 'block';
        fileName.textContent = file.name;
        fileSize.textContent = (file.size/1024).toFixed(2);
    }
});

analyzeBtn.addEventListener('click', () => {
    if(!fileUploaded){ alert("Please upload a resume first!"); return; }

    // random score
    const score = Math.floor(Math.random() * 41) + 60;
    scoreText.textContent = score;

    // random feedback
    const feedbackList = [
        "Good headings and formatting.",
        "Add more relevant skills.",
        "Highlight measurable achievements.",
        "Use industry keywords.",
        "Keep it concise and focused.",
        "Make contact info visible."
    ];
    const shuffled = feedbackList.sort(() => 0.5 - Math.random()).slice(0,3);

    feedbackGrid.innerHTML = '';
    shuffled.forEach(text => {
        const card = document.createElement('div');
        card.className = 'feedback-card';
        card.textContent = text;
        feedbackGrid.appendChild(card);
    });

    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({behavior:'smooth'});
});


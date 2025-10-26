// Application state
let currentScreen = 'homepage';
let currentQuestion = 1;
let answers = {};
let userContent = '';
let uploadedImage = null;
let generatedStoryboard = null;

// Application data with storyboard templates
const appData = {
  questions: [
    {
      id: 1,
      question: "What type of content do you want to storyboard?",
      options: [
        { value: "script", label: "Script/Screenplay", desc: "I have written dialogue and scenes" },
        { value: "idea", label: "Story Concept", desc: "I have a basic idea to develop" },
        { value: "image", label: "Reference Image", desc: "I want to build from an existing image" }
      ]
    },
    {
      id: 2,
      question: "How many storyboard frames do you need?",
      options: [
        { value: "3", label: "3 Frames", desc: "Key moments only" },
        { value: "6", label: "6 Frames", desc: "Standard storyboard" },
        { value: "9", label: "9 Frames", desc: "Detailed breakdown" }
      ]
    },
    {
      id: 3,
      question: "What genre best describes your story?",
      options: [
        { value: "adventure", label: "Adventure", desc: "Hero's journey, quests, exploration" },
        { value: "romance", label: "Romance", desc: "Love stories, relationships" },
        { value: "action", label: "Action/Thriller", desc: "Fast-paced, high-energy scenes" },
        { value: "horror", label: "Horror", desc: "Scary, suspenseful, dark themes" }
      ]
    }
  ],
  
  storyTemplates: {
    adventure: {
      title: "Epic Adventure",
      frames: [
        {
          number: 1,
          type: "establishing",
          scene: "Peaceful village nestled in rolling green hills as morning mist rises from the valleys below",
          camera: "Wide Establishing Shot",
          lighting: "Soft golden sunrise lighting",
          mood: "Tranquil beginning",
          imageKeyword: "village mountains sunrise",
          baseUrl: "https://picsum.photos/400/300?random=1001"
        },
        {
          number: 2,
          type: "character",
          scene: "Young hero carefully examines ancient glowing artifact with wonder and curiosity in their eyes",
          camera: "Medium Close-up",
          lighting: "Mystical blue glow from artifact",
          mood: "Wonder and discovery",
          imageKeyword: "person hands mysterious object",
          baseUrl: "https://picsum.photos/400/300?random=2001"
        },
        {
          number: 3,
          type: "action",
          scene: "Hero ventures into dark twisted forest where gnarled trees create ominous shadows",
          camera: "Tracking Shot",
          lighting: "Filtered sunlight through dense canopy",
          mood: "Tension and uncertainty",
          imageKeyword: "dark forest trees shadows",
          baseUrl: "https://picsum.photos/400/300?random=3001"
        },
        {
          number: 4,
          type: "emotional",
          scene: "Close-up of hero's determined face as they prepare for the ultimate challenge ahead",
          camera: "Dramatic Close-up",
          lighting: "Harsh side lighting creating strong shadows",
          mood: "Determination and resolve",
          imageKeyword: "determined face profile dramatic",
          baseUrl: "https://picsum.photos/400/300?random=4001"
        },
        {
          number: 5,
          type: "conflict",
          scene: "Epic battle atop mountain peak with hero wielding sword against massive dragon",
          camera: "Wide Dynamic Shot",
          lighting: "Intense fire glow and lightning",
          mood: "Epic confrontation",
          imageKeyword: "mountain peak battle dramatic storm",
          baseUrl: "https://picsum.photos/400/300?random=5001"
        },
        {
          number: 6,
          type: "resolution",
          scene: "Victorious hero stands silhouetted against golden sunset overlooking the saved kingdom",
          camera: "Hero Silhouette Shot",
          lighting: "Triumphant golden sunset",
          mood: "Victory and peace",
          imageKeyword: "silhouette sunset victory landscape",
          baseUrl: "https://picsum.photos/400/300?random=6001"
        }
      ]
    },
    romance: {
      title: "Love Story",
      frames: [
        {
          number: 1,
          type: "establishing",
          scene: "Bustling coffee shop during morning rush hour with warm lighting and busy atmosphere",
          camera: "Wide Interior Shot",
          lighting: "Warm cafe lighting with natural window light",
          mood: "Busy urban morning",
          imageKeyword: "busy cafe interior morning people",
          baseUrl: "https://picsum.photos/400/300?random=1002"
        },
        {
          number: 2,
          type: "character",
          scene: "Two strangers lock eyes across crowded room in moment of instant connection",
          camera: "Dual Close-up",
          lighting: "Soft natural light emphasizing expressions",
          mood: "Instant attraction",
          imageKeyword: "two people eye contact romantic",
          baseUrl: "https://picsum.photos/400/300?random=2002"
        },
        {
          number: 3,
          type: "emotional",
          scene: "First date conversation on park bench surrounded by autumn leaves and soft sunlight",
          camera: "Medium Two-shot",
          lighting: "Golden hour park lighting",
          mood: "Growing connection",
          imageKeyword: "couple park bench autumn conversation",
          baseUrl: "https://picsum.photos/400/300?random=3002"
        },
        {
          number: 4,
          type: "emotional",
          scene: "Intimate candlelit dinner with hands touching across table in romantic restaurant",
          camera: "Close-up Table Shot",
          lighting: "Warm candlelight and soft restaurant ambiance",
          mood: "Deep romance",
          imageKeyword: "romantic dinner candles hands touching",
          baseUrl: "https://picsum.photos/400/300?random=4002"
        },
        {
          number: 5,
          type: "conflict",
          scene: "Emotional argument in heavy rain with both figures turned away from each other",
          camera: "Wide Separation Shot",
          lighting: "Harsh stormy lighting with rain",
          mood: "Heartbreak and conflict",
          imageKeyword: "rain storm conflict separation sad",
          baseUrl: "https://picsum.photos/400/300?random=5002"
        },
        {
          number: 6,
          type: "resolution",
          scene: "Wedding ceremony kiss silhouetted against beautiful sunset sky with celebrating guests",
          camera: "Silhouette Kiss Shot",
          lighting: "Dramatic sunset backlighting",
          mood: "Eternal love",
          imageKeyword: "wedding silhouette sunset celebration love",
          baseUrl: "https://picsum.photos/400/300?random=6002"
        }
      ]
    },
    action: {
      title: "Action Thriller",
      frames: [
        {
          number: 1,
          type: "establishing",
          scene: "Modern office building exterior on quiet morning before chaos erupts",
          camera: "Wide Establishing Shot",
          lighting: "Clear daylight, calm and normal",
          mood: "Calm before storm",
          imageKeyword: "modern building exterior calm morning",
          baseUrl: "https://picsum.photos/400/300?random=1003"
        },
        {
          number: 2,
          type: "action",
          scene: "Massive explosion tears through building with debris and smoke filling the air",
          camera: "Dynamic Explosion Shot",
          lighting: "Intense orange fire glow with harsh shadows",
          mood: "Shock and chaos",
          imageKeyword: "explosion fire smoke destruction chaos",
          baseUrl: "https://picsum.photos/400/300?random=2003"
        },
        {
          number: 3,
          type: "action",
          scene: "Hero sprinting through falling debris and smoke-filled corridors at full speed",
          camera: "Fast Tracking Shot",
          lighting: "Emergency lighting through smoke and dust",
          mood: "Urgent escape",
          imageKeyword: "person running motion blur emergency escape",
          baseUrl: "https://picsum.photos/400/300?random=3003"
        },
        {
          number: 4,
          type: "action",
          scene: "High-speed car chase through busy city streets with vehicles weaving through traffic",
          camera: "Dynamic Chase Shot",
          lighting: "Fast-moving urban lighting with motion streaks",
          mood: "High-octane pursuit",
          imageKeyword: "car chase speed motion city streets",
          baseUrl: "https://picsum.photos/400/300?random=4003"
        },
        {
          number: 5,
          type: "conflict",
          scene: "Final rooftop confrontation between hero and villain high above the city",
          camera: "Wide Rooftop Shot",
          lighting: "Dramatic sunset lighting with city backdrop",
          mood: "Ultimate showdown",
          imageKeyword: "rooftop confrontation city skyline dramatic",
          baseUrl: "https://picsum.photos/400/300?random=5003"
        },
        {
          number: 6,
          type: "resolution",
          scene: "Hero walks away from defeated villain as police arrive and city is safe",
          camera: "Walking Away Shot",
          lighting: "Victory sunset with police car lights",
          mood: "Justice served",
          imageKeyword: "hero walking away victory sunset justice",
          baseUrl: "https://picsum.photos/400/300?random=6003"
        }
      ]
    },
    horror: {
      title: "Horror Story", 
      frames: [
        {
          number: 1,
          type: "establishing",
          scene: "Abandoned mansion on hilltop under dark storm clouds with overgrown grounds",
          camera: "Wide Ominous Shot",
          lighting: "Dark stormy lighting with occasional lightning",
          mood: "Foreboding dread",
          imageKeyword: "abandoned mansion dark storm gothic",
          baseUrl: "https://picsum.photos/400/300?random=1004"
        },
        {
          number: 2,
          type: "character",
          scene: "Person with flashlight explores creaky interior filled with dust and shadows",
          camera: "Medium Shot",
          lighting: "Flashlight beam cutting through darkness",
          mood: "Growing unease",
          imageKeyword: "person flashlight dark interior shadows",
          baseUrl: "https://picsum.photos/400/300?random=2004"
        },
        {
          number: 3,
          type: "emotional",
          scene: "Close-up of terrified face as supernatural presence makes itself known",
          camera: "Extreme Close-up",
          lighting: "Harsh supernatural glow from unknown source",
          mood: "Pure terror",
          imageKeyword: "terrified face fear supernatural horror",
          baseUrl: "https://picsum.photos/400/300?random=3004"
        },
        {
          number: 4,
          type: "action",
          scene: "Frantic escape through twisting hallways as dark forces give chase",
          camera: "Handheld Chase Shot",
          lighting: "Flickering emergency lighting and darkness",
          mood: "Desperate flight",
          imageKeyword: "running escape hallway panic chase",
          baseUrl: "https://picsum.photos/400/300?random=4004"
        },
        {
          number: 5,
          type: "conflict",
          scene: "Final confrontation with supernatural entity in mansion's grand staircase",
          camera: "Wide Dramatic Shot",
          lighting: "Otherworldly lighting with stark shadows",
          mood: "Supernatural showdown",
          imageKeyword: "supernatural confrontation staircase dramatic",
          baseUrl: "https://picsum.photos/400/300?random=5004"
        },
        {
          number: 6,
          type: "resolution", 
          scene: "Survivor emerges from mansion at dawn as evil is finally banished",
          camera: "Relief Shot",
          lighting: "Dawn breaking with warm, safe sunlight",
          mood: "Survival and relief",
          imageKeyword: "dawn sunlight escape relief survivor",
          baseUrl: "https://picsum.photos/400/300?random=6004"
        }
      ]
    }
  }
};

// Global navigation functions
function startStoryboard() {
  console.log('Starting storyboard creation');
  showScreen('questions');
  setTimeout(() => renderQuestion(), 100);
}

function goHome() {
  resetApp();
}

function startOver() {
  resetApp();
}

function goBack() {
  if (currentQuestion === 1) {
    resetApp();
  } else {
    currentQuestion--;
    renderQuestion();
  }
}

function goNext() {
  if (currentQuestion === appData.questions.length) {
    showScreen('input');
    setTimeout(() => setupInputScreen(), 100);
  } else {
    currentQuestion++;
    renderQuestion();
  }
}

function goToQuestions() {
  showScreen('questions');
  setTimeout(() => renderQuestion(), 100);
}

// Content handling functions
function updateContent(textarea) {
  userContent = textarea.value;
  const charCount = document.getElementById('charCount');
  if (charCount) {
    charCount.textContent = userContent.length;
  }
  updateGenerateButton();
}

function handleFileUpload(input) {
  if (input.files && input.files[0]) {
    const file = input.files[0];
    if (!file.type.startsWith('image/')) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      uploadedImage = {
        file: file,
        name: file.name,
        data: e.target.result
      };
      
      showImagePreview(e.target.result, file.name);
      updateGenerateButton();
    };
    
    reader.readAsDataURL(file);
  }
}

// Utility functions
function showScreen(screenName) {
  console.log('Showing screen:', screenName);
  
  // Hide all screens
  const screens = document.querySelectorAll('.screen');
  screens.forEach(screen => {
    screen.classList.remove('active');
  });
  
  // Show target screen
  const targetScreen = document.getElementById(screenName);
  if (targetScreen) {
    targetScreen.classList.add('active');
    currentScreen = screenName;
    console.log('Successfully switched to screen:', screenName);
  } else {
    console.error('Screen not found:', screenName);
  }
}

function updateProgress() {
  const progress = (currentQuestion / appData.questions.length) * 100;
  const progressFill = document.getElementById('progressFill');
  if (progressFill) {
    progressFill.style.width = progress + '%';
  }
}

function renderQuestion() {
  console.log('Rendering question:', currentQuestion);
  
  const question = appData.questions.find(q => q.id === currentQuestion);
  if (!question) {
    console.error('Question not found:', currentQuestion);
    return;
  }
  
  const questionTitle = document.getElementById('questionTitle');
  const optionsGrid = document.getElementById('optionsGrid');
  
  if (questionTitle) {
    questionTitle.textContent = question.question;
  }
  
  if (optionsGrid) {
    optionsGrid.innerHTML = '';
    
    question.options.forEach(option => {
      const optionCard = document.createElement('div');
      optionCard.className = 'option-card';
      optionCard.innerHTML = `
        <div class="option-card__title">${option.label}</div>
        <div class="option-card__description">${option.desc}</div>
      `;
      
      optionCard.addEventListener('click', () => selectOption(option.value, optionCard));
      optionsGrid.appendChild(optionCard);
    });
  }
  
  updateProgress();
  updateNavigationButtons();
}

function selectOption(value, cardElement) {
  console.log('Selected option:', value);
  
  document.querySelectorAll('.option-card').forEach(card => {
    card.classList.remove('option-card--selected');
  });
  
  cardElement.classList.add('option-card--selected');
  answers[currentQuestion] = value;
  
  const nextBtn = document.getElementById('nextBtn');
  if (nextBtn) {
    nextBtn.disabled = false;
  }
}

function updateNavigationButtons() {
  const backBtn = document.getElementById('backBtn');
  const nextBtn = document.getElementById('nextBtn');
  
  if (backBtn) {
    backBtn.textContent = currentQuestion === 1 ? 'Home' : 'Back';
  }
  
  if (nextBtn) {
    nextBtn.textContent = currentQuestion === appData.questions.length ? 'Continue' : 'Next';
    nextBtn.disabled = !answers[currentQuestion];
  }
}

function setupInputScreen() {
  console.log('Setting up input screen');
  
  const contentType = answers[1];
  const inputTitle = document.getElementById('inputTitle');
  const textInput = document.getElementById('textInput');
  const imageInput = document.getElementById('imageInput');
  const contentTextarea = document.getElementById('contentTextarea');
  
  if (contentType === 'image') {
    if (inputTitle) inputTitle.textContent = 'Upload Reference Image';
    if (textInput) textInput.classList.add('hidden');
    if (imageInput) imageInput.classList.remove('hidden');
  } else {
    if (inputTitle) {
      inputTitle.textContent = contentType === 'script' ? 'Enter Your Script' : 'Describe Your Story Idea';
    }
    if (textInput) textInput.classList.remove('hidden');
    if (imageInput) imageInput.classList.add('hidden');
    
    if (contentTextarea) {
      contentTextarea.placeholder = contentType === 'script' 
        ? 'Paste your script here...' 
        : 'Describe your story idea in detail. Include key scenes, characters, and the overall narrative flow you want to visualize...';
    }
  }
  
  updateGenerateButton();
}

function updateGenerateButton() {
  const generateBtn = document.getElementById('generateBtn');
  const contentType = answers[1];
  
  if (!generateBtn) return;
  
  if (contentType === 'image') {
    generateBtn.disabled = !uploadedImage;
  } else {
    generateBtn.disabled = userContent.trim().length < 10;
  }
}

function showImagePreview(src, name) {
  const imagePreview = document.getElementById('imagePreview');
  if (imagePreview) {
    imagePreview.innerHTML = `
      <img src="${src}" alt="Preview" />
      <div class="image-name">✓ ${name}</div>
    `;
  }
}

function generateUniqueImageUrl(baseUrl, frameNumber, timestamp) {
  // Add multiple parameters to ensure uniqueness
  const uniqueId = Math.floor(Math.random() * 10000) + frameNumber * 1000;
  return `${baseUrl}&t=${timestamp}&frame=${frameNumber}&unique=${uniqueId}`;
}

function createFallbackImageUrl(frameNumber, type) {
  // Alternative image sources
  const alternatives = [
    `https://source.unsplash.com/400x300/?${type}&sig=${frameNumber}${Date.now()}`,
    `https://picsum.photos/seed/${frameNumber}${Date.now()}/400/300`,
    `https://via.placeholder.com/400x300/${getColorForFrame(frameNumber)}/ffffff?text=Frame+${frameNumber}`
  ];
  
  return alternatives[frameNumber % alternatives.length];
}

function getColorForFrame(frameNumber) {
  const colors = ['1FB8CD', 'FFC185', 'B4413C', 'ECEBD5', '5D878F', 'DB4545'];
  return colors[(frameNumber - 1) % colors.length];
}

function generateStoryboard() {
  console.log('Starting storyboard generation');
  
  showScreen('loading');
  
  const loadingSteps = [
    "Analyzing your story content...",
    "Selecting appropriate genre template...", 
    "Creating unique frame compositions...",
    "Loading distinct images for each frame...",
    "Finalizing your professional storyboard..."
  ];
  
  const loadingStepsContainer = document.getElementById('loadingSteps');
  if (loadingStepsContainer) {
    loadingStepsContainer.innerHTML = '';
    
    loadingSteps.forEach((step, index) => {
      const stepElement = document.createElement('div');
      stepElement.className = 'loading-step';
      stepElement.innerHTML = `
        <div class="loading-step__icon"></div>
        <span>${step}</span>
      `;
      loadingStepsContainer.appendChild(stepElement);
    });
  }
  
  let currentStep = 0;
  const stepInterval = setInterval(() => {
    const steps = document.querySelectorAll('.loading-step');
    
    if (currentStep > 0) {
      steps[currentStep - 1]?.classList.remove('loading-step--active');
      steps[currentStep - 1]?.classList.add('loading-step--complete');
    }
    
    if (currentStep < steps.length) {
      steps[currentStep]?.classList.add('loading-step--active');
      currentStep++;
    } else {
      clearInterval(stepInterval);
      
      setTimeout(() => {
        createUniqueStoryboard();
        showScreen('results');
      }, 1000);
    }
  }, 800);
}

function createUniqueStoryboard() {
  console.log('Creating unique storyboard with different images');
  
  const frameCount = parseInt(answers[2]) || 6;
  const genre = answers[3] || 'adventure';
  
  // Get the template for the selected genre
  const template = appData.storyTemplates[genre] || appData.storyTemplates.adventure;
  const timestamp = Date.now();
  
  const frames = [];
  for (let i = 0; i < frameCount; i++) {
    const templateFrame = template.frames[i] || template.frames[template.frames.length - 1];
    
    // Create completely unique image URL for each frame
    const uniqueImageUrl = generateUniqueImageUrl(templateFrame.baseUrl, i + 1, timestamp + i * 1000);
    const fallbackUrl = createFallbackImageUrl(i + 1, templateFrame.type);
    
    frames.push({
      number: i + 1,
      scene: templateFrame.scene,
      camera: templateFrame.camera,
      lighting: templateFrame.lighting,
      mood: templateFrame.mood,
      type: templateFrame.type,
      imageUrl: uniqueImageUrl,
      fallbackUrl: fallbackUrl,
      imageKeyword: templateFrame.imageKeyword
    });
  }
  
  generatedStoryboard = {
    title: `${template.title} - ${new Date().toLocaleDateString()}`,
    genre: genre,
    frames: frames,
    createdAt: new Date().toISOString()
  };
  
  renderStoryboard();
}

function renderStoryboard() {
  console.log('Rendering storyboard with unique images');
  
  if (!generatedStoryboard) return;
  
  const storyboardTitle = document.getElementById('storyboardTitle');
  const storyboardMeta = document.getElementById('storyboardMeta');
  const framesGrid = document.getElementById('framesGrid');
  
  if (storyboardTitle) {
    storyboardTitle.textContent = generatedStoryboard.title;
  }
  
  if (storyboardMeta) {
    storyboardMeta.textContent = `${generatedStoryboard.genre.toUpperCase()} • Created ${new Date(generatedStoryboard.createdAt).toLocaleDateString()} • ${generatedStoryboard.frames.length} frames`;
  }
  
  if (framesGrid) {
    framesGrid.innerHTML = '';
    
    generatedStoryboard.frames.forEach(frame => {
      const frameCard = document.createElement('div');
      frameCard.className = 'frame-card';
      frameCard.setAttribute('data-type', frame.type);
      
      // Create unique image element with fallback handling
      const imageId = `frame-image-${frame.number}`;
      
      frameCard.innerHTML = `
        <div class="frame-image-container">
          <img 
            id="${imageId}"
            class="frame-image" 
            src="${frame.imageUrl}" 
            alt="Frame ${frame.number}: ${frame.scene}"
            onload="handleImageLoad(${frame.number})"
            onerror="handleImageError(${frame.number}, '${frame.fallbackUrl}')"
          />
          <div class="frame-image-overlay">
            <span class="frame-type-badge">${frame.camera}</span>
          </div>
        </div>
        <div class="frame-content">
          <div class="frame-number">Frame ${frame.number}</div>
          <div class="frame-details">
            <div class="frame-detail">
              <span class="frame-detail__label">Scene:</span>
              <span class="frame-detail__value">${frame.scene}</span>
            </div>
            <div class="frame-detail">
              <span class="frame-detail__label">Camera:</span>
              <span class="frame-detail__value">${frame.camera}</span>
            </div>
            <div class="frame-detail">
              <span class="frame-detail__label">Lighting:</span>
              <span class="frame-detail__value">${frame.lighting}</span>
            </div>
            <div class="frame-detail">
              <span class="frame-detail__label">Mood:</span>
              <span class="frame-detail__value">${frame.mood}</span>
            </div>
          </div>
          <div class="frame-actions">
            <button class="btn btn--sm btn--outline" onclick="downloadFrame(${frame.number})">
              📄 Download Frame
            </button>
          </div>
        </div>
      `;
      
      framesGrid.appendChild(frameCard);
    });
  }
}

// Global image handling functions
function handleImageLoad(frameNumber) {
  console.log(`Image loaded successfully for frame ${frameNumber}`);
}

function handleImageError(frameNumber, fallbackUrl) {
  console.log(`Primary image failed for frame ${frameNumber}, trying fallback`);
  
  const imageElement = document.getElementById(`frame-image-${frameNumber}`);
  if (imageElement && fallbackUrl) {
    imageElement.src = fallbackUrl;
    imageElement.onerror = () => {
      console.log(`Fallback also failed for frame ${frameNumber}, using colored placeholder`);
      // Create a colored placeholder
      const color = getColorForFrame(frameNumber);
      imageElement.style.background = `linear-gradient(135deg, #${color}, #${color}aa)`;
      imageElement.style.display = 'flex';
      imageElement.style.alignItems = 'center';
      imageElement.style.justifyContent = 'center';
      imageElement.style.color = 'white';
      imageElement.style.fontSize = '16px';
      imageElement.style.fontWeight = 'bold';
      imageElement.innerHTML = `Frame ${frameNumber}<br/>${generatedStoryboard.frames[frameNumber - 1]?.type || 'Scene'}`;
      imageElement.removeAttribute('src');
    };
  }
}

function downloadFrame(frameNumber) {
  console.log('Downloading frame:', frameNumber);
  
  const frame = generatedStoryboard.frames.find(f => f.number === frameNumber);
  if (frame) {
    const element = document.createElement('a');
    const file = new Blob([
      `STORYBOARD FRAME ${frameNumber}\n\n` +
      `Scene: ${frame.scene}\n\n` +
      `Camera Angle: ${frame.camera}\n\n` +
      `Lighting: ${frame.lighting}\n\n` +
      `Mood: ${frame.mood}\n\n` +
      `Type: ${frame.type}\n\n` +
      `Keywords: ${frame.imageKeyword}\n\n` +
      `Generated: ${new Date().toLocaleString()}`
    ], {type: 'text/plain'});
    
    element.href = URL.createObjectURL(file);
    element.download = `storyboard_frame_${frameNumber}_${generatedStoryboard.genre}.txt`;
    element.click();
  }
}

function downloadPDF() {
  console.log('Downloading PDF');
  
  if (!generatedStoryboard) return;
  
  const element = document.createElement('a');
  const content = `${generatedStoryboard.title}\n\n` +
    `Genre: ${generatedStoryboard.genre.toUpperCase()}\n` +
    `Created: ${new Date(generatedStoryboard.createdAt).toLocaleString()}\n\n` +
    generatedStoryboard.frames.map(frame => 
      `FRAME ${frame.number}\n` +
      `Scene: ${frame.scene}\n` +
      `Camera: ${frame.camera}\n` +
      `Lighting: ${frame.lighting}\n` +
      `Mood: ${frame.mood}\n` +
      `Type: ${frame.type}\n\n`
    ).join('');
  
  const file = new Blob([content], {type: 'text/plain'});
  element.href = URL.createObjectURL(file);
  element.download = `${generatedStoryboard.title.replace(/[^a-z0-9]/gi, '_')}.txt`;
  element.click();
}

function downloadAll() {
  console.log('Downloading all frames');
  
  if (!generatedStoryboard) return;
  
  generatedStoryboard.frames.forEach((frame, index) => {
    setTimeout(() => downloadFrame(frame.number), index * 200);
  });
}

function resetApp() {
  console.log('Resetting app');
  
  currentQuestion = 1;
  answers = {};
  userContent = '';
  uploadedImage = null;
  generatedStoryboard = null;
  
  const contentTextarea = document.getElementById('contentTextarea');
  if (contentTextarea) {
    contentTextarea.value = '';
  }
  
  const imagePreview = document.getElementById('imagePreview');
  if (imagePreview) {
    imagePreview.innerHTML = '';
  }
  
  const charCount = document.getElementById('charCount');
  if (charCount) {
    charCount.textContent = '0';
  }
  
  showScreen('homepage');
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, app initialized');
  showScreen('homepage');
});
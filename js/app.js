class PillarApp {
  constructor() {
    this.scores = this.loadScores();
    this.currentPillar = null;
    this.currentLevel = 1;
  }

  loadScores() {
    const saved = localStorage.getItem('pillarScores');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      mechanics: 0,
      fretboard: 0,
      theory: 0,
      rhythm: 0,
      ear: 0
    };
  }

  saveScores() {
    localStorage.setItem('pillarScores', JSON.stringify(this.scores));
  }

  resetScores() {
    this.scores = {
      mechanics: 0,
      fretboard: 0,
      theory: 0,
      rhythm: 0,
      ear: 0
    };
    this.saveScores();
  }

  setScore(pillar, level) {
    this.scores[pillar] = level;
    this.saveScores();
  }

  getLowestPillar() {
    const priority = ['rhythm', 'fretboard', 'ear', 'mechanics', 'theory'];
    let lowest = null;
    let lowestScore = Infinity;
    
    for (const pillar of priority) {
      if (this.scores[pillar] < lowestScore) {
        lowestScore = this.scores[pillar];
        lowest = pillar;
      }
    }
    
    return lowest;
  }

  getProfileName() {
    const values = Object.values(this.scores);
    const max = Math.max(...values);
    const min = Math.min(...values);
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    
    if (max - min <= 1) {
      if (avg <= 2) return 'The Fresh Starter';
      if (avg <= 3.5) return 'The Developing Player';
      return 'The Well-Rounded Musician';
    }
    
    const maxPillar = Object.keys(this.scores).find(k => this.scores[k] === max);
    const minPillar = Object.keys(this.scores).find(k => this.scores[k] === min);
    
    const profiles = {
      'mechanics-theory': 'The Instinctive Shredder',
      'theory-mechanics': 'The Armchair Composer',
      'ear-fretboard': 'The Natural Listener',
      'fretboard-ear': 'The Visual Mapper',
      'rhythm-ear': 'The Groove Machine',
      'mechanics-ear': 'The Speed Demon',
      'theory-rhythm': 'The Academic',
      'fretboard-theory': 'The Navigator',
      'ear-mechanics': 'The Intuitive Player',
      'rhythm-mechanics': 'The Pocket Player'
    };
    
    return profiles[`${maxPillar}-${minPillar}`] || 'The Unique Player';
  }

  hasCompletedAssessment() {
    return Object.values(this.scores).some(s => s > 0);
  }
}

function drawRadarChart(canvasId, scores) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) / 2 - 40;
  
  const pillars = ['mechanics', 'fretboard', 'theory', 'rhythm', 'ear'];
  const labels = ['Mechanics', 'Fretboard', 'Theory', 'Rhythm', 'Ear'];
  const colors = {
    mechanics: '#E8593F',
    fretboard: '#F7A928',
    theory: '#4CAF50',
    rhythm: '#2196F3',
    ear: '#9C27B0'
  };
  
  ctx.clearRect(0, 0, width, height);
  
  for (let ring = 1; ring <= 5; ring++) {
    const ringRadius = (radius / 5) * ring;
    ctx.beginPath();
    ctx.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  
  const angleStep = (Math.PI * 2) / pillars.length;
  const startAngle = -Math.PI / 2;
  
  pillars.forEach((pillar, i) => {
    const angle = startAngle + (i * angleStep);
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;
    
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(x, y);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();
    
    const labelRadius = radius + 25;
    const labelX = centerX + Math.cos(angle) * labelRadius;
    const labelY = centerY + Math.sin(angle) * labelRadius;
    
    ctx.font = '12px Inter, sans-serif';
    ctx.fillStyle = colors[pillar];
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(labels[i], labelX, labelY);
  });
  
  ctx.beginPath();
  pillars.forEach((pillar, i) => {
    const angle = startAngle + (i * angleStep);
    const value = scores[pillar] / 5;
    const x = centerX + Math.cos(angle) * radius * value;
    const y = centerY + Math.sin(angle) * radius * value;
    
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });
  ctx.closePath();
  
  ctx.fillStyle = 'rgba(247, 169, 40, 0.3)';
  ctx.fill();
  ctx.strokeStyle = '#F7A928';
  ctx.lineWidth = 2;
  ctx.stroke();
  
  pillars.forEach((pillar, i) => {
    const angle = startAngle + (i * angleStep);
    const value = scores[pillar] / 5;
    const x = centerX + Math.cos(angle) * radius * value;
    const y = centerY + Math.sin(angle) * radius * value;
    
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fillStyle = colors[pillar];
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
  });
}

function updatePedalLevels(scores) {
  const pillars = ['mechanics', 'fretboard', 'theory', 'rhythm', 'ear'];
  pillars.forEach(pillar => {
    const levelEl = document.querySelector(`.pedal--${pillar} .pedal__level`);
    if (levelEl) {
      levelEl.textContent = `Level ${scores[pillar]}/5`;
    }
  });
}

class PracticeTracker {
  constructor() {
    this.progress = this.loadProgress();
  }

  loadProgress() {
    const saved = localStorage.getItem('practiceProgress');
    return saved ? JSON.parse(saved) : {};
  }

  saveProgress() {
    localStorage.setItem('practiceProgress', JSON.stringify(this.progress));
  }

  isExerciseComplete(exerciseId) {
    return this.progress[exerciseId] === true;
  }

  toggleExercise(exerciseId) {
    this.progress[exerciseId] = !this.progress[exerciseId];
    this.saveProgress();
    return this.progress[exerciseId];
  }

  markComplete(exerciseId) {
    this.progress[exerciseId] = true;
    this.saveProgress();
  }

  markIncomplete(exerciseId) {
    this.progress[exerciseId] = false;
    this.saveProgress();
  }

  getLevelProgress(pillar, level, practiceLibrary) {
    const exercises = practiceLibrary?.[pillar]?.[level]?.exercises || [];
    if (exercises.length === 0) return 0;
    const completed = exercises.filter(ex => this.isExerciseComplete(ex.id)).length;
    return Math.round((completed / exercises.length) * 100);
  }

  isLevelComplete(pillar, level, practiceLibrary) {
    return this.getLevelProgress(pillar, level, practiceLibrary) === 100;
  }

  resetProgress() {
    this.progress = {};
    this.saveProgress();
  }

  getTotalExercisesCompleted() {
    return Object.values(this.progress).filter(v => v === true).length;
  }
}

const app = new PillarApp();
const practiceTracker = new PracticeTracker();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PillarApp, PracticeTracker, drawRadarChart, updatePedalLevels };
}

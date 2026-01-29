class FretboardVisualizer {
  static STRING_LABELS = ['e', 'B', 'G', 'D', 'A', 'E'];
  static STRING_MAP = { 'e': 0, 'B': 1, 'G': 2, 'D': 3, 'A': 4, 'E': 5 };
  static FRET_MARKERS = [3, 5, 7, 9, 12, 15, 17, 19, 21];
  static DOUBLE_MARKERS = [12, 24];

  constructor(containerId, tabData, options = {}) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.tabData = tabData;
    this.options = {
      tempo: 60,
      baseFret: 0,
      fretCount: 8,
      loop: true,
      showPreview: true,
      ...options
    };

    this.state = {
      isPlaying: false,
      currentStep: 0,
      totalSteps: 0,
      tempo: this.options.tempo,
      steps: [],
      lastStepTime: 0,
      loop: this.options.loop,
      pulsePhase: 0,
      animationId: null
    };

    this.dpr = window.devicePixelRatio || 1;
    this.height = 180;
    this.stringSpacing = 26;
    this.padding = { top: 35, bottom: 20, left: 50, right: 30 };

    this._boundHandleKeydown = this.handleKeydown.bind(this);
    this._boundHandleResize = this.handleResize.bind(this);

    this.init();
  }

  init() {
    this.container.fretboard = this;
    this.parseTab();
    this.createDOM();
    this.resizeCanvas();
    this.render();

    window.addEventListener('resize', this._boundHandleResize);
    this.container.addEventListener('keydown', this._boundHandleKeydown);
  }

  destroy() {
    this.pause();
    window.removeEventListener('resize', this._boundHandleResize);
    this.container.removeEventListener('keydown', this._boundHandleKeydown);
    if (this.state.animationId) {
      cancelAnimationFrame(this.state.animationId);
    }
    this.container.innerHTML = '';
    this.container.fretboard = null;
  }

  handleResize() {
    this.resizeCanvas();
    this.render();
  }

  handleKeydown(e) {
    if (e.code === 'Space') {
      e.preventDefault();
      this.togglePlay();
    } else if (e.code === 'ArrowRight') {
      e.preventDefault();
      this.nextStep();
    } else if (e.code === 'ArrowLeft') {
      e.preventDefault();
      this.prevStep();
    } else if (e.code === 'KeyR') {
      e.preventDefault();
      this.reset();
    }
  }

  createDOM() {
    this.container.innerHTML = '';
    this.container.className = 'fretboard-container';
    this.container.tabIndex = 0;

    const statusRow = document.createElement('div');
    statusRow.className = 'fretboard-status';
    this.statusText = document.createElement('div');
    this.statusText.className = 'fretboard-status__text';
    this.updateStatusText();
    statusRow.appendChild(this.statusText);
    this.container.appendChild(statusRow);

    this.canvasContainer = document.createElement('div');
    this.canvasContainer.className = 'fretboard-canvas-wrapper';
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.canvasContainer.appendChild(this.canvas);
    this.container.appendChild(this.canvasContainer);

    const controls = document.createElement('div');
    controls.className = 'fretboard-controls';

    const transportGroup = document.createElement('div');
    transportGroup.className = 'fb-transport';

    this.resetBtn = document.createElement('button');
    this.resetBtn.className = 'fb-btn fb-btn--icon';
    this.resetBtn.innerHTML = '⏮';
    this.resetBtn.title = 'Reset (R)';
    this.resetBtn.onclick = () => this.reset();
    transportGroup.appendChild(this.resetBtn);

    this.prevBtn = document.createElement('button');
    this.prevBtn.className = 'fb-btn fb-btn--icon';
    this.prevBtn.innerHTML = '◀';
    this.prevBtn.title = 'Previous step (←)';
    this.prevBtn.onclick = () => this.prevStep();
    transportGroup.appendChild(this.prevBtn);

    this.playBtn = document.createElement('button');
    this.playBtn.className = 'fb-btn fb-btn--play';
    this.playBtn.innerHTML = '<span class="fb-btn__icon">▶</span><span class="fb-btn__label">Play</span>';
    this.playBtn.title = 'Play/Pause (Space)';
    this.playBtn.onclick = () => this.togglePlay();
    transportGroup.appendChild(this.playBtn);

    this.nextBtn = document.createElement('button');
    this.nextBtn.className = 'fb-btn fb-btn--icon';
    this.nextBtn.innerHTML = '▶';
    this.nextBtn.title = 'Next step (→)';
    this.nextBtn.onclick = () => this.nextStep();
    transportGroup.appendChild(this.nextBtn);

    this.loopBtn = document.createElement('button');
    this.loopBtn.className = 'fb-btn fb-btn--icon' + (this.state.loop ? ' active' : '');
    this.loopBtn.innerHTML = '🔁';
    this.loopBtn.title = 'Toggle loop';
    this.loopBtn.onclick = () => this.toggleLoop();
    transportGroup.appendChild(this.loopBtn);

    controls.appendChild(transportGroup);

    const tempoWrapper = document.createElement('div');
    tempoWrapper.className = 'fb-tempo';

    const tempoLabel = document.createElement('span');
    tempoLabel.className = 'fb-tempo__label';
    tempoLabel.innerText = 'BPM';
    tempoWrapper.appendChild(tempoLabel);

    this.tempoDisplay = document.createElement('span');
    this.tempoDisplay.className = 'fb-tempo__value';
    this.tempoDisplay.innerText = this.state.tempo;
    tempoWrapper.appendChild(this.tempoDisplay);

    this.tempoSlider = document.createElement('input');
    this.tempoSlider.type = 'range';
    this.tempoSlider.className = 'fb-tempo__slider';
    this.tempoSlider.min = '30';
    this.tempoSlider.max = '180';
    this.tempoSlider.value = this.state.tempo;
    this.tempoSlider.oninput = (e) => this.updateTempo(e.target.value);
    tempoWrapper.appendChild(this.tempoSlider);

    controls.appendChild(tempoWrapper);

    this.stepDisplay = document.createElement('div');
    this.stepDisplay.className = 'fb-step-counter';
    this.updateStepDisplay();
    controls.appendChild(this.stepDisplay);

    this.container.appendChild(controls);

    const toggleRow = document.createElement('div');
    toggleRow.className = 'fretboard-toggle-row';

    this.toggleTabBtn = document.createElement('button');
    this.toggleTabBtn.className = 'fb-link-btn';
    this.toggleTabBtn.innerText = 'Show Tab';
    this.toggleTabBtn.onclick = () => this.toggleTabSource();
    toggleRow.appendChild(this.toggleTabBtn);

    const hint = document.createElement('span');
    hint.className = 'fb-hint';
    hint.innerText = 'Space: play • ←→: step • R: reset';
    toggleRow.appendChild(hint);

    this.container.appendChild(toggleRow);

    this.tabSource = document.createElement('pre');
    this.tabSource.className = 'exercise-card__tab fb-tab-source hidden';
    this.tabSource.innerText = this.tabData;
    this.container.appendChild(this.tabSource);
  }

  updateTempo(bpm) {
    this.state.tempo = parseInt(bpm);
    this.tempoDisplay.innerText = this.state.tempo;
  }

  togglePlay() {
    if (this.state.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  play() {
    if (this.state.totalSteps === 0) return;

    this.state.isPlaying = true;
    this.playBtn.innerHTML = '<span class="fb-btn__icon">⏸</span><span class="fb-btn__label">Pause</span>';
    this.playBtn.classList.add('active');
    this.state.lastStepTime = performance.now();
    this.animate();
  }

  pause() {
    this.state.isPlaying = false;
    this.playBtn.innerHTML = '<span class="fb-btn__icon">▶</span><span class="fb-btn__label">Play</span>';
    this.playBtn.classList.remove('active');
    if (this.state.animationId) {
      cancelAnimationFrame(this.state.animationId);
      this.state.animationId = null;
    }
  }

  reset() {
    this.pause();
    this.state.currentStep = 0;
    this.state.pulsePhase = 0;
    this.updateStepDisplay();
    this.updateStatusText();
    this.render();
  }

  nextStep() {
    if (this.state.totalSteps === 0) return;
    this.state.currentStep++;
    if (this.state.currentStep >= this.state.totalSteps) {
      this.state.currentStep = this.state.loop ? 0 : this.state.totalSteps - 1;
    }
    this.state.pulsePhase = 0;
    this.updateStepDisplay();
    this.updateStatusText();
    this.render();
  }

  prevStep() {
    if (this.state.totalSteps === 0) return;
    this.state.currentStep--;
    if (this.state.currentStep < 0) {
      this.state.currentStep = this.state.loop ? this.state.totalSteps - 1 : 0;
    }
    this.state.pulsePhase = 0;
    this.updateStepDisplay();
    this.updateStatusText();
    this.render();
  }

  toggleLoop() {
    this.state.loop = !this.state.loop;
    this.loopBtn.classList.toggle('active', this.state.loop);
  }

  toggleTabSource() {
    this.tabSource.classList.toggle('hidden');
    this.toggleTabBtn.innerText = this.tabSource.classList.contains('hidden')
      ? 'Show Tab'
      : 'Hide Tab';
  }

  updateStepDisplay() {
    const current = this.state.totalSteps > 0 ? this.state.currentStep + 1 : 0;
    this.stepDisplay.innerText = `${current} / ${this.state.totalSteps}`;
  }

  updateStatusText() {
    const stepData = this.state.steps[this.state.currentStep];
    if (!stepData || stepData.notes.length === 0) {
      this.statusText.innerText = 'Ready';
      this.statusText.classList.remove('active');
    } else {
      const noteNames = stepData.notes.map(n =>
        `${FretboardVisualizer.STRING_LABELS[n.string]}${n.fret}`
      ).join(' ');
      this.statusText.innerText = `Play: ${noteNames}`;
      this.statusText.classList.add('active');
    }
  }

  parseTab() {
    if (!this.tabData) {
      this.state.steps = [];
      this.state.totalSteps = 0;
      return;
    }

    const lines = this.tabData.split('\n').filter(l => l.trim().length > 0);
    const parsedLines = [];

    for (const line of lines) {
      const cleanLine = line.trim();

      if (!cleanLine.includes('|') && !cleanLine.includes('-')) continue;

      const pipeIndex = cleanLine.indexOf('|');
      let label = '';
      let content = '';

      if (pipeIndex > 0) {
        label = cleanLine.substring(0, pipeIndex).trim();
        content = cleanLine.substring(pipeIndex + 1);
      } else if (cleanLine.startsWith('-')) {
        content = cleanLine;
      } else {
        continue;
      }

      let stringIndex = -1;
      const labelUpper = label.toUpperCase();

      // Guitar tab uses lowercase 'e' for high E and uppercase 'E' for low E
      if (label === 'e') {
        stringIndex = 0;
      } else if (label === 'E') {
        const hasHighE = parsedLines.some(p => p.string === 0);
        stringIndex = hasHighE ? 5 : (parsedLines.length === 0 ? 0 : 5);
      } else if (FretboardVisualizer.STRING_MAP[label] !== undefined) {
        stringIndex = FretboardVisualizer.STRING_MAP[label];
      } else if (FretboardVisualizer.STRING_MAP[labelUpper] !== undefined) {
        stringIndex = FretboardVisualizer.STRING_MAP[labelUpper];
      }

      if (stringIndex === -1 && parsedLines.length < 6 && content.includes('-')) {
        stringIndex = parsedLines.length;
      }

      if (stringIndex !== -1 && stringIndex < 6) {
        parsedLines.push({ string: stringIndex, content: content });
      }
    }

    let maxLength = 0;
    for (const pl of parsedLines) {
      if (pl.content.length > maxLength) maxLength = pl.content.length;
    }

    this.state.steps = [];
    let i = 0;

    while (i < maxLength) {
      const notesInColumn = [];
      let skipNext = false;

      for (const pl of parsedLines) {
        if (i >= pl.content.length) continue;

        const char = pl.content[i];
        if (/[0-9]/.test(char)) {
          let fretStr = char;
          const nextChar = (i + 1 < pl.content.length) ? pl.content[i + 1] : '';

          if (/[0-9]/.test(nextChar)) {
            fretStr += nextChar;
            skipNext = true;
          }

          notesInColumn.push({
            string: pl.string,
            fret: parseInt(fretStr)
          });
        }
      }

      if (notesInColumn.length > 0) {
        this.state.steps.push({ notes: notesInColumn, index: i });
      }

      i += skipNext ? 2 : 1;
      skipNext = false;
    }

    this.state.totalSteps = this.state.steps.length;

    let minFret = Infinity;
    let maxFret = 0;

    for (const step of this.state.steps) {
      for (const note of step.notes) {
        if (note.fret > 0 && note.fret < minFret) minFret = note.fret;
        if (note.fret > maxFret) maxFret = note.fret;
      }
    }

    const hasOpenStrings = this.state.steps.some(s => s.notes.some(n => n.fret === 0));

    if (minFret === Infinity) minFret = 0;

    this.options.baseFret = hasOpenStrings ? 0 : Math.max(0, minFret - 1);
    const neededFrets = maxFret - this.options.baseFret + 1;
    this.options.fretCount = Math.max(5, Math.min(12, neededFrets + 1));
  }

  resizeCanvas() {
    const containerWidth = this.canvasContainer.clientWidth || 300;
    this.width = containerWidth;

    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.canvas.style.width = this.width + 'px';
    this.canvas.style.height = this.height + 'px';

    this.ctx.scale(this.dpr, this.dpr);

    this.fretWidth = (this.width - this.padding.left - this.padding.right) / this.options.fretCount;
  }

  animate() {
    if (!this.state.isPlaying) return;

    const now = performance.now();
    const msPerBeat = 60000 / this.state.tempo;

    this.state.pulsePhase = (now % 500) / 500;

    if (now - this.state.lastStepTime >= msPerBeat) {
      this.state.currentStep++;

      if (this.state.currentStep >= this.state.totalSteps) {
        if (this.state.loop) {
          this.state.currentStep = 0;
        } else {
          this.state.currentStep = this.state.totalSteps - 1;
          this.pause();
          return;
        }
      }

      this.state.lastStepTime = now;
      this.state.pulsePhase = 0;
      this.updateStepDisplay();
      this.updateStatusText();
    }

    this.render();
    this.state.animationId = requestAnimationFrame(() => this.animate());
  }

  render() {
    const ctx = this.ctx;
    ctx.save();

    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);

    this.drawFretboard(ctx);
    this.drawStrings(ctx);
    this.drawPreviewNotes(ctx);
    this.drawActiveNotes(ctx);

    ctx.restore();
  }

  drawFretboard(ctx) {
    const boardTop = this.padding.top;
    const boardHeight = 5 * this.stringSpacing;
    const boardLeft = this.padding.left;
    const boardWidth = this.width - this.padding.left - this.padding.right;

    const woodGrad = ctx.createLinearGradient(0, boardTop, 0, boardTop + boardHeight);
    woodGrad.addColorStop(0, '#3D2E1F');
    woodGrad.addColorStop(0.5, '#2C2416');
    woodGrad.addColorStop(1, '#1F1A12');
    ctx.fillStyle = woodGrad;
    ctx.fillRect(boardLeft, boardTop, boardWidth, boardHeight);

    if (this.options.baseFret === 0) {
      ctx.fillStyle = '#F5F0E6';
      ctx.fillRect(boardLeft - 4, boardTop - 2, 8, boardHeight + 4);
      ctx.fillStyle = '#D4C9B8';
      ctx.fillRect(boardLeft - 2, boardTop - 2, 4, boardHeight + 4);
    }

    ctx.font = '11px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';

    for (let i = 0; i <= this.options.fretCount; i++) {
      const x = this.padding.left + (i * this.fretWidth);
      const fretNum = this.options.baseFret + i;

      if (i > 0 || this.options.baseFret > 0) {
        ctx.beginPath();
        ctx.moveTo(x, boardTop);
        ctx.lineTo(x, boardTop + boardHeight);
        ctx.strokeStyle = '#C0B8A8';
        ctx.lineWidth = i === 0 ? 4 : 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x + 1, boardTop);
        ctx.lineTo(x + 1, boardTop + boardHeight);
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      if (i > 0) {
        const centerX = x - (this.fretWidth / 2);
        ctx.fillStyle = '#8a7a6a';
        ctx.fillText(fretNum.toString(), centerX, this.padding.top - 12);

        if (FretboardVisualizer.FRET_MARKERS.includes(fretNum)) {
          const isDouble = FretboardVisualizer.DOUBLE_MARKERS.includes(fretNum);
          ctx.fillStyle = '#5a5040';

          if (isDouble) {
            ctx.beginPath();
            ctx.arc(centerX, boardTop + 1.5 * this.stringSpacing, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(centerX, boardTop + 3.5 * this.stringSpacing, 5, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(centerX, boardTop + 2.5 * this.stringSpacing, 6, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = 'rgba(255,255,255,0.1)';
          if (isDouble) {
            ctx.beginPath();
            ctx.arc(centerX - 1, boardTop + 1.5 * this.stringSpacing - 1, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(centerX - 1, boardTop + 3.5 * this.stringSpacing - 1, 2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(centerX - 2, boardTop + 2.5 * this.stringSpacing - 2, 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (this.options.baseFret > 0) {
        ctx.fillStyle = '#F7A928';
        ctx.font = 'bold 12px Inter, system-ui, sans-serif';
        ctx.fillText(this.options.baseFret.toString() + 'fr', this.padding.left - 25, boardTop + boardHeight / 2 + 4);
      }
    }
  }

  drawStrings(ctx) {
    const currentNotes = this.state.steps[this.state.currentStep]?.notes || [];
    const activeStrings = new Set(currentNotes.map(n => n.string));

    for (let s = 0; s < 6; s++) {
      const y = this.padding.top + (s * this.stringSpacing);
      const isActive = activeStrings.has(s);

      const baseThickness = 0.8 + (s * 0.35);

      ctx.beginPath();
      ctx.moveTo(this.padding.left, y);
      ctx.lineTo(this.width - this.padding.right, y);

      if (isActive) {
        ctx.save();
        ctx.shadowColor = '#F7A928';
        ctx.shadowBlur = 12;
        ctx.strokeStyle = '#F7A928';
        ctx.lineWidth = baseThickness + 1;
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.strokeStyle = s < 3 ? '#A0A0A0' : '#D4AF37';
        ctx.lineWidth = baseThickness;
        ctx.stroke();
      }

      ctx.fillStyle = isActive ? '#F7A928' : '#888';
      ctx.font = `${isActive ? 'bold ' : ''}12px Inter, system-ui, sans-serif`;
      ctx.textAlign = 'right';
      ctx.fillText(FretboardVisualizer.STRING_LABELS[s], this.padding.left - 12, y + 4);
    }
  }

  drawPreviewNotes(ctx) {
    if (!this.options.showPreview || this.state.totalSteps < 2) return;

    const nextStep = (this.state.currentStep + 1) % this.state.totalSteps;
    const nextNotes = this.state.steps[nextStep]?.notes || [];

    for (const note of nextNotes) {
      const pos = this.getNotePosition(note);
      if (!pos) continue;

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 8, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(247, 169, 40, 0.2)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 8, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(247, 169, 40, 0.3)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  drawActiveNotes(ctx) {
    const currentNotes = this.state.steps[this.state.currentStep]?.notes || [];

    for (const note of currentNotes) {
      const pos = this.getNotePosition(note);
      if (!pos) continue;

      const pulse = Math.sin(this.state.pulsePhase * Math.PI * 2) * 0.15 + 1;
      const baseRadius = 11;
      const radius = baseRadius * pulse;

      ctx.save();
      ctx.shadowColor = '#F7A928';
      ctx.shadowBlur = 15 * pulse;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, radius + 3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(247, 169, 40, 0.3)';
      ctx.fill();
      ctx.restore();

      const dotGrad = ctx.createRadialGradient(
        pos.x - 3, pos.y - 3, 0,
        pos.x, pos.y, radius
      );
      dotGrad.addColorStop(0, '#FFD080');
      dotGrad.addColorStop(0.7, '#F7A928');
      dotGrad.addColorStop(1, '#C48820');

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = dotGrad;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pos.x - 2, pos.y - 2, 3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      ctx.fill();

      ctx.fillStyle = '#1a1a1a';
      ctx.font = 'bold 11px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(note.fret.toString(), pos.x, pos.y + 1);
    }
  }

  getNotePosition(note) {
    const y = this.padding.top + (note.string * this.stringSpacing);
    let x;

    if (note.fret === 0) {
      x = this.padding.left - 8;
    } else {
      const relativeFret = note.fret - this.options.baseFret;
      if (relativeFret > 0 && relativeFret <= this.options.fretCount) {
        x = this.padding.left + (relativeFret * this.fretWidth) - (this.fretWidth / 2);
      } else {
        return null;
      }
    }

    return { x, y };
  }
}

window.FretboardVisualizer = FretboardVisualizer;

// Редактор комнаты — вид сверху
const RoomEditor = {
  currentRoomId: null,
  selectedPaletteItem: null, // furniture id, выбранный для расстановки
  dragState: null, // { index, offsetX, offsetY }

  grid: null, // { cols, rows, cellSize }

  open(roomId) {
    this.currentRoomId = roomId;
    this.selectedPaletteItem = null;
    this.dragState = null;
    this.grid = GameData.roomGrid;

    const room = GameData.rooms.find(r => r.id === roomId);
    document.getElementById('editor-title').textContent = `${room.icon} ${room.name} — вид сверху`;

    this.renderGrid();
    this.renderPalette();
    this.renderPlacedFurniture();
    UI.showScreen('editor-screen');
  },

  renderGrid() {
    const gridEl = document.getElementById('room-grid');
    const { cols, rows, cellSize } = this.grid;

    gridEl.style.width = (cols * cellSize) + 'px';
    gridEl.style.height = (rows * cellSize) + 'px';
    gridEl.style.gridTemplateColumns = `repeat(${cols}, ${cellSize}px)`;
    gridEl.style.gridTemplateRows = `repeat(${rows}, ${cellSize}px)`;
    gridEl.innerHTML = '';

    for (let i = 0; i < cols * rows; i++) {
      const cell = document.createElement('div');
      cell.className = 'grid-cell';
      cell.dataset.x = i % cols;
      cell.dataset.y = Math.floor(i / cols);
      cell.addEventListener('click', (e) => this.onGridClick(e));
      gridEl.appendChild(cell);
    }
  },

  renderPalette() {
    const layout = GameState.getRoomFurniture(this.currentRoomId);
    const unplaced = layout
      .map((item, index) => ({ ...item, index }))
      .filter(item => item.x === -1);

    const paletteEl = document.getElementById('editor-palette');

    if (unplaced.length === 0) {
      paletteEl.innerHTML = '<div class="palette-empty">Вся купленная мебель расставлена ✓</div>';
      return;
    }

    paletteEl.innerHTML = unplaced.map(item => {
      const def = GameData.furniture.find(f => f.id === item.id);
      return `
        <div class="palette-item ${this.selectedPaletteItem === item.id ? 'selected' : ''}"
             data-fid="${item.id}" data-index="${item.index}">
          <div class="palette-swatch" style="width:${def.w * 20}px;height:${def.h * 20}px;background:${def.color}"></div>
          <div class="palette-name">${def.name}</div>
        </div>
      `;
    }).join('');

    paletteEl.querySelectorAll('.palette-item').forEach(el => {
      el.addEventListener('click', () => {
        const fid = el.dataset.fid;
        this.selectedPaletteItem = this.selectedPaletteItem === fid ? null : fid;
        this.renderPalette();
      });
    });
  },

  renderPlacedFurniture() {
    const layer = document.getElementById('furniture-layer');
    const { cellSize } = this.grid;
    const layout = GameState.getRoomFurniture(this.currentRoomId);

    layer.innerHTML = '';

    layout.forEach((item, index) => {
      if (item.x === -1) return; // не расставлена
      const def = GameData.furniture.find(f => f.id === item.id);

      const el = document.createElement('div');
      el.className = 'placed-furniture';
      el.style.left = (item.x * cellSize) + 'px';
      el.style.top = (item.y * cellSize) + 'px';
      el.style.width = (def.w * cellSize) + 'px';
      el.style.height = (def.h * cellSize) + 'px';
      el.style.background = def.color;
      el.dataset.index = index;
      el.title = def.name;

      el.addEventListener('mousedown', (e) => this.onFurnitureMouseDown(e, index));
      el.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        GameState.unplaceFurniture(this.currentRoomId, index);
        this.renderPlacedFurniture();
        this.renderPalette();
      });

      layer.appendChild(el);
    });
  },

  onGridClick(e) {
    if (!this.selectedPaletteItem) return;

    const cell = e.currentTarget;
    const x = parseInt(cell.dataset.x);
    const y = parseInt(cell.dataset.y);
    const def = GameData.furniture.find(f => f.id === this.selectedPaletteItem);

    // Находим первый незанятый элемент этого типа в инвентаре
    const layout = GameState.getRoomFurniture(this.currentRoomId);
    const index = layout.findIndex(item => item.id === this.selectedPaletteItem && item.x === -1);
    if (index === -1) return;

    // Проверяем, что место свободно
    if (!this.isAreaFree(x, y, def.w, def.h, index)) {
      alert('Место занято!');
      return;
    }

    GameState.placeFurniture(this.currentRoomId, index, x, y);
    this.selectedPaletteItem = null;
    this.renderPlacedFurniture();
    this.renderPalette();
  },

  isAreaFree(x, y, w, h, excludeIndex) {
    const { cols, rows } = this.grid;
    if (x + w > cols || y + h > rows) return false;

    const layout = GameState.getRoomFurniture(this.currentRoomId);
    for (let dx = 0; dx < w; dx++) {
      for (let dy = 0; dy < h; dy++) {
        const cx = x + dx;
        const cy = y + dy;
        for (let i = 0; i < layout.length; i++) {
          if (i === excludeIndex) continue;
          const item = layout[i];
          if (item.x === -1) continue;
          const idef = GameData.furniture.find(f => f.id === item.id);
          if (cx >= item.x && cx < item.x + idef.w && cy >= item.y && cy < item.y + idef.h) {
            return false;
          }
        }
      }
    }
    return true;
  },

  onFurnitureMouseDown(e, index) {
    e.preventDefault();
    const el = e.currentTarget;
    const { cellSize } = this.grid;
    const layout = GameState.getRoomFurniture(this.currentRoomId);
    const item = layout[index];
    const def = GameData.furniture.find(f => f.id === item.id);

    const rect = el.getBoundingClientRect();
    this.dragState = {
      index,
      startX: e.clientX,
      startY: e.clientY,
      origX: item.x,
      origY: item.y,
      moved: false
    };

    const onMove = (ev) => this.onFurnitureMouseMove(ev, def);
    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      if (this.dragState && this.dragState.moved) {
        this.renderPlacedFurniture();
      }
      this.dragState = null;
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  },

  onFurnitureMouseMove(e, def) {
    if (!this.dragState) return;
    const { cellSize } = this.grid;
    const dx = e.clientX - this.dragState.startX;
    const dy = e.clientY - this.dragState.startY;

    if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return;
    this.dragState.moved = true;

    // Считаем новую клетку
    const newX = Math.round(this.dragState.origX + dx / cellSize);
    const newY = Math.round(this.dragState.origY + dy / cellSize);
    const clampedX = Math.max(0, Math.min(newX, this.grid.cols - def.w));
    const clampedY = Math.max(0, Math.min(newY, this.grid.rows - def.h));

    if (this.isAreaFree(clampedX, clampedY, def.w, def.h, this.dragState.index)) {
      GameState.placeFurniture(this.currentRoomId, this.dragState.index, clampedX, clampedY);
      this.renderPlacedFurniture();
    }
  }
};

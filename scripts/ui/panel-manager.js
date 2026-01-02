export class PanelManager {
  constructor() {
    this.pixelView = document.getElementById('pixel-view');
    this.updatePixelView();
  }
  
  updatePixelView(activity = 'idle') {
    const artMap = {
      idle: '🧍',
      walking: '🚶',
      running: '🏃'
    };
    
    this.pixelView.innerHTML = `<div class="pixel-art">${artMap[activity] || artMap.idle}</div>`;
  }
}
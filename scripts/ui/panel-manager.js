export class PanelManager {
  constructor() {
    this.pixelView = document.getElementById('pixel-view');
    this.updatePixelView();
  }
  
  updatePixelView(activity = 'idle') {
    const artMap = {
      idle: ' (o_o) <br>  | |  <br>  / \\ ',
      walking: ' (o_o) <br> /| |  <br>  / > ',
      running: ' (o_o) <br>  /|_/ <br>  /   '
    };
    
    this.pixelView.innerHTML = `<div class="pixel-art" style="font-family: monospace; white-space: pre; color: var(--yellow);">${artMap[activity] || artMap.idle}</div>`;
  }
}
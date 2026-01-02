import { GameState } from './state/game-state.js';
import { BodySystem } from './systems/body-system.js';
import { InventorySystem } from './systems/inventory-system.js';
import { EquipmentSystem } from './systems/equipment-system.js';
import { EffectSystem } from './systems/effect-system.js';
import { PanelManager } from './ui/panel-manager.js';
import { BodyView } from './ui/body-view.js';
import { InventoryView } from './ui/inventory-view.js';

// Initialize State
const state = new GameState();

// Initialize Systems
const bodySystem = new BodySystem(state);
const inventorySystem = new InventorySystem(state);
const equipmentSystem = new EquipmentSystem(state);
const effectSystem = new EffectSystem(state);

// Initialize UI Managers
const panelManager = new PanelManager();
const bodyView = new BodyView(state, bodySystem, equipmentSystem);
const inventoryView = new InventoryView(state, inventorySystem, equipmentSystem);

// --- Effect Display Logic ---
function updateEffectsPanel() {
  const container = document.getElementById('effects-list');
  const partId = state.selectedBodyPart;
  const part = bodySystem.findBodyPart(partId);
  const effects = effectSystem.getEffectsForBodyPart(partId, bodySystem);
  
  let html = `<h3>Effects for ${part ? part.name : 'Unknown'}</h3>`;
  
  const effectEntries = Object.entries(effects);
  if (effectEntries.length === 0) {
    html += '<p class="effect-item">No active effects.</p>';
  } else {
    effectEntries.forEach(([effect, value]) => {
      const sign = value > 0 ? '+' : '';
      html += `
        <div class="effect-item">
          <span>${effect}</span>
          <span class="effect-value">${sign}${value}</span>
        </div>
      `;
    });
  }
  
  container.innerHTML = html;
}

// --- Info Display Logic ---
function updateInfoPanel() {
  const container = document.getElementById('info-content');
  const item = state.selectedItem ? inventorySystem.getItem(state.selectedItem) : null;
  const part = bodySystem.findBodyPart(state.selectedBodyPart);
  
  let html = '';
  
  if (item) {
    html += `
      <div class="info-section">
        <strong>Selected Item: ${item.name}</strong><br>
        <span class="info-label">Weight:</span> <span class="info-value">${item.weight}</span><br>
        <span class="info-label">Diameter:</span> <span class="info-value">${item.diameter}</span><br>
        <span class="info-label">Height:</span> <span class="info-value">${item.height}</span>
      </div>
      <div class="info-section">
        <strong>Item Effects:</strong><br>
        ${Object.entries(item.effects).map(([e, v]) => `${e}: ${v > 0 ? '+' : ''}${v}`).join('<br>')}
      </div>
    `;
  }
  
  if (part) {
    const equipped = equipmentSystem.getEquippedItems(part.id);
    html += `
      <div class="info-section">
        <strong>Selected Part: ${part.name}</strong><br>
        <span class="info-label">Base Diameter:</span> <span class="info-value">${part.diameter}</span><br>
        <span class="info-label">Equipped Items:</span> <span class="info-value">${equipped.length}</span>
      </div>
    `;
  }
  
  if (!item && !part) {
    html = '<p>Select an item or body part for details.</p>';
  }
  
  container.innerHTML = html;
}

// --- Event Listeners ---
state.on('selectedBodyPartChanged', () => {
  bodyView.render();
  updateEffectsPanel();
  updateInfoPanel();
});

state.on('selectedItemChanged', () => {
  inventoryView.render();
  updateInfoPanel();
});

state.on('inventoryChanged', () => {
  inventoryView.render();
});

state.on('equipmentChanged', () => {
  bodyView.render();
  inventoryView.render();
  updateEffectsPanel();
  updateInfoPanel();
});

// Initial Render
bodyView.render();
inventoryView.render();
updateEffectsPanel();
updateInfoPanel();

// Animation logic for the pixel view
let frame = 0;
function animate() {
  frame++;
  if (frame % 120 === 0) {
    const activities = ['idle', 'walking', 'running'];
    const randomActivity = activities[Math.floor(Math.random() * activities.length)];
    panelManager.updatePixelView(randomActivity);
  }
  requestAnimationFrame(animate);
}
animate();
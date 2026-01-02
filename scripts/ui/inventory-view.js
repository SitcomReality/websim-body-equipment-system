export class InventoryView {
  constructor(state, inventorySystem, equipmentSystem) {
    this.state = state;
    this.inventorySystem = inventorySystem;
    this.equipmentSystem = equipmentSystem;
    this.container = document.getElementById('inventory-content');
  }
  
  render() {
    const totalWeight = this.inventorySystem.getTotalWeight();
    
    let html = `
      <div class="inventory-header">
        <div>Item</div>
        <div>Weight</div>
        <div>Diameter</div>
        <div>Height</div>
      </div>
      <div class="inventory-list">
    `;
    
    this.state.character.inventory.forEach(item => {
      const equippedPart = this.equipmentSystem.isEquipped(item.id);
      const className = equippedPart ? 'inventory-item selected' : 'inventory-item';
      const indicator = equippedPart ? '\u25BA' : ' ';
      
      html += `
        <div class="${className}" 
             draggable="true"
             data-item-id="${item.id}">
          <div class="item-name">${indicator} ${item.name}</div>
          <div class="item-stat">${item.weight}</div>
          <div class="item-stat">${item.diameter}</div>
          <div class="item-stat">${item.height}</div>
        </div>
      `;
    });
    
    html += `
      </div>
      <div class="inventory-stats">
        <div class="stat-line">
          <span class="stat-label">Total Weight:</span>
          <span class="stat-value">${totalWeight}</span>
        </div>
      </div>
    `;
    
    this.container.innerHTML = html;
    this.attachEventListeners();
  }
  
  attachEventListeners() {
    this.container.querySelectorAll('.inventory-item').forEach(el => {
      el.addEventListener('click', () => {
        const itemId = el.dataset.itemId;
        this.state.selectItem(itemId);
      });
      
      el.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', el.dataset.itemId);
        el.classList.add('dragging');
      });
      
      el.addEventListener('dragend', (e) => {
        el.classList.remove('dragging');
      });
    });
  }
}
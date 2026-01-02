export class BodyView {
  constructor(state, bodySystem, equipmentSystem) {
    this.state = state;
    this.bodySystem = bodySystem;
    this.equipmentSystem = equipmentSystem;
    this.container = document.getElementById('body-visual');
  }
  
  render() {
    const selectedPart = this.bodySystem.findBodyPart(this.state.selectedBodyPart);
    
    if (!selectedPart) {
      this.container.innerHTML = '<p>Body part not found</p>';
      return;
    }
    
    const path = this.bodySystem.getBodyPartPath(this.state.selectedBodyPart);
    const breadcrumb = this.renderBreadcrumb(path);
    const bodyHTML = this.renderBodyPart(selectedPart, true);
    
    this.container.innerHTML = breadcrumb + bodyHTML;
    this.attachEventListeners();
    this.setupDragAndDrop();
  }
  
  renderBreadcrumb(path) {
    const items = path.map((part, index) => {
      const isLast = index === path.length - 1;
      const className = isLast ? 'breadcrumb-item current' : 'breadcrumb-item';
      return `<span class="${className}" data-part-id="${part.id}">${part.name}</span>`;
    }).join('<span class="breadcrumb-separator"> \u00BB </span>');
    
    return `<div class="breadcrumb" style="background: var(--black); color: var(--lcyan); padding: 2px 4px;">ROOT ${items}</div>`;
  }
  
  renderBodyPart(part, isRoot = false) {
    const equippedItems = this.equipmentSystem.getEquippedItems(part.id);
    const equippedCount = equippedItems.length;
    const equippedText = equippedCount > 0 ? `[${equippedCount} equipped]` : '';
    
    const childrenHTML = part.children.length > 0
      ? `<div class="body-children">${part.children.map(child => this.renderBodyPart(child)).join('')}</div>`
      : '';
    
    const className = isRoot ? 'body-part zoomed' : 'body-part';
    
    return `
      <div class="${className}" data-part-id="${part.id}" data-diameter="${part.diameter}">
        <span class="body-part-name">${part.name}</span>
        <span class="body-part-diameter">Ø${part.diameter}</span>
        <span class="body-part-equipped">${equippedText}</span>
        ${childrenHTML}
      </div>
    `;
  }
  
  attachEventListeners() {
    this.container.querySelectorAll('.body-part').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const partId = el.dataset.partId;
        this.state.selectBodyPart(partId);
      });
    });
    
    this.container.querySelectorAll('.breadcrumb-item').forEach(el => {
      el.addEventListener('click', (e) => {
        const partId = el.dataset.partId;
        this.state.selectBodyPart(partId);
      });
    });
  }
  
  setupDragAndDrop() {
    this.container.querySelectorAll('.body-part').forEach(el => {
      el.addEventListener('dragover', (e) => {
        e.preventDefault();
        const itemId = e.dataTransfer.getData('text/plain');
        const item = this.state.character.inventory.find(i => i.id === itemId);
        const partId = el.dataset.partId;
        
        if (item && this.bodySystem.canEquipItem(item, partId)) {
          el.classList.add('drop-target');
        } else {
          el.classList.add('drop-invalid');
        }
      });
      
      el.addEventListener('dragleave', () => {
        el.classList.remove('drop-target', 'drop-invalid');
      });
      
      el.addEventListener('drop', (e) => {
        e.preventDefault();
        el.classList.remove('drop-target', 'drop-invalid');
        
        const itemId = e.dataTransfer.getData('text/plain');
        const partId = el.dataset.partId;
        const item = this.state.character.inventory.find(i => i.id === itemId);
        
        if (item && this.bodySystem.canEquipItem(item, partId)) {
          // Check if already equipped elsewhere
          const currentlyEquipped = this.equipmentSystem.isEquipped(itemId);
          if (currentlyEquipped) {
            this.equipmentSystem.unequipItem(itemId, currentlyEquipped);
          }
          
          this.equipmentSystem.equipItem(itemId, partId);
        }
      });
    });
  }
}
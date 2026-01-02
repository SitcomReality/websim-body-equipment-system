import { characterState } from './character-state.js';

export class GameState {
  constructor() {
    this.character = characterState;
    this.selectedBodyPart = 'body';
    this.selectedItem = null;
    this.listeners = {};
  }
  
  on(event, callback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }
  
  emit(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(data));
    }
  }
  
  selectBodyPart(partId) {
    this.selectedBodyPart = partId;
    this.emit('selectedBodyPartChanged', partId);
  }
  
  selectItem(itemId) {
    this.selectedItem = itemId;
    this.emit('selectedItemChanged', itemId);
  }
  
  updateInventory() {
    this.emit('inventoryChanged');
  }
  
  updateEquipment() {
    this.emit('equipmentChanged');
  }
}
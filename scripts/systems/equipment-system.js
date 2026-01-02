export class EquipmentSystem {
  constructor(state) {
    this.state = state;
  }
  
  equipItem(itemId, bodyPartId) {
    if (!this.state.character.equipment[bodyPartId]) {
      this.state.character.equipment[bodyPartId] = [];
    }
    
    this.state.character.equipment[bodyPartId].push(itemId);
    this.state.updateEquipment();
  }
  
  unequipItem(itemId, bodyPartId) {
    if (!this.state.character.equipment[bodyPartId]) return;
    
    const index = this.state.character.equipment[bodyPartId].indexOf(itemId);
    if (index !== -1) {
      this.state.character.equipment[bodyPartId].splice(index, 1);
      this.state.updateEquipment();
    }
  }
  
  getEquippedItems(bodyPartId) {
    return this.state.character.equipment[bodyPartId] || [];
  }
  
  isEquipped(itemId) {
    for (const partId in this.state.character.equipment) {
      if (this.state.character.equipment[partId].includes(itemId)) {
        return partId;
      }
    }
    return null;
  }
}
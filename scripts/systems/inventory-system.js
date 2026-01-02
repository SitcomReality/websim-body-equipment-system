export class InventorySystem {
  constructor(state) {
    this.state = state;
  }
  
  getTotalWeight() {
    return this.state.character.inventory.reduce((sum, item) => sum + item.weight, 0);
  }
  
  removeItem(itemId) {
    const index = this.state.character.inventory.findIndex(item => item.id === itemId);
    if (index !== -1) {
      this.state.character.inventory.splice(index, 1);
      this.state.updateInventory();
    }
  }
  
  addItem(item) {
    this.state.character.inventory.push(item);
    this.state.updateInventory();
  }
  
  getItem(itemId) {
    return this.state.character.inventory.find(item => item.id === itemId);
  }
}
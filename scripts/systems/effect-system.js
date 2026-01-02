export class EffectSystem {
  constructor(state) {
    this.state = state;
  }
  
  getEffectsForBodyPart(bodyPartId, bodySystem) {
    const descendants = bodySystem.getAllDescendants(bodyPartId);
    const effects = {};
    
    descendants.forEach(part => {
      const equippedItemIds = this.state.character.equipment[part.id] || [];
      
      equippedItemIds.forEach(itemId => {
        // Find item in inventory or create temporary reference
        const item = this.state.character.inventory.find(i => i.id === itemId);
        
        if (item && item.effects) {
          for (const [effect, value] of Object.entries(item.effects)) {
            effects[effect] = (effects[effect] || 0) + value;
          }
        }
      });
    });
    
    return effects;
  }
  
  getTotalWeight(bodyPartId, bodySystem) {
    const descendants = bodySystem.getAllDescendants(bodyPartId);
    let totalWeight = 0;
    
    descendants.forEach(part => {
      const equippedItemIds = this.state.character.equipment[part.id] || [];
      
      equippedItemIds.forEach(itemId => {
        const item = this.state.character.inventory.find(i => i.id === itemId);
        if (item) {
          totalWeight += item.weight;
        }
      });
    });
    
    return totalWeight;
  }
}
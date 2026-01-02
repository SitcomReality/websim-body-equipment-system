export class BodySystem {
  constructor(state) {
    this.state = state;
  }
  
  findBodyPart(partId, node = this.state.character.body) {
    if (node.id === partId) return node;
    
    for (const child of node.children) {
      const found = this.findBodyPart(partId, child);
      if (found) return found;
    }
    
    return null;
  }
  
  getBodyPartPath(partId) {
    const path = [];
    
    const buildPath = (node, target, currentPath) => {
      currentPath.push(node);
      
      if (node.id === target) {
        path.push(...currentPath);
        return true;
      }
      
      for (const child of node.children) {
        if (buildPath(child, target, [...currentPath])) {
          return true;
        }
      }
      
      return false;
    };
    
    buildPath(this.state.character.body, partId, []);
    return path;
  }
  
  getAllDescendants(partId) {
    const part = this.findBodyPart(partId);
    if (!part) return [];
    
    const descendants = [];
    
    const collectDescendants = (node) => {
      descendants.push(node);
      node.children.forEach(child => collectDescendants(child));
    };
    
    collectDescendants(part);
    return descendants;
  }
  
  canEquipItem(item, bodyPartId) {
    const part = this.findBodyPart(bodyPartId);
    if (!part) return false;
    
    // Check diameter - item must fit (with some tolerance for chunkiness)
    const chunkinessModifier = this.state.character.chunkiness / 10;
    const effectiveDiameter = part.diameter * (1 + chunkinessModifier * 0.2);
    
    return Math.abs(item.diameter - effectiveDiameter) < 1;
  }
}
const useTraverseTree = () => {
  //ADD ITEM
  const insertNode = function (tree, folderId, item, isFolder) {
    if (tree.id === folderId && tree.isFolder) {
      tree.items.unshift({
        id: new Date().getTime(),
        name: item,
        isFolder: isFolder,
        items: []
      });
      return tree;
    }
    let latestNode = [];
    latestNode = tree.items.map((ob) => {
      return insertNode(ob, folderId, item, isFolder);
    });
    return { ...tree, items: latestNode };
  };

  //DELETE ITEM
  const deleteNode = (tree, nodeId) => {
    const newItems = tree.items
      .filter((item) => item.id !== nodeId)
      .map((item) => deleteNode(item, nodeId));
    return { ...tree, items: newItems };
  };

  //RENAME ITEM
  const renameNode = (tree, nodeId, newName) => {
    if (tree.id === nodeId) {
      return { ...tree, name: newName };
    }
    const newItems = tree.items.map((item) => {
      return renameNode(item, nodeId, newName);
    });
    return { ...tree, items: newItems };
  };

  //REORDER ITEMS (DRAG & DROP LOGIC)
  const reorderNodes = (tree, sourceId, destinationId, sourceIndex, destIndex) => {
    // helper to find the parent node of the item being dragged
    const findParent = (node, childId) => {
      if (node.items.some((item) => item.id.toString() === childId)) {
        return node;
      }
      for (let item of node.items) {
        if (item.isFolder) {
          const found = findParent(item, childId);
          if (found) return found;
        }
      }
      return null;
    };

    // deep clone the tree directly
    const newTree = JSON.parse(JSON.stringify(tree));
    
    const parent = findParent(newTree, sourceId);

    if (parent) {
      const [removed] = parent.items.splice(sourceIndex, 1);
      parent.items.splice(destIndex, 0, removed);
    }

    return newTree;
  };

  return { insertNode, deleteNode, renameNode, reorderNodes };
};

export default useTraverseTree;
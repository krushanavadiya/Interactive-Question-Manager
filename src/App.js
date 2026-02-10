import { useState } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import TopicNode from "./components/TopicNode";
import useTraverseTree from "./hook/use-traverse-tree";
import syllabusData from "./data/syllabusData";
import "./index.css"; 

export default function App() {
  const [explorerData, setExplorerData] = useState(syllabusData);
  const { insertNode, deleteNode, renameNode, reorderNodes } = useTraverseTree();

  const handleInsertNode = (folderId, item, isFolder) => {
    const finalTree = insertNode(explorerData, folderId, item, isFolder);
    setExplorerData(finalTree);
  };

  const handleDeleteNode = (nodeId) => {
    const finalTree = deleteNode(explorerData, nodeId);
    setExplorerData({ ...finalTree });
  };

  const handleRenameNode = (nodeId, newName) => {
    const finalTree = renameNode(explorerData, nodeId, newName);
    setExplorerData({ ...finalTree });
  };

  const onDragEnd = (result) => {
    const { source, destination, draggableId } = result;

    if (!destination) return; //Dropped outside the list
    if (source.droppableId !== destination.droppableId) return; //Only allow reordering within same folder for now
    if (source.index === destination.index) return; //Didn't move

    //Update the tree
    const finalTree = reorderNodes(
      explorerData, 
      draggableId, 
      destination.droppableId, 
      source.index, 
      destination.index
    );
    setExplorerData(finalTree);
  };

  return (
    <div className="App">
      <h1 style={{fontSize: '24px', fontWeight: 'bold', marginBottom: '20px', color: '#1e293b'}}>
        Question Manager
      </h1>

      <DragDropContext onDragEnd={onDragEnd}>
        <TopicNode 
          explorer={explorerData} 
          handleInsertNode={handleInsertNode}
          handleDeleteNode={handleDeleteNode}
          handleRenameNode={handleRenameNode}
        />
      </DragDropContext>
    </div>
  );
}
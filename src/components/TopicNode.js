import { useState } from "react";
import { ChevronRight, ChevronDown, Folder, FileText, Plus, Trash2, Edit2, Check, X } from "lucide-react";
import { Droppable, Draggable } from "@hello-pangea/dnd";

function TopicNode({ handleInsertNode, handleDeleteNode, handleRenameNode, explorer, depth = 0 }) {
  const [expand, setExpand] = useState(depth === 0);
  const [showInput, setShowInput] = useState({ visible: false, isFolder: false });
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(explorer.name);

  const isRoot = depth === 0;

  const handleNewFolder = (e, isFolder) => {
    e.stopPropagation();
    setExpand(true);
    setShowInput({ visible: true, isFolder });
  };

  const onAdd = (e) => {
    if (e.keyCode === 13 && e.target.value) {
      handleInsertNode(explorer.id, e.target.value, showInput.isFolder);
      setShowInput({ ...showInput, visible: false });
    }
  };

  const onSaveEdit = () => {
    if (editName.trim().length > 0) handleRenameNode(explorer.id, editName);
    setIsEditing(false);
  };

  if (explorer.isFolder) {
    return (
      <div style={{ marginTop: 5 }}>
        <div
          onClick={() => !isEditing && setExpand(!expand)}
          className={`folder ${isRoot ? "root-folder" : ""}`} 
          style={{ marginLeft: isRoot ? 0 : 20 }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
            <span style={{ color: "#94a3b8" }}>
              {expand ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
            </span>
            
            {!isRoot && <Folder size={20} className="text-amber-500" fill="currentColor" />}

            {isEditing ? (
              <div style={{ display: "flex", alignItems: "center", gap: 5 }} onClick={(e) => e.stopPropagation()}>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="input-box"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && onSaveEdit()}
                  onClick={(e) => e.stopPropagation()}
                />
                <button onClick={onSaveEdit} style={{ color: "green" }}><Check size={18}/></button>
                <button onClick={() => setIsEditing(false)} style={{ color: "red" }}><X size={18}/></button>
              </div>
            ) : (
              <span style={{ 
                fontWeight: isRoot ? "800" : "600", 
                fontSize: isRoot ? "20px" : "16px",
                color: isRoot ? "#1e293b" : "#334155" 
              }}>
                {explorer.name} 
                
                <span style={{color: '#94a3b8', marginLeft: '8px', fontSize: '14px', fontWeight: '400'}}>
                  ({explorer.items.length})
                </span>
              </span>
            )}
          </div>

          <div className="actions">
            {!isEditing && !isRoot && (
              <>
                <button onClick={(e) => {e.stopPropagation(); setIsEditing(true)}} className="icon-btn"><Edit2 size={16} /></button>
                <button onClick={(e) => {e.stopPropagation(); handleDeleteNode(explorer.id)}} className="icon-btn delete"><Trash2 size={16}/></button>
              </>
            )}

            {isRoot ? (
              <button onClick={(e) => handleNewFolder(e, true)} className="add-btn btn-blue">
                <Plus size={16} /> Add Subject
              </button>
            ) : (
              <>
                <button onClick={(e) => handleNewFolder(e, true)} className="add-btn btn-blue" title="Add Topic">
                   <Plus size={14} /> Topic
                </button>
                <button onClick={(e) => handleNewFolder(e, false)} className="add-btn btn-green" title="Add Question">
                   <Plus size={14} /> Question
                </button>
              </>
            )}
          </div>
        </div>

        {/* children & input */}
        <div style={{ display: expand ? "block" : "none" }}>
          {showInput.visible && (
            <div className="inputContainer" style={{ marginLeft: isRoot ? 0 : 40 }}>
              <span>{showInput.isFolder ? "📂" : "❓"}</span>
              <input
                type="text"
                className="input-box"
                autoFocus
                onKeyDown={onAdd}
                onBlur={() => setShowInput({ ...showInput, visible: false })}
                placeholder={showInput.isFolder ? "Name..." : "Question..."}
              />
            </div>
          )}

          <Droppable droppableId={String(explorer.id)}>
            {(provided) => (
              <div ref={provided.innerRef} {...provided.droppableProps}>
                {explorer.items.map((exp, index) => (
                  <Draggable key={exp.id} draggableId={String(exp.id)} index={index}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >
                        <TopicNode
                          explorer={exp}
                          handleInsertNode={handleInsertNode}
                          handleDeleteNode={handleDeleteNode}
                          handleRenameNode={handleRenameNode}
                          depth={depth + 1}
                        />
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </div>
      </div>
    );
  } else {
    //question-row
    return (
      <div className="file group" style={{ marginLeft: 40 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, width: "100%" }}>
          <FileText size={18} color="#94a3b8" />
          {isEditing ? (
            <div style={{ display: "flex", alignItems: "center", gap: 5, width: "100%" }}>
               <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="input-box"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && onSaveEdit()}
                />
               <button onClick={onSaveEdit} style={{ color: "green" }}><Check size={16}/></button>
            </div>
          ) : (
             <span>{explorer.name}</span>
          )}
        </div>
        
        <div className="actions" style={{ opacity: 0.5 }}> 
           <button onClick={() => setIsEditing(true)} className="icon-btn"><Edit2 size={16}/></button>
           <button onClick={() => handleDeleteNode(explorer.id)} className="icon-btn delete"><Trash2 size={16}/></button>
        </div>
      </div>
    );
  }
}

export default TopicNode;
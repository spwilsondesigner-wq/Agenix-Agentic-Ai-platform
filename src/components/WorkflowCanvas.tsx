import React, { useState, useCallback } from 'react';
import { useDrop } from 'react-dnd';
import { AgentNode } from './AgentNode';
import { ConditionNode } from './ConditionNode';
import { ConnectionLine } from './ConnectionLine';

export interface WorkflowNode {
  id: string;
  type: 'agent' | 'condition';
  position: { x: number; y: number };
  data: {
    title: string;
    description: string;
    config?: any;
  };
}

export interface WorkflowConnection {
  id: string;
  source: string;
  target: string;
}

interface WorkflowCanvasProps {
  nodes: WorkflowNode[];
  connections: WorkflowConnection[];
  onNodesChange: (nodes: WorkflowNode[]) => void;
  onConnectionsChange: (connections: WorkflowConnection[]) => void;
  isPreviewMode: boolean;
}

export function WorkflowCanvas({ 
  nodes, 
  connections, 
  onNodesChange, 
  onConnectionsChange,
  isPreviewMode 
}: WorkflowCanvasProps) {
  const [connectingFrom, setConnectingFrom] = useState<string | null>(null);

  const [{ isOver }, drop] = useDrop({
    accept: ['agent', 'condition'],
    drop: (item: { type: string; title: string; description: string }, monitor) => {
      const offset = monitor.getDropResult();
      const clientOffset = monitor.getClientOffset();
      
      if (clientOffset) {
        const canvasRect = (monitor.getDropTarget() as any)?.getBoundingClientRect();
        if (canvasRect) {
          const newNode: WorkflowNode = {
            id: `${item.type}-${Date.now()}`,
            type: item.type as 'agent' | 'condition',
            position: {
              x: clientOffset.x - canvasRect.left - 100,
              y: clientOffset.y - canvasRect.top - 50
            },
            data: {
              title: item.title,
              description: item.description
            }
          };
          onNodesChange([...nodes, newNode]);
        }
      }
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  });

  const handleNodeMove = useCallback((nodeId: string, newPosition: { x: number; y: number }) => {
    onNodesChange(nodes.map(node => 
      node.id === nodeId ? { ...node, position: newPosition } : node
    ));
  }, [nodes, onNodesChange]);

  const handleNodeDelete = useCallback((nodeId: string) => {
    onNodesChange(nodes.filter(node => node.id !== nodeId));
    onConnectionsChange(connections.filter(conn => 
      conn.source !== nodeId && conn.target !== nodeId
    ));
  }, [nodes, connections, onNodesChange, onConnectionsChange]);

  const handleNodeConnect = useCallback((nodeId: string) => {
    if (connectingFrom === null) {
      setConnectingFrom(nodeId);
    } else if (connectingFrom !== nodeId) {
      const newConnection: WorkflowConnection = {
        id: `${connectingFrom}-${nodeId}`,
        source: connectingFrom,
        target: nodeId
      };
      onConnectionsChange([...connections, newConnection]);
      setConnectingFrom(null);
    }
  }, [connectingFrom, connections, onConnectionsChange]);

  const handleNodeUpdate = useCallback((nodeId: string, newData: any) => {
    onNodesChange(nodes.map(node => 
      node.id === nodeId ? { ...node, data: newData } : node
    ));
  }, [nodes, onNodesChange]);

  return (
    <div
      ref={drop}
      className={`relative w-full h-full overflow-auto bg-[#FAFBFC] ${
        isOver ? 'bg-blue-50' : ''
      }`}
      style={{
        backgroundImage: 'radial-gradient(circle, #D1D5DB 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      {/* Render connections */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
        {connections.map(connection => {
          const sourceNode = nodes.find(n => n.id === connection.source);
          const targetNode = nodes.find(n => n.id === connection.target);
          
          if (!sourceNode || !targetNode) return null;
          
          return (
            <ConnectionLine
              key={connection.id}
              from={{ 
                x: sourceNode.position.x + 100, 
                y: sourceNode.position.y + 50 
              }}
              to={{ 
                x: targetNode.position.x + 100, 
                y: targetNode.position.y + 50 
              }}
              isActive={isPreviewMode}
            />
          );
        })}
      </svg>

      {/* Render nodes */}
      {nodes.map(node => {
        const Component = node.type === 'agent' ? AgentNode : ConditionNode;
        const props = {
          id: node.id,
          position: node.position,
          data: node.data,
          onMove: handleNodeMove,
          onDelete: handleNodeDelete,
          onConnect: handleNodeConnect,
          isConnecting: connectingFrom === node.id,
          isPreviewMode: isPreviewMode,
          ...(node.type === 'condition' && { onUpdate: handleNodeUpdate })
        };
        return <Component key={node.id} {...props} />;
      })}

      {isOver && (
        <div className="absolute inset-4 border-2 border-dashed border-blue-400 bg-blue-50/50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
          <p className="text-blue-600 dark:text-blue-400">Drop here to add to workflow</p>
        </div>
      )}
    </div>
  );
}
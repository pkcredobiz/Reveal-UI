import React, { useMemo } from "react";
import ReactFlow, {
  Background,
  Controls,
  MarkerType,
} from "reactflow";
import "reactflow/dist/style.css";

const LineageFlow = ({ lineageData }) => {
  const { nodes, edges } = useMemo(() => {
    const nodeMap = new Map();
    const edges = [];

    lineageData.lineage.forEach((item, index) => {
      const sourceId = `${item.source.table}.${item.source.column}`;
      const targetId = `${item.target.table}.${item.target.column}`;

      // Create source node
      if (!nodeMap.has(sourceId)) {
        nodeMap.set(sourceId, {
          id: sourceId,
          position: { x: 0, y: nodeMap.size * 120 },
          data: { label: `${item.source.table}\n${item.source.column}` },
          type: "default",
        });
      }

      // Create target node
      if (!nodeMap.has(targetId)) {
        nodeMap.set(targetId, {
          id: targetId,
          position: { x: 350, y: nodeMap.size * 120 },
          data: { label: `${item.target.table}\n${item.target.column}` },
          type: "default",
        });
      }

      // Edge
      edges.push({
        id: `e-${index}`,
        source: sourceId,
        target: targetId,
        label: `${item.lineage_type} (${item.confidence}%)`,
        markerEnd: { type: MarkerType.ArrowClosed },
        style: { strokeWidth: 2 },
        animated: item.direction !== "SELF",
      });

      // SELF loop edge
      if (item.direction === "SELF") {
        edges.push({
          id: `loop-${index}`,
          source: sourceId,
          target: sourceId,
          type: "smoothstep",
          label: "SELF",
          markerEnd: { type: MarkerType.ArrowClosed },
        });
      }
    });

    return { nodes: Array.from(nodeMap.values()), edges };
  }, [lineageData]);

  return (
    <div style={{ height: "500px", border: "1px solid #ddd", borderRadius: 8 }}>
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
};

export default LineageFlow;

// textNode.js

import { useState, useEffect, useRef } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const TextNode = ({ id, data, selected }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [handles, setHandles] = useState([]);
  const textareaRef = useRef(null);
  const updateNodeField = useStore((state) => state.updateNodeField);

  useEffect(() => {
    // Auto-resize
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }

    // Extract variables
    const variableRegex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...currText.matchAll(variableRegex)];
    const variables = matches.map(match => match[1]);
    const uniqueVariables = [...new Set(variables)];

    // Generate handles
    const newHandles = uniqueVariables.map((variable, index) => ({
      type: 'target',
      position: Position.Left,
      id: `${id}-${variable}`,
      style: { top: `${(index + 1) * (100 / (uniqueVariables.length + 1))}%` },
      title: variable
    }));

    // Output handle
    newHandles.push({
      type: 'source',
      position: Position.Right,
      id: `${id}-output`
    });

    setHandles(newHandles);
  }, [currText, id]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
    updateNodeField(id, 'text', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      label="Text"
      selected={selected}
      handles={handles}
    >
      <label style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        Text:
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          style={{
            resize: 'none',
            minHeight: '60px',
            overflow: 'hidden',
            fontFamily: 'monospace',
            fontSize: '0.8rem'
          }}
        />
      </label>
    </BaseNode>
  );
}

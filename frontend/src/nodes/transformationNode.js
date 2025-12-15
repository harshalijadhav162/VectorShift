// transformationNode.js

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TransformationNode = ({ id, data, selected }) => {
    return (
        <BaseNode
            id={id}
            data={data}
            label="Transformation"
            selected={selected}
            handles={[
                { type: 'target', position: Position.Left, id: `${id}-input` },
                { type: 'source', position: Position.Right, id: `${id}-output` }
            ]}
        >
            <label>
                Convert to:
                <select>
                    <option>JSON</option>
                    <option>XML</option>
                    <option>CSV</option>
                </select>
            </label>
        </BaseNode>
    );
}

// filterNode.js

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data, selected }) => {
    return (
        <BaseNode
            id={id}
            data={data}
            label="Filter"
            selected={selected}
            handles={[
                { type: 'target', position: Position.Left, id: `${id}-in` },
                { type: 'source', position: Position.Right, id: `${id}-out` }
            ]}
        >
            <label>
                Condition:
                <input type="text" placeholder="e.g. x > 5" />
            </label>
        </BaseNode>
    );
}

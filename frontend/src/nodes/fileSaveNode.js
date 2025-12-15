// fileSaveNode.js

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const FileSaveNode = ({ id, data, selected }) => {
    return (
        <BaseNode
            id={id}
            data={data}
            label="Save File"
            selected={selected}
            handles={[
                { type: 'target', position: Position.Left, id: `${id}-data` }
            ]}
        >
            <div>
                <span>Save Data to File</span>
            </div>
        </BaseNode>
    );
}

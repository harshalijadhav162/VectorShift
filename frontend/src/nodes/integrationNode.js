// integrationNode.js

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const IntegrationNode = ({ id, data, selected }) => {
    return (
        <BaseNode
            id={id}
            data={data}
            label="Integration"
            selected={selected}
            handles={[
                { type: 'source', position: Position.Right, id: `${id}-output` }
            ]}
        >
            <label>
                Service:
                <select>
                    <option>Slack</option>
                    <option>Discord</option>
                    <option>Notion</option>
                </select>
            </label>
            <label>
                Active: <input type="checkbox" />
            </label>
        </BaseNode>
    );
}

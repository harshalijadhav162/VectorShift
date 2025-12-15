// noteNode.js

import { BaseNode } from './BaseNode';

export const NoteNode = ({ id, data, selected }) => {
    return (
        <BaseNode
            id={id}
            data={data}
            label="Note"
            selected={selected}
            handles={[]} // Notes typically don't have handles
        >
            <div style={{ fontStyle: 'italic', color: '#888' }}>
                <textarea
                    placeholder="Type your note here..."
                    style={{ width: '100%', height: '60px', border: 'none', resize: 'none', background: 'transparent' }}
                />
            </div>
        </BaseNode>
    );
}

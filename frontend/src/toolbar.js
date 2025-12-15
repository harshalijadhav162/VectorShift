// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div style={{ padding: '10px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='fileSave' label='Save' />
                <DraggableNode type='note' label='Note' />
                <DraggableNode type='transformation' label='Transform' />
                <DraggableNode type='integration' label='Integration' />
                <DraggableNode type='filter' label='Filter' />
            </div>
        </div>
    );
};

// BaseNode.js
import { Handle } from 'reactflow';

export const BaseNode = ({ id, data, label, children, handles = [], selected }) => {
    return (
        <div
            className="custom-node"
            style={{
                width: 250,
                backgroundColor: 'var(--surface)',
                border: selected ? '2px solid var(--primary)' : '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                boxShadow: selected ? 'var(--shadow-lg)' : 'var(--shadow-md)',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            {/* Header */}
            <div style={{
                backgroundColor: 'var(--background)',
                padding: '0.75rem 1rem',
                borderBottom: '1px solid var(--border)',
                borderTopLeftRadius: 'calc(var(--radius) - 2px)',
                borderTopRightRadius: 'calc(var(--radius) - 2px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontWeight: 600,
                color: 'var(--text-primary)',
                fontSize: '0.95rem'
            }}>
                <span>{label}</span>
            </div>

            {/* Body */}
            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {children}
            </div>

            {/* Render Handles */}
            {handles.map((handle, index) => (
                <Handle
                    key={index}
                    {...handle}
                    style={{
                        ...handle.style,
                        width: 8,
                        height: 8,
                        background: 'var(--primary)',
                    }}
                />
            ))}
        </div>
    );
};

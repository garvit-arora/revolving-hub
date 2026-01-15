import React from 'react';

const VenturePage = ({ name, url }) => {
    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            overflow: 'hidden',
            background: '#000'
        }}>
            <iframe
                src={url}
                style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    display: 'block'
                }}
                title={name}
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-popups-to-escape-sandbox"
            />
        </div>
    );
};

export default VenturePage;

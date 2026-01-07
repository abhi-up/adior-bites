import React from 'react';

const SectionWrapper = ({ id, className, children }) => {
    return (
        <section id={id} className={`section-padding ${className || ''}`}>
            <div className="max-w-7xl mx-auto">
                {children}
            </div>
        </section>
    );
};

export default SectionWrapper;

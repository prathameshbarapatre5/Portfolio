"use client";

import React from 'react'

const BackgroundEffects = () => {
    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]"
            style={{
                backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
            }}
        />
    )
}

export default BackgroundEffects

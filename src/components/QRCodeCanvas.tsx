'use client';

import React, { useEffect, useRef } from 'react';
import QRCode from 'qrcode';

export default function QRCodeCanvas({ text }: { text: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (canvasRef.current) {
            QRCode.toCanvas(canvasRef.current, text, { width: 100 }, (error) => {
                if (error) console.error(error);
            });
        }
    }, [text]);

    return <canvas ref={canvasRef} />;
}

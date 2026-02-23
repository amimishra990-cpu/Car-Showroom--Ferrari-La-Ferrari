'use client';

import { useEffect, useRef, useState } from 'react';
import { MotionValue, useMotionValueEvent } from 'framer-motion';

interface LaFerrariScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    sequenceFolder: string;
    filenamePattern: string;
}

export default function LaFerrariScrollCanvas({
    scrollYProgress,
    totalFrames,
    sequenceFolder,
    filenamePattern,
}: LaFerrariScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const [currentFrame, setCurrentFrame] = useState(0);

    // Preload Images
    useEffect(() => {
        let loadedCount = 0;
        const imgArray: HTMLImageElement[] = [];

        for (let i = 1; i <= totalFrames; i++) {
            const img = new Image();
            // Logic to match "ezgif-frame-XXX.jpg"
            // Assuming pattern is consistent with padding
            const frameNumber = i.toString().padStart(3, '0');
            const filename = filenamePattern.replace('XXX', frameNumber);
            img.src = `${sequenceFolder}/${filename}`;

            img.onload = () => {
                loadedCount++;
                if (loadedCount === totalFrames) {
                    setImagesLoaded(true);
                }
            };
            img.onerror = () => {
                console.error(`Failed to load image: ${sequenceFolder}/${filename}`);
            }
            imgArray.push(img);
        }
        setImages(imgArray);
    }, [totalFrames, sequenceFolder, filenamePattern]);

    // Sync Frame to Scroll
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const frameIndex = Math.min(
            totalFrames - 1,
            Math.floor(latest * (totalFrames - 1))
        );
        setCurrentFrame(frameIndex);
    });

    // Render to Canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !imagesLoaded || images.length === 0) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const img = images[currentFrame];
        if (!img) return;

        // Handle High DPI
        const dpr = window.devicePixelRatio || 1;

        // Set canvas dimensions (responsive)
        // We want the canvas to fill the viewport but maintain aspect ratio of the image if possible, 
        // or typically for this effect, contain (object-fit: contain)

        const render = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;

            canvas.width = width * dpr;
            canvas.height = height * dpr;

            ctx.scale(dpr, dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;

            // Clear
            ctx.clearRect(0, 0, width, height);

            // Draw Image (contain)
            const imgAspect = img.width / img.height;
            const canvasAspect = width / height;

            let drawWidth, drawHeight, offsetX, offsetY;

            if (canvasAspect > imgAspect) {
                // Canvas is wider than image -> constrain by height
                drawHeight = height;
                drawWidth = height * imgAspect;
                offsetX = (width - drawWidth) / 2;
                offsetY = 0;
            } else {
                // Canvas is taller than image -> constrain by width
                drawWidth = width;
                drawHeight = width / imgAspect;
                offsetX = 0;
                offsetY = (height - drawHeight) / 2;
            }

            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        };

        render();

        // Optional: Add resize listener if strict check needed, 
        // but usually parent container size change triggers re-render if responsive.
        // However, canvas size needs manual update on resize.
        const handleResize = () => requestAnimationFrame(render);
        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);

    }, [currentFrame, imagesLoaded, images]);

    return (
        <div className="fixed inset-0 w-full h-full flex items-center justify-center pointer-events-none z-0">
            {!imagesLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-[var(--ferrari-black)] z-50 text-white font-orbitron">
                    LOADING MACHINE...
                </div>
            )}
            <canvas ref={canvasRef} className="w-full h-full object-contain" />
        </div>
    );
}

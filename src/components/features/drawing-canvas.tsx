"use client";

import { useRef, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface DrawingCanvasProps {
    prompt: string;
    onComplete: () => void;
}

export function DrawingCanvas({ prompt, onComplete }: DrawingCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext('2d');
        if (!context) return;

        context.lineCap = 'round';
        context.strokeStyle = 'hsl(var(--foreground))';
        context.lineWidth = 5;

    }, []);

    const startDrawing = (event: React.MouseEvent<HTMLCanvasElement, MouseEvent> | React.TouchEvent<HTMLCanvasElement>) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext('2d');
        if (!context) return;
        
        const pos = getMousePos(canvas, event);
        context.beginPath();
        context.moveTo(pos.x, pos.y);
        setIsDrawing(true);
    };

    const draw = (event: React.MouseEvent<HTMLCanvasElement, MouseEvent> | React.TouchEvent<HTMLCanvasElement>) => {
        if (!isDrawing) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext('2d');
        if (!context) return;

        const pos = getMousePos(canvas, event);
        context.lineTo(pos.x, pos.y);
        context.stroke();
    };

    const stopDrawing = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext('2d');
        if (!context) return;

        context.closePath();
        setIsDrawing(false);
    };

    function getMousePos(canvas: HTMLCanvasElement, evt: React.MouseEvent<HTMLCanvasElement, MouseEvent> | React.TouchEvent<HTMLCanvasElement>) {
        const rect = canvas.getBoundingClientRect();
        if ('touches' in evt.nativeEvent) {
             return {
                x: evt.nativeEvent.touches[0].clientX - rect.left,
                y: evt.nativeEvent.touches[0].clientY - rect.top
            };
        }
        return {
            x: evt.clientX - rect.left,
            y: evt.clientY - rect.top
        };
    }

    return (
        <Card className="mt-4 bg-secondary/50">
            <CardHeader>
                <CardTitle>Drawing Time!</CardTitle>
                <CardDescription>{prompt}</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
                <canvas
                    ref={canvasRef}
                    width={500}
                    height={300}
                    className="bg-background rounded-md border touch-none"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                />
            </CardContent>
            <CardFooter>
                 <Button onClick={onComplete}>I'm Done!</Button>
            </CardFooter>
        </Card>
    );
}

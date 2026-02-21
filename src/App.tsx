import { useEffect, useRef, useState } from "react";
import { Grid } from "./grid";
import { Aquarium } from "./aquarium";
import { Renderer } from "./render";

export const App: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const gridRef = useRef<Grid | null>(null);
    const aquariumRef = useRef<Aquarium | null>(null);
    const rendererRef = useRef<Renderer | null>(null);

    const [waterLevel, setWaterLevel] = useState(0);
    const [created, setCreated] = useState(false);

    useEffect(() => {
        if (!canvasRef.current || !gridRef.current) return;

        const ctx = canvasRef.current.getContext("2d");
        if (!ctx) return;

        rendererRef.current = new Renderer(ctx, gridRef.current);

        resizeCanvas();
        rendererRef.current.render();
    }, [created]);

    const resizeCanvas = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight * 0.8;

        rendererRef.current?.render();
    };

    useEffect(() => {
        window.addEventListener("resize", resizeCanvas);
        return () => window.removeEventListener("resize", resizeCanvas);
    }, []);

    const createGrid = (w: number, h: number) => {
        const grid = new Grid(w, h);
        gridRef.current = grid;
        aquariumRef.current = new Aquarium(grid);
        setCreated(true);
    };

    const handleWaterChange = (value: number) => {
        setWaterLevel(value);
        aquariumRef.current?.updateWater(value);
        rendererRef.current?.render();
    };

    const handleMouse = (e: React.MouseEvent) => {
        if (!gridRef.current || !canvasRef.current) return;

        const rect = canvasRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const cellX = Math.floor(
            (x / canvasRef.current.width) * gridRef.current.getWidth()
        );

        const cellY = Math.floor(
            (y / canvasRef.current.height) * gridRef.current.getHeight()
        );

        if (e.button === 0) {
            gridRef.current.setSand(cellX, cellY);
        } else if (e.button === 2) {
            gridRef.current.erase(cellX, cellY);
        }

        aquariumRef.current?.updateWater(waterLevel);
        rendererRef.current?.render();
    };

    return (
        <div>
            {!created && (
                <button onClick={() => createGrid(24, 16)}>
                    Создать
                </button>
            )}

            {created && (
                <>
                    <input
                        type="range"
                        min={0}
                        max={100}
                        value={waterLevel}
                        onChange={(e) =>
                            handleWaterChange(Number(e.target.value))
                        }
                    />
                    <canvas
                        ref={canvasRef}
                        onMouseDown={handleMouse}
                        onContextMenu={(e) => e.preventDefault()}
                    />
                </>
            )}
        </div>
    );
};
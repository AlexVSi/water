import { Grid } from "./grid";

export class Renderer {
    private ctx: CanvasRenderingContext2D;
    private grid: Grid;

    constructor(ctx: CanvasRenderingContext2D, grid: Grid) {
        this.ctx = ctx;
        this.grid = grid;
    }

    public render() {
        const width = this.grid.getWidth();
        const height = this.grid.getHeight();

        const cellWidth = this.ctx.canvas.width / width;
        const cellHeight = this.ctx.canvas.height / height;

        this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);

        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                if (this.grid.isSand(x, y)) {
                    this.ctx.fillStyle = "#d2b48c";
                } else if (this.grid.hasWater(x, y)) {
                    this.ctx.fillStyle = "#3498db";
                } else {
                    this.ctx.fillStyle = "#ecf0f1";
                }

                this.ctx.fillRect(
                    x * cellWidth,
                    y * cellHeight,
                    cellWidth,
                    cellHeight
                );

                this.ctx.strokeStyle = "#cccccc";
                this.ctx.strokeRect(
                    x * cellWidth,
                    y * cellHeight,
                    cellWidth,
                    cellHeight
                );
            }
        }
    }
}
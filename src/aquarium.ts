import { Grid } from "./grid";

export class Aquarium {
    constructor(private grid: Grid) { }

    public updateWater(levelPercent: number) {
        this.grid.clearWater();

        const height = this.grid.getHeight();
        const width = this.grid.getWidth();

        const waterLine = height - Math.floor(height * (levelPercent / 100));

        const visited: boolean[][] = Array.from({ length: height }, () =>
            Array(width).fill(false)
        );

        const queue: [number, number][] = [];

        for (let x = 0; x < width; x++) {
            queue.push([x, 0]);
        }

        while (queue.length) {
            const [x, y] = queue.shift()!;

            if (!this.grid.isInside(x, y)) continue;
            if (visited[y][x]) continue;
            if (this.grid.isSand(x, y)) continue;

            visited[y][x] = true;

            queue.push([x + 1, y]);
            queue.push([x - 1, y]);
            queue.push([x, y + 1]);
            queue.push([x, y - 1]);
        }

        for (let y = waterLine; y < height; y++) {
            for (let x = 0; x < width; x++) {
                if (!visited[y][x] && !this.grid.isSand(x, y)) {
                    this.grid.setWater(x, y);
                }
            }
        }
    }
}
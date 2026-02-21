export enum CellType {
    Air,
    Sand,
    Water
}

export class Grid {
    private width: number;
    private height: number;
    private terrain: CellType[][];
    private water: boolean[][];

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;

        this.terrain = Array.from({ length: height }, () =>
            Array(width).fill(CellType.Air)
        );

        this.water = Array.from({ length: height }, () =>
            Array(width).fill(false)
        );
    }

    public getWidth() { return this.width; }
    public getHeight() { return this.height; }

    public setSand(x: number, y: number) {
        if (this.isInside(x, y)) {
            this.terrain[y][x] = CellType.Sand;
        }
    }

    public erase(x: number, y: number) {
        if (this.isInside(x, y)) {
            this.terrain[y][x] = CellType.Air;
        }
    }

    public isSand(x: number, y: number) {
        return this.terrain[y][x] === CellType.Sand;
    }

    public hasWater(x: number, y: number) {
        return this.water[y][x];
    }

    public clearWater() {
        for (let y = 0; y < this.height; y++) {
            this.water[y].fill(false);
        }
    }

    public isInside(x: number, y: number) {
        return x >= 0 && x < this.width && y >= 0 && y < this.height;
    }

    public setWater(x: number, y: number) {
        if (this.isInside(x, y)) {
            this.water[y][x] = true;
        }
    }
}
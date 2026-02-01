export function resonanceFrequency(volume: number, tuning: number): number {
    return tuning / Math.sqrt(volume)
    }
}
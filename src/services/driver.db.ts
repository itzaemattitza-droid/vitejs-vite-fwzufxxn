export interface Driver {
    id: string
      name: string
        maxPower: number
          fs: number // frecuencia de resonancia
          }

          export const drivers: Driver[] = [
            { id: 'd1', name: 'Driver 10"', maxPower: 200, fs: 45 },
              { id: 'd2', name: 'Driver 12"', maxPower: 300, fs: 40 }
              ]
}
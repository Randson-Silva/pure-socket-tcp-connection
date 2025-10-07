export type TemperatureUnit = 'C' | 'F' | 'K';

export function stringToTemperatureUnit(s: string): TemperatureUnit | null {
    const upper = s.toUpperCase();
    if (upper === 'C' || upper === 'F' || upper === 'K') {
        return upper as TemperatureUnit;
    }
    return null;
}

export function temperatureUnitToString(unit: TemperatureUnit): string {
    return unit;
}

export function convertTemperature(value: number, from: TemperatureUnit, to: TemperatureUnit): number {
    if (from === to) return value;

    let celsius: number;

    switch (from) {
        case 'C':
            celsius = value;
            break;
        case 'F':
            celsius = (value - 32) * 5 / 9;
            break;
        case 'K':
            celsius = value - 273.15;
            break;
    }

    switch (to) {
        case 'C':
            return celsius;
        case 'F':
            return celsius * 9 / 5 + 32;
        case 'K':
            return celsius + 273.15;
    }
}
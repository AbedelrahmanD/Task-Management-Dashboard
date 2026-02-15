export function displayName(value: string): string {
    return value.split('_').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

export async function sleep(delay: number = 1): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, delay * 1000));
}

export function isEmpty(value: string): boolean {
    return value.toString().trim() == '';
}

export function getCurrentDate(): string {
    return new Date().toISOString().split('T')[0] ?? ''
}

export function isEmptyObject(errors: Record<string, string>): boolean {
    let isEmpty = true;
    for (const key in errors) {
        if (errors[key] !== '') {
            isEmpty = false;
            break;
        }

    }
    return isEmpty;
}
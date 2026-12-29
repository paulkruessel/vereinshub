import { NotFoundError } from './error';

export function parseId(value: string): number {
    const id = Number(value);
    if (!(Number.isInteger(id) && id > 0))
        throw new NotFoundError(`Invalid ID: ${value}`);
    return id;
}

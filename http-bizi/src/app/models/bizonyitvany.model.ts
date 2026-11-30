export interface Bizi {
    id: number,
    identifier: string,
    certificate_name: string,
    serial_number: number,
    issued_at: Date,
    created_at: Date,
    updated_at: Date
}

export interface BiziPayload {
    certificate_name: string,
    serial_number: number,
    issued_at: Date,
}
export interface Person {
  id: number;
  name: string;
  birthDate: string;
  grade: number|null;
}

export type PersonPayload = Omit<Person, 'id'>;

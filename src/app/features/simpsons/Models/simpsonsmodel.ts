export interface SimpsonCharacter {
  id: number;
  name: string;
  portrait_path: string;  // ruta de la imagen
  phrases: string[];      // array de frases
  status: string;
  age?: number;
  birthdate?: string | null;
  gender?: string;
  occupation?: string;
}

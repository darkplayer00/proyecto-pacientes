export interface Fichapaciente {// Definición de la interfaz para la ficha del paciente
 //hay que exportar la interfaz para que pueda ser usada en otros archivos
    id: number;
    nombre: string;
    fechaNacimiento: Date;
    diagnostico?: string; // Optional property
}

export class PacienteModel implements Fichapaciente { //hay que exportar la clase para que pueda ser usada en otros archivos
    constructor(
        public id: number,
        public nombre: string,
        public fechaNacimiento: Date,
        public peso?: number,
        public altura?: number,
        public sexo?: string,
        public ocupacion?: string,
        public diagnostico?: string
    ) {}

    getEdad(): number {
        const today = new Date();
        let edad = today.getFullYear() - this.fechaNacimiento.getFullYear();
        const monthDiff = today.getMonth() - this.fechaNacimiento.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < this.fechaNacimiento.getDate())) {
            edad--;
        }
        return edad;
    }
    imc(): number | null {
        if (this.peso && this.altura) {
            const alturaEnMetros = this.altura / 100; // Convertir altura de cm a metros
            return this.peso / (alturaEnMetros * alturaEnMetros);
        }
        return null; // Retorna null si peso o altura no están definidos
    }
}
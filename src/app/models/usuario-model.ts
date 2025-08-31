import { MotoModel } from "./moto-model";

export interface UsuarioModel {

  idUsuario: number,
  nombre: string,
  rol: string,
  email:string,
  motos: MotoModel[],

}

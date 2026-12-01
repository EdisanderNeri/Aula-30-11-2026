
export class Validacao {
    constructor(usuario = {}) {
   this.nome = usuario.nome
   this.email = usuario.email
   this.senha = usuario.senha

    }
    validar () {
        if(this.nome === "" || this.email === "" || this.senha === "") {
       return false
        }
        else if(!this.email.includes("@gmail.com")) {
     return false 
        }
            else if(this.senha.length > 8) {
                return false
            }
    } 

}
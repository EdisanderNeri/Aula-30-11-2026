export class Validacao {
    constructor(usuario = {}) {
        this.nome = usuario.nome
        this.email = usuario.email
        this.senha = usuario.senha
    }

    validar() {
        if (this.nome === "") {
            throw new Error("Nome em branco, Ex: Felipe Souza, Sem colocar numeros ")
        }
        else if (this.email === "") {
            throw new Error("Email em branco, ex: google@gmail.com")
        }
        else if (this.senha === "") {
            throw new Error("Senha em branco")
        }
        else if (!this.email.includes("@gmail.com")) {
            throw new Error("Email invalido!")
        }
        else if (this.senha.length > 8) {
            throw new Error("Senha muito extensa, Maximo 8 caracteres ")
        }
        else {
            return true
        }
    }
}
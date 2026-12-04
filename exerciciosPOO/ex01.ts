/*Create a lesson that models a gym student:
Attributes: Name, date of birth, weight, and height.

Methods: Calculate age.
*/

class Aluno {
  public nome: string;
  public birthDate: number
  public peso: number
  public altura: number

  constructor(nome: string, birthDate: number, peso: number, altura: number){
    this.nome = nome
    this.birthDate = birthDate;
    this.peso = peso;
    this.altura = altura;
  }

  getIdade(){
    console.log(`O aluno possui ${2025 - this.birthDate} anos de idade`)  ;
  }
}
const Aluno1 = new Aluno("Rafael", 1999, 80, 1.8);
Aluno1.getIdade();
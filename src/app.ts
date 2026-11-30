function getAge(birthDateString:string){
    //Se decompone la cadena de fecha de nacimiento por medio de una expresion regular para validar el formato
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDateString);

    if(!match){
        return("Usa el formato YYYY-MM-DD.");
    }
    const year:number = Number(match[1]);
    const month:number = Number(match[2]);
    const day:number = Number(match[3]);

    const birthDate = new Date(0);
    birthDate.setFullYear(year,month-1,day);

    if(
        birthDate.getFullYear() !== year ||
        birthDate.getMonth() !== month -1 ||
        birthDate.getDate() !== day
    ){
        return("La fecha de nacimiento no es válida.");
    }
    //resta el año de la fecha de nacimiento al año de la fecha actual
    const today = new Date();
    let age = today.getFullYear() - year;

    //valida si el mes y dia actual es menor a la de la fecha de nacimiento, en ese caso la edad disminuye en 1.
    if(
        today.getMonth() < month-1 ||
        (today.getMonth() === month -1 && today.getDate() <day )
    ){
        age--;
    }
    //Si la edad es negativa, la fecha de nacimiento es futura
    if (age < 0){
        return("La fecha de nacimiento no puede ser futura.");
    }

    return age;

}

class User{
    nameUser:string;
    birthDate: string;

    constructor(nameUser:string, birthDate:string){
        this.nameUser = nameUser;
        this.birthDate= birthDate;
    }

    getBirthDate():string{
        return this.birthDate;
    }
    
}

console.log("------- Funcion aplicada con un arreglo de distintas fechas");
let testValues:string[] = ["1999-06-05","2001-01-12","2026-12-25","20-01-2012","Hola","2012-01-20"];

testValues.forEach(elements => {
    console.log(getAge(elements));
});

console.log("------- Funcion aplicada a la clase User");
const actualUser = new User("Pedro", "1997-09-18");
console.log(actualUser);
const date = actualUser.getBirthDate();
if (date){ 
    console.log(getAge(date));
}else{ 
    console.log("El usuario no cuenta con fecha de nacimiento");
}
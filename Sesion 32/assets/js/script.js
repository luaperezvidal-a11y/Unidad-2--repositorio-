console.log("HOLA")

class Person {
    #cellphone;
    constructor(firstName, lastName, age, heigth,wight ,cellphone
    ) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
        this.heigth = heigth;
        this.wight = wight;
        this.#cellphone = cellphone;
    }

    //Metodos personalizados
    sayHello() {
        console.log ("Holiiissaaa");
    }

    }
 

let person1 =new Person ("Dominik","Fernandez",18, 1.8, 60) ;

console.log (person1);
console.log(person1.lastName);
console.log (person1.wight);

class Chef extends {
    constructor(firstName,
        lastName,
        age,
        heigth,
        wight,
        cellphone,
        restaurant,
        favoritefood){
        super(firstName, lastName,age,heigth,wight,cellphone);
        this.restaurant 
    }

}

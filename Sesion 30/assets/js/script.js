console.log("HOLA");
//Reto 1 //
let person = {
    nombre: "Alessia",
    apellidos:"Vidal",
    edad: 7,  
    };

    console.log(person);
    console.log(person.nombre);
    console.log(person.apellidos);
    console.log(person["edad"]);

    person.hobbies =["Cocinar postres" ,"Jugar roblox" ]
    person.cellphone ="914356123"
    person.edad = "6"

    console.log(person);

    let person2 = {...person }; //Destructuracion

    person2.nombre = "Benjamin";
    person2.edad = 10;
    person.apellidos = "Vidal";
     console.log ("PERSONA 2 ");
     console.log(person); 

    console.log("PERSONA 1");
    console.log("PERSONA 2"); 
  
let heroes = {
    "squadName": "Super hero squad",
    "homeTown": "Metro City",
    "formed": 2016,
    "secretBase": "Super tower",
    "active": true,
    "members": [
      {
        "name": "Molecule Man",
        "age": 29,
        "secretIdentity": "Dan Jukes",
        "powers": [
          "Radiation resistance",
          "Turning tiny",
          "Radiation blast"
        ]
      },
      {
        "name": "Madame Uppercut",
        "age": 39,
        "secretIdentity": "Jane Wilson",
        "powers": [
          "Million tonne punch",
          "Damage resistance",
          "Superhuman reflexes"
        ]
      },
      {
        "name": "Eternal Flame",
        "age": 1000000,
        "secretIdentity": "Unknown",
        "powers": [
          "Immortality",
          "Heat Immunity",
          "Inferno",
          "Teleportation",
          "Interdimensional travel"
        ]
      }
    ]
  }
console.log(heroes.members[1].name);
console.log(heroes.members[1].powers[2]);
console.log(heroes.members[2].powers[4]);


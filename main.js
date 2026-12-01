

let userName = prompt("what is your name: ");
let course = prompt("what course do you want to study")

function greetUser(name, course){
    let greeting = "Hello " + name + ", you are welcome to Go mycode.\n"; + 'the python' + course + "is available."
    return greeting;
}


alert(greetUser(userName, course));


let userName = prompt("Please enter your name: ");

function greetUser(name){
    let greeting = "Hello " + name + ", you are welcome.";
    return greeting;
}


alert(greetUser(userName));
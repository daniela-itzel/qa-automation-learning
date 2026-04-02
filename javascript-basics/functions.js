function greet(name){
    return "Hello " + name;
}

const message =greet("Daniela");
console.log(message);

function double(num){
    return num*2;

}
const result = double(5);
console.log(result);

function isEmpty(text){
    if (text.trim() === "") {
  return true;
}else
    {
    return false;
    }
}

console.log(isEmpty(""));
console.log(isEmpty("    "));
console.log(isEmpty("Q"));


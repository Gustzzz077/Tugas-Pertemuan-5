alert("hello Savior muda")

let psti = "unggul";

const phi = 3.14;

let number = 3;

console.log(psti);

number = 7;
console.log(number);

const upi = "unggul";

console.log("Kelas B");

let s = 6;
let LuasPersegi = s*s;
console.log(LuasPersegi);


let r = 7;
let LuasLingkaran = phi*r**2;
console.log(LuasLingkaran);

alert(`LuasLingkaran dengan jari-jari ${r} adalah ${LuasLingkaran}`);

let a = 1;
let z = "1";

console.log(a == 2);
console.log(z === 2);

console.log(!(a > z) && a == z);
console.log(!(a > z));

if (a == z) {
    console.log("hallo from if");
} else if(a > z) {
  console.log("hallo from block else if");  
} else {
    console.log("hallo from else");
}

switch (a) {
    case 1:
        console.log("SAVIOR");
        break;
    case 2:
        console.log("a bernilai 2");
        break;
    case 3:
        console.log("a bernilai 3");
        break;
    default:
        console.log("a bukan 1, 2, atau 3");
}

!false? console.log("true") : console.log("false");

false ? console.log("true") : console.log("false");

function hallo(prodi) {
    console.log(`Halo, saya dari prodi ${prodi}`);
}
hallo("PSTI");

function tambah(a, b) {
    console.log(a + b);
}
tambah(5, 10);

const fruits = ["babanana", "watermelon", "papaya"];
console.log (fruits [2]);
fruits.push ("apple");
fruits.push ("melon");
console.log (fruits);
console.log (fruits.length);
fruits.pop();
console.log(fruits);
fruits.forEach((fruits) =>{
    console.log (fruits);
});
// let yosh = 14

// if (yosh >=50){
//     console.log("Qarilar");
// }
// else if (yosh >=18){
//     console.log("Katta yoshglilar");
// }
// else if (yosh >=12){
//     console.log("O'smirlar");
// }
// else if (yosh >=6){
//     console.log("Yosh bolalar");
// }
// else{
//     console.log("Chaqaloq");
// }

// let kun = 1
// switch (kun) {
//     case 1:
//         console.log("Dushanba");
//         break;
//     case 2:
//         console.log("Seshanba");
//         break;
//     case 3:
//         console.log("Chorshanba");
//         break;
//     case 4:
//         console.log("Payshanba");
//         break;
//     case 5:
//         console.log("Juma");
//         break;
//     case 6:
//         console.log("shanba");
//         break;
//     case 7:
//         console.log("Yakshanba");
//         break;

//     default:
//         console.log("hafta kuni mavjud emas");
        
//         break;
// }

// let oy = 1

// switch (oy) {
//     case 1:
//         console.log("Yanvar");
//         break;
//     case 2:
//         console.log("Fevral");
//         break;
//     case 3:
//         console.log("Mart");
//         break;
//     case 4:
//         console.log("Aprel");
//         break;
//     case 5:
//         console.log("May");
//         break;
//     case 6:
//         console.log("Iyun");
//         break;
//     case 7:
//         console.log("Iyul");
//         break;
//     case 8:
//         console.log("Avgust");
//         break;
//     case 9:
//         console.log("Sentyabr");
//         break;
//     case 10:
//         console.log("Oktyabr");
//         break;
//     case 11:
//         console.log("Noyabr");
//         break;
//     case 12:
//         console.log("Dekabr");
//         break;

//     default:
//         console.log("oy mavjud emas");
        
//         break;
// }

// let raqam = 3

// if (raqam % 2 === 0 ){
//     console.log("Juft son");
// }

// else{
//     console.log("Toq son");
// }


// let ha = -10
// if(ha > 0){
//     console.log("musbat son");
    
// }
// else if(ha < 0){
//     console.log("manfiy son");
    
// }

// let a = 27;
// let b = 164;
// let c = 87;

// if (a >= b && a >= c) {
//     console.log("Eng katta son", a);
// } 
// else if (b >= a && b >= c) {
//     console.log("Eng katta son", b);
// }
// else {
//     console.log("Eng katta son", c);
// }

// let harorat = 14

// if (harorat >=50){
//     console.log("Isiq");
// }
// else if (harorat >=35){
//     console.log("Iliq");
// }
// else if (harorat >=20){
//     console.log("Juda Iliq");
// }
// else if (harorat >=5){
//     console.log("Sovuq");
// }
// else{
//     console.log("juda sovuq");
// }

// for( let a = 0; a <= 10; a++){
//     console.log(a);
    
// }

// for( let b = 10; b >= 0; b--){
//     console.log(b);
    
// }
// let b = 5

// let yosh = 20;
// console.log(yosh > 18 && yosh < 30);
// console.log(yosh < 18 || yosh > 60);
// console.log(!true);


// for(let a = 1; a <= 100; a++){
    
//     if(a % 5 == 0){
//     console.log(a);
    
// }
// }

// //to'rt burchak,kvadrad, uchburchak, doira       

// const number = (a,b) => {

//     return a+b
// }
// console.log(number (10,10)*2);
// const son = (c,d) => {
//     return c*d
// }
// console.log(son(5,5)*6);

// const uch = (e,f) => {
//     return e*f
// }
// console.log(uch(5,5)/2);

// const doira = (g) =>{
//     return g*g*3.14
// }
// console.log(doira(5));

// let a = [15, 50, "salom", false, NaN]

// // a.push(100)                       // oxiriga bitta qo'shadi
// // a.shift()                         // boshidagi bittani o'chiradi
// // a.unshift("haha js")              // boshiga bitta qo'shadi
// // a.pop()                           // oxiridagi bittani o'chiradi

// console.log(a);

// // console.log(a.length);

// if (a >= b && a >= c) {
//     console.log("Eng katta son", a);
// } 
// else if (b >= a && b >= c) {
//     console.log("Eng katta son", b);
// }
// else {
//     console.log("Eng katta son", c);
// }


    let b = [10, 20, 30, 40, 50]

const numbers = (b) => {
    return b[0]+b[1]+b[2]+b[3]+b[4]
}
console.log(numbers(b));

let a = [12, 45, 7, 89, 23];

const number = (a) => {

    if     (a[0] >= a[1] && a[0] >= a[2] && a[0] >= a[3] && a[0] >= a[4]){
        console.log("Eng katta son:", a[0]);
    }
    else if(a[1] >= a[0] && a[1] >= a[2] && a[1] >= a[3] && a[1] >= a[4]){
        console.log("Eng katta son:", a[1]);
    }
    else if(a[2] >= a[0] && a[2] >= a[1] && a[2] >= a[3] && a[2] >= a[4]){
        console.log("Eng katta son:", a[2]);
    }
    else if(a[3] >= a[0] && a[3] >= a[1] && a[3] >= a[2] && a[3] >= a[4]){
        console.log("Eng katta son:", a[3]);
    }
    else if(a[4] >= a[0] && a[4] >= a[1] && a[4] >= a[2] && a[4] >= a[3]){
        console.log("Eng katta son:", a[4]);
    }
}
number(a)


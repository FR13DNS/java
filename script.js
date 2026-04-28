let son = prompt("Son kiriting:");
if (son % 2 === 0) {
    console.log("Juft son");
} else {
    console.log("Toq son");
}

let a = prompt("Birinchi sonni kiriting:");
let b = prompt("Ikkinchi sonni kiriting:");
if (a > b) {
    console.log("Kattasi: " + a);
} else if (b > a) {
    console.log("Kattasi: " + b);
} else {
    console.log("Sonlar teng");
}

let ball = prompt("Ballni kiriting:");
if (ball > 90) {
    console.log("A'lo");
} else if (ball > 70) {
    console.log("Yaxshi");
} else if (ball > 50) {
    console.log("Qoniqarli");
} else {
    console.log("Yiqildi");
}

for (let i = 1; i <= 15; i++) {
    console.log(`${i} ning kvadrati: ${i * i}`);
}


for (let i = 10; i >= 1; i--) {
    console.log(i);
}

for (let i = 1; i <= 100; i++) {
    if (i % 5 === 0) {
        console.log(i);
    }
}


let n = +prompt("n sonini kiriting:");
for (let i = 1; i <= n; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}


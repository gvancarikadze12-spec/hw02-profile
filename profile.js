// profile.js - ჩემი პროფილის ბარათი: ინფორმაცია ჩემ შესახებ

// const — ფაქტები, რომლებიც არ იცვლება
const firstName = "Gvanca";
const city = "Tbilisi";
const isStudent = true;

// let — ფაქტები, რომლებიც იცვლება
let age = 26;
let sessionsDone = 1;

// დღეს კიდევ ერთი ლექცია გავიარე, ამიტომ მნიშვნელობას ვზრდი 1-ით
sessionsDone = sessionsDone + 1;

// ბარათი template literal-ით
console.log(`===== პროფილის ბარათი =====
სახელი: ${firstName}
ქალაქი: ${city}
ასაკი: ${age}
სტუდენტი ვარ: ${isStudent}
გავლილი ლექციები: ${sessionsDone}
============================`);

// სამი ცვლადის ტიპი
console.log("firstName:", typeof firstName);
console.log("age:", typeof age);
console.log("isStudent:", typeof isStudent);
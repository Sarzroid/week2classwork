const members = 10;
const weeklyPayment = 5000;
let totalPot = 0;

for( let week=1; week<=members; week++){

let memberCollecting = [" Abdul", " Binta", " Chinedu", " David", " Efe", " Fatima", " Grace", " Hassan", " Ibrahim", " Jumoke"][week-1];
console.log(` week ${week}${memberCollecting} Collected`);
totalPot=members* weeklyPayment;


}
console.log( `totalPot: ${totalPot}`);
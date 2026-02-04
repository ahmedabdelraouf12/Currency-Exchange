/*9) Currency Exchange
Currency exchange:
- Enter USD amount
- Rate: 1 USD = 48 EGP
- Apply 3% commission
Example: 200 USD → 200×48=9600 → -3% commission=9312*/

// amount USD

let usdAmount = +prompt("- Enter USD amount ");
console.log(`Amount USD Your Entered : ${usdAmount}`);

//RAte  = 48 for one USD
let egpAmount = usdAmount * 48;
console.log(`rate   : ${egpAmount}`);

let commission = egpAmount * 0.03;
let total = egpAmount - commission;

console.log(` amount after commission ${total} `);

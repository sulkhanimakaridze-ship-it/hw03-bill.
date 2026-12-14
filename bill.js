// meore davaleba ricxvebze 
const billText = "87"; // stringad ricxvi romelsac billtext numberit ricxvad vaqcev
const friends = 4;   // es oTkhi ukve numberia
const wallet = 25;

const bill = Number(billText) // 87 stringi gadaiqceva amis mere ukve numberad
const leftover = bill % friends;
const share = (bill - leftover) / friends;  //sul tanxas gamoklebuli naSti da gayofili megobrebis raodenobaze


console.log(`Bill: ${bill}. Friends: ${friends}`)
console.log(`Each friend pays: ${share}`)
console.log(`gadasaxdeli rchebaT: ${leftover}, amito ase saqme ar gamova.`)

const payEach = 22;
const totalPaid = payEach * friends;
const change = totalPaid - bill ;

console.log(`If each friend pays ${payEach}, we pay ${totalPaid} and gveCheba xurda ${change} lari or dolar ;)`)

const isEven = friends % 2 === 0;
const isBillEven = bill % 2 ===0;

console.log(`Even number of friends: ${isEven}`)
console.log(`Bill is even: ${isBillEven}`)

const canPay = wallet >= payEach && change >= 0;
console.log(`Titoeuls damoukideblad SeuZlia gadaixados Tavisi wili: ${canPay}`)

const allPay = wallet >= payEach && bill <= wallet;
console.log(`Titoeuls SeuZlia mTliani angariSis gadaxda: ${allPay}`)

console.log(Number("ten"))  // "ten" stringia da number brZaneba maSi ricxvs veranairad ver amoicnobs
console.log(Number("10"))   //"10" aq aTi gastringebuli ricxvia da number brZanebac amoicnobs
console.log(Number(10))
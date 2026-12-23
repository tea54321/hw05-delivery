// delivery.js - მიტანის საფასურის გამოსათვლელი პროგრამა
// წესები:
// 1. საბაზისო მიტანის ფასი: 5 ლარი
// 2. თუ მანძილი > 5 კმ, ყოველ დამატებით კმ-ზე ემატება 1 ლარი
// 3. თუ შეკვეთა >= 50 ლარი ან მომხმარებელი წევრია (isMember === true), მიტანა უფასოა (0 ლარი)

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseDeliveryFee = 5;
let deliveryFee = 0;

// decision
if (orderTotal >= 50 || isMember) {
  deliveryFee = 0;
} else {
  deliveryFee = baseDeliveryFee;
  if (distanceKm > 5) {
    deliveryFee += (distanceKm - 5) * 1;
  }
}

const finalTotal = orderTotal + deliveryFee;

// result
console.log(`=== შეკვეთის და მიტანის ინფორმაცია ===`);
console.log(`შეკვეთის ჯამი: ${orderTotal} ლარი`);
console.log(`მანძილი: ${distanceKm} კმ`);
console.log(`წევრობა: ${isMember ? "კი" : "არა"}`);
console.log(`მიტანის საფასური: ${deliveryFee} ლარი`);
console.log(`სულ გადასახდელი: ${finalTotal} ლარი`);
console.log(`======================================`);
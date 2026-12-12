// დავალება: ჩემი პროფილის მონაცემების შენახვა ცვლადებში  
const Name = "ბილონკა";
const Surname = "ბარკალაია";
let Age = 39;
const City = "ფოთი";
const Student = true;
let CompletedLectures = 2;
CompletedLectures = CompletedLectures + 1;
// პროფილის ბარათის აწყობა template literal-ის გამოყენებით
const profileCard = (`
    ==== პროფილის ბარათი ====
    სახელი: ${Name}
    გვარი: ${Surname}
    ასაკი: ${Age}
    ქალაქი: ${City}
    სტუდენტი: ${Student}
    დასრულებული ლექციები: ${CompletedLectures}
`)
console.log(profileCard);
console.log(typeof Name);
console.log(typeof Age);
console.log(typeof Student);
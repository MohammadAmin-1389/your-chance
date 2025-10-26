
let secretNumber = Math.floor(Math.random() * 1000);
let yourChance = document.getElementsByTagName("input")[0];

yourChance.addEventListener("blur", (e) => {
    let chance = Number(yourChance.value);

 if (chance < 0 || chance > 999) {
alert("😒😒😒😒من گفتم بین 0 تا999 😒😒😒😒");
    return;
 }

    
 if (chance === secretNumber) {
 alert("🎉🎉🎉🎉🎉🎉🎉خوژتیپ،خوژتیپ،خوژتیپ،خوژتیپ,خوژتیپ,خوژتیپ,خوژتیپ,خوژتیپ,خوژتیپ,خوژتیپ,خوژتیپ"); 
} else if (chance < secretNumber) {
    alert("برو بالاتر 🔼");
 } else {
alert("برو پایین‌تر 🔽");
    }

});
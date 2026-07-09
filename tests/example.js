var genderType = "female"
function printGender() {
    let color = "brown"
    if (genderType.startsWith("female")) {
        var age =30
        let color = "pink"
        console.log("color inside the block",color)

    }
    console.log("the color outside the block",age)

}
printGender();
console.log("Gender Type:", genderType);
genderType = "male";
console.log("Gender Type:", genderType);

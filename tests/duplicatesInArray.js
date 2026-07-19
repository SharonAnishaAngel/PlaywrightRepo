let num = [56, 78, 90, 23, 90, 76, 43, 56]
let dup_num = [];
for (let i=0; i<num.length;i++) {
    for (let j =i+1; j<num.length; j++) {
        if (num[i]=== num[j]) {
            dup_num.push(num[i]);       
        }
    }
}
console.log("The duplicate numbers are ", dup_num);


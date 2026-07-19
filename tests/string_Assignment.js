function str(s) {
    a = s.trim().split(" ");
    let b = a[a.length-1];
    let c = console.log("the length of the string", b , "is", b.length);

}
str("   fly me   to   the moon  ")
str("Hello World")

function isAnagram (str1, str2) {
    let a = str1.toLowerCase().split('').sort().join("");
   let b = str2.toLowerCase().split('').sort().join("");
    console.log(a === b);
}
isAnagram("listen", "silent");
isAnagram("hello", "world");
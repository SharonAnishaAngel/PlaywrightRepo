function launchBrowser(browserName) {
if (browserName == "chrome") {
    console.log("It is chrome")
}
else {
    console.log("It is not chrome")
}
}
launchBrowser("edge")

function runTests(testType) {

    switch (testType) {
    case "smoke":
    console.log("Smoke")
     break

    case "sanity":
    console.log("sanity")
    break

    case "regression":
    console.log("regression")
    break

    default:
    console.log("smoke")
    break

    }
}
runTests("sanity")
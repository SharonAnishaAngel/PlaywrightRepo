let browser = "chrome";
function checkBrowserVersion (callback) {
    function getBrowserVersion() {
        callback (browser) 
      //  setTimeout(getBrowserVersion, 2000);
    }
        setTimeout(getBrowserVersion, 2000);

}
function browserVersion (browser) {
    console.log("Browser version using callback: ", browser);
}
checkBrowserVersion(browserVersion)
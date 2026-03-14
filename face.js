const video = document.getElementById("video");

navigator.mediaDevices.getUserMedia({ video: true })
.then(function(stream) {
video.srcObject = stream;
})
.catch(function(err) {
console.log(err);
});

setTimeout(function(){

document.getElementById("status").innerText =
"Face detected - Access Granted";

setTimeout(function(){
window.location.href="/captcha";
},2000);

},5000);
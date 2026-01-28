function updateClock() {

var dateObject = new Date();

var hours = dateObject.getHours();   
var minutes = dateObject.getMinutes();
var seconds = dateObject.getSeconds();
var ampm = "AM";


if (hours == 0) {
 hours = 12;
 ampm = "AM";
}

else if (hours >= 1 && hours <= 11) {
 ampm = "AM";
}
    
else if (hours == 12) {
 ampm = "PM";
}

else {
 hours = hours - 12;
 ampm = "PM";
}

if (hours < 10) {
 hours = "0" + hours;
}

if (minutes < 10) {
 minutes = "0" + minutes;
}

if (seconds < 10) {
 seconds = "0" + seconds;
}

var days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
var months = [
'January','February','March','April','May','June',
'July','August','September','October','November','December'
];

var dayName = days[dateObject.getDay()];
var date = dateObject.getDate();
var month = months[dateObject.getMonth()];
var year = dateObject.getFullYear();

document.getElementById("hours").innerText = hours;
document.getElementById("minutes").innerText = minutes;
document.getElementById("seconds").innerText = seconds;
document.getElementById("ampm").innerText = ampm;

    document.getElementById("date").innerText =
        dayName + ", " + date + " " + month + " " + year;
}

setInterval(updateClock, 1000);


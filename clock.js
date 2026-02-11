const time = document.getElementById("time");
const date = document.getElementById("date");
const ampm = document.getElementById("ampm");

function updateClock() {
    let now = new Date();
    //time
    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0'); //to add leading zero if less than 10
    let seconds = String(now.getSeconds()).padStart(2, '0');
    
    if (is24HourFormat) {
    time.textContent = `${hours}:${minutes}:${seconds}`;
    }else{
        let hours2 = hours - 12;
        if(hours2 <= 0){
            hours2 = hours;
        }
        time.textContent = `${String(hours2).padStart(2, '0')}:${minutes}:${seconds} ${hours >= 12 ? 'PM' : 'AM'}`;
    }

    //date
    let year = now.getFullYear();
    let month = String(now.getMonth() + 1).padStart(2, '0'); //month starts from 0
    let day = String(now.getDate()).padStart(2, '0');
    date.textContent = `${day}/${month}/${year}`;
}

setInterval(updateClock, 1000);

let is24HourFormat = true;
const toggleFormatButton = document.getElementById("toggleFormat");

//Alarm setup
const hrs = document.getElementById("hours");
const mins = document.getElementById("minutes");

//generate options for hours and minutes
function updateAlarmDropdowns() {
    // Clear existing options
    hrs.innerHTML = "";
    mins.innerHTML = "";
    
    // Show/hide AM/PM selector based on format
    ampm.style.display = is24HourFormat ? "none" : "inline-block";
    
    if (!is24HourFormat) {
        for(let i = 1; i <= 12; i++) {
            let option = document.createElement("option");
            option.value = i.toString().padStart(2, "0");
            option.text = i.toString().padStart(2, "0");
            hrs.add(option);
        }
    } else {
        for(let i = 0; i < 24; i++) {
            let option = document.createElement("option");
            option.value = i.toString().padStart(2, "0");
            option.text = i.toString().padStart(2, "0");
            hrs.add(option);
        }
    }
    
    for(let i = 0; i < 60; i++) {
        let option = document.createElement("option");
        option.value = i.toString().padStart(2, "0");
        option.text = i.toString().padStart(2, "0");
        mins.add(option);
    }
}

// Initialize dropdowns
updateAlarmDropdowns();

toggleFormatButton.addEventListener("click", () => {
    is24HourFormat = !is24HourFormat;
    if (is24HourFormat) {
        toggleFormatButton.textContent = "Switch to 12-hour format";
    } else {
        toggleFormatButton.textContent = "Switch to 24-hour format";
    }

    updateClock();
    updateAlarmDropdowns();
});       

let alarmHour = null;
let alarmMinute = null;
let alarmSet = false;

function setAlarm() {
    const selHour = hrs.value;
    const selMinute = mins.value;
    const selAmPm = ampm.value;
    alarmHour = selHour;
    alarmMinute = selMinute;
    alarmSet = true;

    alert(`Alarm set for ${selHour}:${selMinute} ${selAmPm}`);
}
if (alarmSet && currentHour === alarmHour && currentMinute === alarmMinute) {
    alert("Alarm ringing!");
    ringAlarm();
}
function ringAlarm() {
    // You can add sound or visual effects here
    alert("Alarm ringing!");
    alarmSet = false; // Reset alarm after it rings
}

    

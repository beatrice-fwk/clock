const time = document.getElementById("time");
const date = document.getElementById("date");
const ampm = document.getElementById("ampm");
const timezoneSelect = document.getElementById("timezone-select");
const setTimeZoneBtn = document.getElementById("setTimeZoneBtn");
const resetTimeZoneBtn = document.getElementById("resetTimeZoneBtn");
const selectedTimezoneDisplay = document.getElementById("selectedTimezoneDisplay");

let selectedTimezone = "UTC";

setTimeZoneBtn.addEventListener("click", () => {
    selectedTimezone = timezoneSelect.value;
    selectedTimezoneDisplay.textContent = `Current Timezone: ${selectedTimezone}`;
    updateClock();
});

resetTimeZoneBtn.addEventListener("click", () => {
    selectedTimezone = "UTC";
    timezoneSelect.value = "UTC";
    selectedTimezoneDisplay.textContent = `Current Timezone: UTC`;
    updateClock();
});

function updateClock() {
    let now = new Date();
    // Convert to selected timezone
    let options = { timeZone: selectedTimezone, hour12: false };
    let locale = 'en-US';
    let timeString = now.toLocaleTimeString(locale, { ...options, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    let dateString = now.toLocaleDateString(locale, { ...options, year: 'numeric', month: '2-digit', day: '2-digit' });

    let [hours, minutes, seconds] = timeString.split(":");
    // Handle 12/24 hour format
    if (!is24HourFormat) {
        let hourNum = parseInt(hours);
        let ampmStr = hourNum >= 12 ? 'PM' : 'AM';
        hourNum = hourNum % 12;
        if (hourNum === 0) hourNum = 12;
        time.textContent = `${String(hourNum).padStart(2, '0')}:${minutes}:${seconds} ${ampmStr}`;
    } else {
        time.textContent = `${hours}:${minutes}:${seconds}`;
    }
    //date
    date.textContent = dateString;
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

//to store
let alarmHour = null;
let alarmMinute = null;
let alarmSet = false;

function setAlarm() {
    let selHour = hrs.value;
    const selMinute = mins.value;
    const selAmPm = ampm.value;
    alarmHour = parseInt(selHour); //selhr comes as a string from <select>
    alarmMinute = parseInt(selMinute);

     //Check if we are in 12-hour mode
    if (!is24HourFormat) {
        //Convert to 24-hour format
        if (selAmPm === "PM" && selHour !== 12) {
            selHour += 12; 
        } else if (selAmPm === "AM" && selHour === 12) {
            selHour = 0; 
        }
    }

    // Save the alarm
    alarmHour = selHour;
    alarmMinute = selMinute;
    alarmSet = true;

    alert(`Alarm set for ${hrs.value}:${mins.value} ${selAmPm}`);
}

function checkalarm(){
    if (!alarmSet) return; // No alarm set, skip check
    
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    
    
    if (alarmHour === currentHour && alarmMinute === currentMinute) {
        ringAlarm();
    }
    checkalarm(); // Check every minute
}

function ringAlarm() {
    let alarmsound = new Audio('alarm.mp3');
    alarmsound.play();
    // add sound or visual effects here
    alert("Alarm ringing!");
    alarmSet = false; // Reset alarm after it rings
}
setInterval(checkalarm, 1000);
    

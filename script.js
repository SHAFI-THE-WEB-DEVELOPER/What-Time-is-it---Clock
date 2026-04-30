// Wrap in an event listener to ensure the DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    let arrday = ["Sunday","Monday",'Tuesday', 'Wednesday','Thursday', "Friday", "Saturday"]
    let arrmonth =["JANUARY","FEBUARY","MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"]
    let arr = [];
    for (let i = 0; i <= 11; i++) {
        arr.push(i + 1);
    }
    
    let CLOCKHNUMBER = document.getElementById('number');
    let radius = 175
    // Check if the element exists before trying to append
    if (CLOCKHNUMBER) {
        arr.forEach((n, index) => {
            let angle = n*30
            const p = document.createElement("p");
            p.classList.add('num')
            p.id = `num${n}`
            p.textContent = n;
            p.style.position = 'absolute'
            p.style.top = '43%'
            p.style.left = '50%'
            p.style.transform = `
            rotate(${angle}deg)
            
            translate(-50%, -${radius}px)
            rotate(-${angle}deg)
            `
            CLOCKHNUMBER.appendChild(p);
            
        });
    } else {
        console.error("Element with ID 'number' not found.");
    }
    //CLOCK HAND MOVEMENTS
    
    
    //FOR SEC CLOCK HAND
    let sec = document.getElementById("sec");
    let min = document.getElementById('min');
    let hours = document.getElementById('hours');
setInterval(() => {
    const now = new Date(); // 🔥 update every tick

    let seconds = now.getSeconds();
    let minutes = now.getMinutes();
    let hour = now.getHours();
    let days = now.getDay();
    let secAngle = seconds * 6; // 360 / 60
    let minAngle = minutes * 6
    let hourAngle = hour * 30
    let date = now.getDate();
    let month = now.getMonth();
    let year = now.getFullYear()
    document.getElementById('day').innerText = arrday[days]
    document.getElementById('date').innerText = date
    document.getElementById('year').innerText = year
    document.getElementById('month').innerText = arrmonth[month]
    sec.style.transform = `rotate(${secAngle}deg)`;
    min.style.transform = `rotate(${minAngle}deg)`;
    hours.style.transform = `rotate(${hourAngle}deg)`
}, 1000);

});

   
let text = document.getElementById('svetafor-title');
let svetafor = document.getElementById('svetafor');
let redLight = document.querySelector('.light-red');
let yellowLight = document.querySelector('.light-yellow');
let greenLight = document.querySelector('.light-green');

text.style.textAlign = 'center';
text.style.marginBottom = '20px';
text.style.fontFamily = 'Arial, sans-serif';
text.style.color = "green";

svetafor.style.display = 'flex';
svetafor.style.flexDirection = 'column';
svetafor.style.alignItems = 'center';
svetafor.style.width = '200px';
svetafor.style.margin = '0 auto';
svetafor.style.padding = '20px';
svetafor.style.backgroundColor = 'black';
svetafor.style.borderRadius = '10px';

redLight.style.width = '150px';
redLight.style.height = '150px';
redLight.style.backgroundColor = 'gray';
redLight.style.borderRadius = '50%';
redLight.style.marginBottom = '15px';

yellowLight.style.width = '150px';
yellowLight.style.height = '150px';
yellowLight.style.backgroundColor = 'gray';
yellowLight.style.borderRadius = '50%';
yellowLight.style.marginBottom = '15px';

greenLight.style.width = '150px';
greenLight.style.height = '150px';
greenLight.style.backgroundColor = 'gray';
greenLight.style.borderRadius = '50%';
greenLight.style.marginBottom = '15px';

function RedLight() {
    redLight.style.backgroundColor = 'red';
    yellowLight.style.backgroundColor = 'gray';
    greenLight.style.backgroundColor = 'gray';
}

function YellowLight() {
    redLight.style.backgroundColor = 'gray';
    yellowLight.style.backgroundColor = 'yellow';
    greenLight.style.backgroundColor = 'gray';
}

function GreenLight() {
    redLight.style.backgroundColor = 'gray';
    yellowLight.style.backgroundColor = 'gray';
    greenLight.style.backgroundColor = 'green';
}   


setInterval(() => {
    setTimeout(RedLight, 0);
    setTimeout(YellowLight, 29000);
    setTimeout(GreenLight, 32000);
}, 60000);
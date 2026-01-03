const passwordOutput = document.querySelector('#passwordOutput');
const passwordContainer = document.getElementById('#passwordContainer');
const passwordSlot= document.querySelector('#passwordSlot');
const lengthInput = document.querySelector('#length');
const checkboxes = document.querySelectorAll('.checkboxes input[type="checkbox"]');
const generateBtn = document.querySelector('.generate');
const copyBtn = document.querySelector('.copy');

const lowercaseCb = "qwertyuiopasdfghjklzxcvbnm";
const uppercaseCb = "QWERTYUIOPASDFGHJKLZXCVBBNM";
const numbersCb = "1234567890";
const symbolsCb = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
const spinChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";


function animatePasswordSlot (finalPassword, length) {
    // show the slot, hide the real input
    passwordOutput.style.display = "none";
    passwordSlot.style.display = "block";

    //clear any old animation
    passwordSlot.innerHTML = "";

    // generating random line
    const lines = 20;
    for (let i = 0; i < lines; i++) {
        const line = document.createElement("div");
        line.className = "slot-line";

        let randomText = "";
        for (let j = 0; j < length; j++) {
            const randomChar = spinChars[Math.floor(Math.random() * spinChars.length)];
            randomText += randomChar;
        }
        line.textContent = randomText;
        passwordSlot.appendChild(line);
    }   


let currentTop = 0;
const lineHeight = 48;
const totalHeight = lines * lineHeight;
const duration = 1500; // total animation time in ms
const steps = 30;
const stepTime = 1000 / steps;
const totalSteps = Math.floor(duration / stepTime);

let step = 0;
const interval = setInterval (() => {
    step++;
    if (step >= totalSteps) {
        clearInterval(interval)
        passwordSlot.style.display = "none";
        passwordOutput.style.display = "block";
        passwordOutput.value = finalPassword;
        return;
    }
        // ease out for a slow own effect
    const progress = step / totalSteps
    const eased = 1 - Math.pow(1 - progress, 3) // easeout cubic
    currentTop = eased * (totalHeight - lineHeight);

    passwordSlot.scrollTop = currentTop;
}, stepTime);
}



function generatePassword(length, includeUppercase, includeNumbers, includeSymbols) {
    let chars = lowercaseCb;
    
    if (includeUppercase) {
        chars += uppercaseCb;
    }
    if (includeNumbers) {
        chars += numbersCb;
    }
    if (includeSymbols) {
        chars += symbolsCb;
    }
    if (chars.length === 0) {
        return
    }

    let password = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }
    return password;
}
       // Checkboxes options
       
        generateBtn.addEventListener('click', () => {
        const length = Number(lengthInput.value);
        const includeUppercase = checkboxes[0].checked;
        const includeNumbers = checkboxes[1].checked;
        const includeSymbols = checkboxes[2].checked;

        //generating the password :)
        const password = generatePassword(length, includeUppercase, includeNumbers, includeSymbols);
        passwordOutput.value = password; 
 
        if (password) {
            animatePasswordSlot(password, length)
        } else {
            passwordOutput.value = "Select at least one option";

        }
        
    
        });

        copyBtn.addEventListener('click', () => {
        if (!passwordOutput.value) return;
        navigator.clipboard.writeText(passwordOutput.value)
        .then(() => {
            alert('Password copied to clipboard!');
        })
        });
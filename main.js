const passwordOutput = document.querySelector('#passwordOutput');
const lengthInput = document.querySelector('#length');
const checkboxes = document.querySelectorAll('.checkboxes input[type="checkbox"]');
const generateBtn = document.querySelector('.generate');
const copyBtn = document.querySelector('.copy');

const lowercaseCb = "qwertyuiopasdfghjklzxcvbnm";
const uppercaseCb = "QWERTYUIOPASDFGHJKLZXCVBBNM";
const numbersCb = "1234567890";
const symbolsCb = "!@#$%^&*()_+~`|}{[]:;?><,./-=";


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
            passwordOutput.value = password;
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
        // Copy to clipboard

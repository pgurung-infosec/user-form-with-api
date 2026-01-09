const userForm = document.getElementById('userForm');
const emailInput = document.getElementById('email');
const nameInput = document.getElementById('name');
const emailError = document.getElementById('emailError');
const messageDisplay = document.getElementById('messageDisplay');

function validateEmail(email){
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
return emailRegex.test(email);
}
emailInput.addEventListener('input',() => {
    const email= emailInput.value.trim();
    if(email === ''){
        emailError.textContent = 'Email is required.';
    } else if (!validateEmail(email)){
        emailError.textContent= 'Invalid email address format.';
    }else {
        emailError.textContent = "";
    }
})

userForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const name= nameInput.value.trim();
    const email= emailInput.value.trim();
    const favouriteColor = document.getElementById ('favouriteColor').value;

    let isValid = true;

    if(name === ''){
        alert('Please enter your name');
        isValid = false;

    }
    if (!validateEmail(email)){
        emailError.textContent = 'Invalid email address format.';
        isValid = false;
    }else {
        emailError.textContent = '';
    }
    if(!isValid) {
        displayMessage({error: 'Form is invalid. Please fix the errors above.'});
        return;
    }

    try {
    const firstName = name.split(' ')[0];
    const apiURL = `https://api.genderize.io/?name=${encodeURIComponent(firstName)}`;

    const response = await fetch(apiURL);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data = await response.json();


    
        displayMessage({
            name: name,
            gender: data.gender || 'unknown',
            favouriteColor: favouriteColor
        });
    } catch (error) {
        console.error('Error fetching gender data:', error);
        displayMessage({
            error: 'Form submitted, but we could not determine gender due to API error.'
        });
    }

});
const displayMessage = (result) => {
        messageDisplay.innerHTML = '';
        messageDisplay.className = ''; 

        if (result.error) {
            messageDisplay.classList.add('error-state');
            messageDisplay.innerHTML = `
                <h2>❌ Submission Error</h2>
                <p>${result.error}</p>
            `;
            return;
        }

        const { name, gender, favouriteColor } = result;

        let genderText = 'an Individual';
        let genderIcon = '👤';
        
        if (gender === 'male') {
            genderText = 'a Gentleman';
            genderIcon = '👨';
        } else if (gender === 'female') {
            genderText = 'a Lady';
            genderIcon = '👩';
        }

        
        messageDisplay.style.backgroundColor = favouriteColor;
        
        const darkColors = ['blue', 'red', 'purple', 'green'];
        if (darkColors.includes(favouriteColor)) {
            messageDisplay.classList.add('dark-bg');
        }

        messageDisplay.innerHTML = `
            <h2>🎉 Hello, ${name}!</h2>
            <p>Your favorite color is ${favouriteColor.toUpperCase()}.</p>
            <p>Based on your name, we've guessed you are ${genderText} ${genderIcon}.</p>
        `;
    };



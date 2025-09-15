
const CompanyIcons = document.getElementById("CompanyIcons")

const icons = ["./images/Graduate Icons/3fish.png",
    "./images/Graduate Icons/airsoft.png",
    "./images/Graduate Icons/allot.svg",
    "./images/Graduate Icons/Amdocs.png",
    "./images/Graduate Icons/AT&T.png",
    "./images/Graduate Icons/Avg.jpg",
    "./images/Graduate Icons/Bambi synamic.png",
    "./images/Graduate Icons/Bank Poalim.jpg",
    "./images/Graduate Icons/Bezek.png",
    "./images/Graduate Icons/binat.png",
    "./images/Graduate Icons/cardlatch.png",
    "./images/Graduate Icons/checkPoint.png",
    "./images/Graduate Icons/cisco.jpg",
    "./images/Graduate Icons/clal.png",
    "./images/Graduate Icons/Commit system.png",
    "./images/Graduate Icons/Comverse.png",
    "./images/Graduate Icons/DevSense.png",
    "./images/Graduate Icons/DXC Technology.jpg",
    "./images/Graduate Icons/Ebay.jpg",
    "./images/Graduate Icons/Emc.png",
    "./images/Graduate Icons/EMET.png",
    "./images/Graduate Icons/FeildBit.png",
    "./images/Graduate Icons/Gini-Apps.png",
    "./images/Graduate Icons/Global Bit.png",
    "./images/Graduate Icons/Glv.png",
    "./images/Graduate Icons/hidden flights.webp",
    "./images/Graduate Icons/Hp.png",
    "./images/Graduate Icons/IAI.png",
    "./images/Graduate Icons/IBM.png",
    "./images/Graduate Icons/IDEOMOBILE.png",
    "./images/Graduate Icons/IDigital.jpg",
    "./images/Graduate Icons/Ig apps.png",
    "./images/Graduate Icons/INMANAGE.png",
    "./images/Graduate Icons/Intel.png",
    "./images/Graduate Icons/Intuition-Robotics.png",
    "./images/Graduate Icons/Iron Source.png",
    "./images/Graduate Icons/ISmYA.png",
    "./images/Graduate Icons/lemonade.png",
    "./images/Graduate Icons/Leumi.jpg",
    "./images/Graduate Icons/Linnovate.png",
    "./images/Graduate Icons/Live Person.webp",
    "./images/Graduate Icons/LogON.png",
    "./images/Graduate Icons/MalamTeam.png",
    "./images/Graduate Icons/Matrix.jpg",
    "./images/Graduate Icons/microsoft.jpg",
    "./images/Graduate Icons/Moblin.png",
    "./images/Graduate Icons/Ness.png",
    "./images/Graduate Icons/NgSoft.png",
    "./images/Graduate Icons/Nice.jpg",
    "./images/Graduate Icons/Omnitelecom.svg",
    "./images/Graduate Icons/Ono apps.png",
    "./images/Graduate Icons/orbotech.png",
    "./images/Graduate Icons/Pelephone.png",
    "./images/Graduate Icons/pocketlink.jpg",
    "./images/Graduate Icons/Qualitest.png",
    "./images/Graduate Icons/quickCode.png",
    "./images/Graduate Icons/round robin.png",
    "./images/Graduate Icons/round trip.png",
    "./images/Graduate Icons/SanDisk.png",
    "./images/Graduate Icons/Syte.svg",
    "./images/Graduate Icons/TestPro.png",
    "./images/Graduate Icons/Travelist.png",
    "./images/Graduate Icons/Via.png",
    "./images/Graduate Icons/whooplay.png",
    "./images/Graduate Icons/Wix.png",
    "./images/Graduate Icons/YaelGroup.png",
    "./images/Graduate Icons/Zigit.png",
    "./images/Graduate Icons/ZAP.png",
    "./images/Graduate Icons/Matrix.jpg",
    "./images/Graduate Icons/ZAP.png",
    "./images/Graduate Icons/Global Bit.png"
]

icons.forEach(iconPath => {
    const iconElement = document.createElement('img');
    iconElement.src = iconPath;
    iconElement.classList.add('graduate-icon');
    iconElement.alt = 'Graduate icon';
    CompanyIcons.appendChild(iconElement);
});


// Form

const allForm = document.querySelectorAll("form.contact, form.footer-contact , form.modal-contact")
function isValidateForm(formElement) {
    let isValid = true;
    const userNameInput = formElement.querySelector('input[type="text"]');
    const phoneNumberInput = formElement.querySelector('input[type="tel"]');
    const userEmailInput = formElement.querySelector('input[type="email"]');

    const userNamevalue = userNameInput.value.trim().toLowerCase();
    if (userNamevalue === '') {
        userNameInput.placeholder = '*נא להזין שם תקין';
        userNameInput.classList.add('error-placeholder');
        isValid = false;
    } else {
        userNameInput.placeholder = '';
        userNameInput.classList.remove('error-placeholder');
    }


    const phoneNumberValue = phoneNumberInput.value.trim();
    if (phoneNumberValue === '') {
        phoneNumberInput.placeholder = '*נא להזין מספר טלפון';
        phoneNumberInput.classList.add('error-placeholder');
        isValid = false;
    } else if (phoneNumberValue.length > 11) {
        phoneNumberInput.placeholder = '*נא להזין מספר טלפון תקין';
        phoneNumberInput.classList.add('error-placeholder');
        phoneNumberInput.value = '';
        isValid = false;
    } else {
        let isPhoneNumberIsDigit = true;
        for (let i = 0; i < phoneNumberValue.length; i++) {
            const char = phoneNumberValue[i];
            if ((char < '0' || char > '9') && char !== '-') {
                isPhoneNumberIsDigit = false;
                break;
            }
        }
        if (!isPhoneNumberIsDigit) {
            phoneNumberInput.placeholder = '*נא להזין מספר טלפון';
            phoneNumberInput.classList.add('error-placeholder');
            phoneNumberInput.value = '';
            isValid = false;
        } else {
            phoneNumberInput.placeholder = '';
            phoneNumberInput.classList.remove('error-placeholder');
        }
    }

    const emailValue = userEmailInput.value.trim();
    if (emailValue === '') {
        userEmailInput.placeholder = '*נא להזין כתובת מייל';
        userEmailInput.classList.add('error-placeholder');
        isValid = false;
    } else {
        const shtrudelIndex = emailValue.indexOf('@');
        const lastShtrudelIndex = emailValue.lastIndexOf('@');
        const dotIndex = emailValue.indexOf('.', shtrudelIndex);

        if (shtrudelIndex === -1 || shtrudelIndex !== lastShtrudelIndex || dotIndex === -1 || dotIndex < shtrudelIndex + 2) {
            userEmailInput.placeholder = '*נא להזין כתובת מייל';
            userEmailInput.classList.add('error-placeholder');
            userEmailInput.value = '';
            isValid = false;
        } else {
            const endOfMail = emailValue.substring(dotIndex).toLowerCase();
            if (endOfMail !== '.com' && endOfMail !== '.co.il') {
                userEmailInput.value = '';
                userEmailInput.placeholder = '*נא להזין כתובת מייל';
                userEmailInput.classList.add('error-placeholder');
                isValid = false;
            } else {
                userEmailInput.placeholder = '';
                userEmailInput.classList.remove('error-placeholder');
            }
        }
    }

    return isValid;
}
allForm.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const isFormValid = isValidateForm(form);

        if (isFormValid) {
            alert('הטופס נשלח בהצלחה!');
            userNameInput.value = '';
            phoneNumberInput.value = '';
            userEmailInput.value = ''
        }
    });

})

// Modal
const modal = document.getElementById("modal")
const closeModal = document.getElementById("closeModal");
setTimeout(() => {
    modal.classList.add('visible');
}, 500)

closeModal.addEventListener('click', () => {
    modal.classList.add('closeModal')

    setTimeout(() => {
        modal.classList.remove('visible', 'closeModal');

    }, 1000)
})


// hamurger nav modal

/*toggle is an action that changes between two possible states.
 Typically, this action changes a state from on to off or from open to close,*/
const hamburgerButton = document.querySelector('.hamburgerButton');
const mainNavModal = document.querySelector('.main-Nav-modal');
const carrerLink = document.querySelector('.main-Nav-modal .carrer-nav');
const carrerUlMobile = document.querySelector('.carrer-modal-ul-mobile');

hamburgerButton.addEventListener('click', () => {
    hamburgerButton.classList.toggle('open');
    mainNavModal.classList.toggle('open');

    if (!mainNavModal.classList.contains('open')) {
        carrerUlMobile.classList.remove('open');
    }
});

carrerLink.addEventListener('click', () => {
    carrerUlMobile.classList.toggle('open');
});
const howItsWorkResponsive = document.querySelectorAll('.responsive')

howItsWorkResponsive.forEach(e => {
    e.addEventListener('click', () => {
        const textContent = e.nextElementSibling;
        e.classList.toggle('open');
        textContent.classList.toggle('open')
    })
})

const questionList = document.querySelectorAll('.question');

questionList.forEach(e => {
    e.addEventListener('click', () => {
        e.classList.toggle('open');
        textContent.classList.toggle('open')
    })
})
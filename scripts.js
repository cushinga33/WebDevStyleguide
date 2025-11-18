//Constants
let currentCard = 0;
const impactCardHeaders = [
    'Card Title 1',
    'Card Title 2',
    'Card Title 3'
]

const impactCardParagraphs = [
    'This is a description for card 1. It provides more details about the content of the card.',
    'This is a description for card 2. It provides more details about the content of the card.',
    'This is a description for card 3. It provides more details about the content of the card.'
]

const impactImages = [
    'images/globe.png',
    'image2.jpg',
    'image3.jpg'
]

//DOM Elements
const impactCard1 = document.getElementById('impactCard1');
const impactCard2 = document.getElementById('impactCard2');
const cardTitle1 = document.getElementById('cardTitle1');
const cardParagraph1 = document.getElementById('cardParagraph1');
const cardImage1 = document.getElementById('cardImage1');
const cardTitle2 = document.getElementById('cardTitle2');
const cardParagraph2 = document.getElementById('cardParagraph2');
const cardImage2 = document.getElementById('cardImage2');
const nextCardButton = document.getElementById('nextCard');
const prevCardButton = document.getElementById('prevCard');


//Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    setImpactCardContent();
});

nextCardButton.addEventListener('click', () => {
    incrementCard();
    moveCardNext();

});

prevCardButton.addEventListener('click', () => {
    decrementCard();
    moveCardBack();
});


//Functions
function setImpactCardContent() {
    //Update Card 1 Content
    cardTitle1.textContent = impactCardHeaders[currentCard];
    cardParagraph1.textContent = impactCardParagraphs[currentCard];
    cardImage1.src = impactImages[currentCard];

    //Update Card 2 Content
    cardTitle2.textContent = impactCardHeaders[(currentCard + 1) % 3];
    cardParagraph2.textContent = impactCardParagraphs[(currentCard + 1) % 3];
    cardImage2.src = impactImages[(currentCard + 1) % 3];

}

function incrementCard() {
    if (currentCard == 2) {
        currentCard = 0;
    } else {
        currentCard += 1;
    }
}

function decrementCard() {
    if (currentCard == 0) {
        currentCard = 2;
    } else {
        currentCard -= 1;
    }
}

function moveCardNext() {
    impactCard1.style.animation = 'moveCard1 .5s forwards ease';
    impactCard2.style.animation = 'moveCard2 .5s forwards ease';
    setTimeout(() => {
        setImpactCardContent();
        impactCard1.style.animation = '';
        impactCard2.style.animation = '';
    }, 500);
}

function moveCardBack() {
    cardTitle2.textContent = impactCardHeaders[currentCard];
    cardParagraph2.textContent = impactCardParagraphs[currentCard];
    cardImage2.src = impactImages[currentCard];
    impactCard1.style.animation = 'moveCard1Back .5s forwards ease';
    impactCard2.style.animation = 'moveCard2Back .5s forwards ease';
    setTimeout(() => {
        setImpactCardContent();
        impactCard1.style.animation = '';
        impactCard2.style.animation = '';
    }, 500);
}
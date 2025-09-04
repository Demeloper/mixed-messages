const setups = [
    "At the bar", 
    "In a library", 
    "During a job interview", 
    "On a spaceship",
    "Inside a classroom" 
];
const characters = [
    "a programmer", 
    "a cat", 
    "an alien", 
    "a robot", 
    "a dad"
];
const punchlines = [
    "orders a byte to drink.", 
    "starts debugging the menu.",
    "asks if Earth has Wi-Fi.",
    "teaches the kids binary.",
    "says: 'I'm paws-itively cofused!'"
];

const getRandomItem = (array) => {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
};

const randomSetup = getRandomItem(setups); 
const randomCharacter = getRandomItem(characters);
const randomPunchline = getRandomItem(punchlines); 


const joke = `${randomSetup}, ${randomCharacter} ${randomPunchline}`;
console.log(joke); 

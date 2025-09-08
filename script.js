const sounds = {
    'a': 'sounds/crash.mp3', 
    's': 'sounds/kick-bass.mp3',
    'd': 'sounds/snare.mp3',
    'f': 'sounds/tom-1.mp3',
    'g': 'sounds/tom-2.mp3',
    'h': 'sounds/tom-3.mp3',
    'j': 'sounds/tom-4.mp3',
    
};

document.addEventListener('keydown', function(event) {
    const key = event.key.toLowerCase();
    if (sounds[key]) {
        playSound(key);
    }
});

function playSound(key) {
    const audio = new Audio(sounds[key]);
    audio.play();
}
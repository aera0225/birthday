const wishButton = document.getElementById("wishButton");
const wishText = document.getElementById("wishText");

const wishes = [
  "HAPPY BIRTHDAYY SAL٩(๛ ˘ ³˘)۶",
  "Soooo,  you know I owe that leo thing. The best thing happened from it is you, more like the only good thing. I'm so so happy that I got to know you.",
  "Those deep questions, the long talks, thoughtful answers takes a big place in my heart Sal. I was never so open with a human being before. No one or  nowhere ever felt safe to talk my heart out.",
  "So Thankyou for being my emotional comfort zone, thankyou for listening and answering to all my nonsense over thinking, thankyou for being w me when I get disconnected easily, thankyou for teaching me many many things, thankyou for being my friend and thankyou for being born ❤️🖇",
  "I hope we'll get to be friends for years and years until you're a grandpa (･´з`･)",
  "Let's help each other find the small missing pieces we don't notice ourselves and celebrate many birthdays together ^^",
  "I'm wishing for your smile to never fade too, Shine brighter queen✨😘",
  "Soo yeah Happy Birthday To Us 🌙",
  "I stayed up to wish you cause if I slept I definitely won't wake up at 4.30😭 then Hapi bday bud!! I'm gonna sleep now, wishing you the happiest birthday ever🤓❤️",
  "love you goodnight 😭",
  "MMMWAH!!! *kisskisskiss*"
];

// Keep track of which wish to show next
let currentIndex = 0;

// Function to show confetti
function launchConfetti() {
  const duration = 2 * 1000; // 2 seconds
  const end = Date.now() + duration;
  (function frame() {
    confetti({
      particleCount: 6,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
    });
    confetti({
      particleCount: 6,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

wishButton.addEventListener("click", () => {
  // Show the current wish
  wishText.textContent = wishes[currentIndex];
  wishText.classList.remove("hidden");
  launchConfetti();

  // Move to the next wish, loop back to start if at the end
  currentIndex = (currentIndex + 1) % wishes.length;
});
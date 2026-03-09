let compliments = [
    "You're not just good, you're DANGEROUSLY talented 🔥",
    "Your potential is ILLEGAL in 3 countries ⚡",
    "You're so smart, you make quantum physics jealous 🧠",
    "Your coding skills? CHEF'S KISS 👨‍🍳",
    "You're basically a human cheat code 🎮",
    "Your brain runs on premium fuel ⛽",
    "You're the plot twist nobody saw coming 🎬",
    "Your vibe? IMMACULATE ✨"
]

complimentText = document.getElementById("compliment");
newComplimentButton = document.getElementById("new-compliment");

newComplimentButton.addEventListener("click", () => {
    let randomIndex;
    randomIndex = Math.floor(Math.random() * compliments.length);
    complimentText.innerHTML = compliments[randomIndex];
})

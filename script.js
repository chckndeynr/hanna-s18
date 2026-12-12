
const cakeScreen = document.getElementById("cakeScreen");
const flowerScreen = document.getElementById("flowerScreen");
const mainContent = document.getElementById("mainContent");

const wishButton = document.getElementById("wishButton");
const enterButton = document.getElementById("enterButton");

const flowerContainer = document.getElementById("flowerContainer");
const music = document.getElementById("backgroundMusic");

const flowers = ["💐", "🌻", "🌷", "🪷"];

let flowerTimeout;

function createFlowers() {
    flowerContainer.innerHTML = "";

    for (let i = 0; i < 150; i++) {
        const flower = document.createElement("span");

        flower.classList.add("flower");
        flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];

        flower.style.setProperty("--x", Math.random() * 100 + "%");
        flower.style.setProperty("--size", (16 + Math.random() * 18) + "px");
        flower.style.setProperty("--duration", (4 + Math.random() * 2) + "s");
        flower.style.setProperty("--delay", (Math.random() * 1.5) + "s");

        flowerContainer.appendChild(flower);
    }
}

wishButton.addEventListener("click", () => {
    music.play().catch(error => {
        console.log("Music playback was blocked:", error);
    });

    cakeScreen.classList.add("hide");
    flowerScreen.classList.add("active");

    createFlowers();

    enterButton.disabled = true;

    clearTimeout(flowerTimeout);

    flowerTimeout = setTimeout(() => {
        enterButton.disabled = false;
    }, 5500);
});

enterButton.addEventListener("click", () => {
    if (enterButton.disabled) return;

    flowerScreen.classList.remove("active");

    setTimeout(() => {
        flowerScreen.style.display = "none";
        mainContent.style.display = "block";

        requestAnimationFrame(() => {
            mainContent.classList.add("show");
        });

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });
    }, 800);
});

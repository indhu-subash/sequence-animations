function animate(element, className) {
    return new Promise((resolve) => {
        element.classList.add(className);

        element.addEventListener(
            "transitionend",
            () => resolve(),
            { once: true }
        );
    });
}

async function runAnimations() {
    await animate(document.getElementById("box1"), "move");
    await animate(document.getElementById("box2"), "rotate");
    await animate(document.getElementById("box3"), "fade");

    document.getElementById("status").textContent =
        "✅ All animations completed!";
}

runAnimations();
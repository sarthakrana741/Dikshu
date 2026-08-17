function startStory() {

    const hero = document.getElementById("hero");
    const story = document.getElementById("story");

    hero.classList.add("fade-out");

    setTimeout(() => {

        hero.style.display = "none";

        story.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 800);
}


function finishStory() {

    const button = document.querySelector(".finish-btn");

    button.innerHTML = "♡";

    button.disabled = true;

    document.body.classList.add("finished");

}
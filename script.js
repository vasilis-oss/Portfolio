
// STICKY NAVBAR 
const headerEl = document.querySelector("header");

if (headerEl) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 0) {
      headerEl.classList.add("sticky");
    } else {
      headerEl.classList.remove("sticky");
    }
  });
}


// AUTO TEXT EFFECT
const containerEl = document.querySelector(".conatiner-effect");

const careers = ["Vasilis Dimitriou", "Web Developer" ];

let careerIndex = 0;
let characterIndex = 0;

if (containerEl) {
  updateText();
}

function updateText() {
  if (!containerEl) return;

  const currentText = careers[careerIndex];
  characterIndex++;

  containerEl.innerHTML = `
    <h2> Hello I'm </h2>
    <h2> ${currentText.slice(0, characterIndex)}</h2>
  `;

  if (characterIndex === currentText.length) {
    careerIndex = (careerIndex + 1) % careers.length;
    characterIndex = 0;
  }

  setTimeout(updateText, 400);
}




// PROFILE STATICS
const countersEl = document.querySelectorAll(".counter");

countersEl.forEach((counterEl) => {
  counterEl.innerText = "0";
  incrementCounter();
  function incrementCounter() {
    let currentNum = +counterEl.innerText;
    const dataCeil = counterEl.getAttribute("data-ceil");
    const increment = dataCeil / 15;
    currentNum = Math.ceil(currentNum + increment);

    if (currentNum < dataCeil) {
      counterEl.innerText = currentNum;
      setTimeout(incrementCounter, 50);
    } else {
      counterEl.innerText = dataCeil;
    }
  }
});




// BUTTON RIPPLE EFFECT 
const btnE1 = document.querySelector(".btn")

btnE1.addEventListener("mouseover", (event) => {
  const x = event.pageX - btnE1.offsetLeft;
  const y = event.pageY - btnE1.offsetTop;

  btnE1.computedStyleMap.setProperty("--xPos", x  +"px");
  btnE1.computedStyleMap.setProperty("--yPos", y  +"px");


});


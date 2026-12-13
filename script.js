const reasons = [
  {
    title: "you inspire me to do better always.",
    message: "even the sheer thought of you being dissapointed in me makes me want to be better. you make me want to be a better person and zane i have become a better person cause of you <3 "
  },
  {
    title: "You can make me laugh at the worst of times.",
    message: "even while im gooning or crying you can make me laugh and smile. you have a way of making me feel better even when i feel like the world is crushing me "
  },
  {
    title: "You are the most beautiful person i have ever met.",
    message: "i dont just mean physically(but omg eveyrhting about you is drool), but your soul and heart are the most beautiful things i have ever seen. you are a beautiful person inside and out and i love you for it "
  },
  {
    title: "You make being myself feel easy.",
    message: "With you, I never have to hide how i am. I get to show up as I am and somehow feel even more loved for it."
  },
  {
    title: "You notice the beautiful small details.",
    message: "You always manage to find something wonderful in the simplest moments. It's one of the things I love most about you."
  },
  {
    title: "when you do something you love, you do it with your whole heart.",
    message: "and im so glad that i get to be a part of that. you put your whole heart into everything you do and it makes me so happy to see you happy "
  },
  {
    title: "Your my everything and i love you more than anything in this world.",
    message: "It is not a static feeling i cant even find the words for, but the feeling of turning toward you and knowing I am exactly where I want to be."
  },
  {
    title: "Your perserverance is inspiring.",
    message: "I love the way you keep going, even you feel like breaking. You are braver and stronger than you give yourself credit for."
  },
  {
    title: "You make the future feel bright.",
    message: "Not because we know exactly what will happen but because I get to imagine it with you in it."
  },
  {
    title: "You are you!",
    message: "i love everything about you cause zane you are the most unique beautiful girl ever"
  },
  {
    title: "Your willingness to change for me ",
    message: " your determination to make me happy and to make our relationship better is one of the most beautiful things about you. you are willing to change for me and i love you for it "
  },
  {
    title: "You bring calm to my uncalm life",
    message: "You fix everything always. Sometimes just getting a text from you makes everything stop choking me "
  },
  {
    title: "im your dirtyyyyy biiiiiiiiiird",
    message: "dirty biiiiiiiiiird get down on the floor selfish little whore spread your-"
  },
  {
    title: "You believe when i can't.",
    message: "believe in the me who believes in you!"
  },
  {
    title: "You make time speed upp.",
    message: "When it is just us, the clock seems to speed up. I wish I could keep a few of those moments in my pocket."
  },
  {
    title: "You make me want to be more thoughtful.",
    message: "Loving you makes me want to be more thoughtful and be a better bf for you!"
  },
  {
    title: "You are a safe place for my truth.",
    message: "I can bring you the odd kinks, the big hopes, the worries. Thank you for making honesty feel welcome."
  },
  {
    title: "Your happiness is mine",
    message: "When something delights you rehgardless of how i feel i also feel it."
  },
  {
    title: "You make even the most mundane things special.",
    message: "the most regular thiings that we do together stays in my mind like glue ."
  },
  {
    title: "You keep choosing to fight.",
    message: "Even after long days, you still find reasons to be curious. That spark in you reminds me that there is always more to discover."
  },
  {
    title: "You are so easy to root for.",
    message: "I love watching you become more yourself — reaching, learning, trying again. Every version of your becoming makes me proud."
  },
  {
    title: "You make the hard things lighter.",
    message: "Not by pretending they are easy, but by facing them with me. Your hand in mine changes how heavy a day can feel."
  },
  {
    title: "You are beautiful in the in-between.",
    message: "Not only in the dressed-up, picture-perfect moments. Especially in the sleepy, unguarded, completely-you ones."
  },
  {
    title: "Your heart has room for so much.",
    message: "For people, for ideas, for second chances, for the things that matter. I love how much care you carry into the world."
  },
  {
    title: "You make me feel lucky, not just loved.",
    message: "There is a difference. I know what a gift it is to get to know you, to laugh with you, to call you mine."
  },
  {
    title: "You turn little rituals into treasures.",
    message: "The familiar things we do together are never just routine to me. They are tiny promises, made again and again."
  },
  {
    title: "You are gentle with my growing edges.",
    message: "You give me room to learn, to get things wrong, to do better. Your patience makes me want to meet it with care."
  },
  {
    title: "You make every story better.",
    message: "The day gets funnier when I tell you about it. The good news gets brighter. Even the strange bits become ours."
  },
  {
    title: "You look for the good in people.",
    message: "You meet others with generosity, but never lose your sense of what matters. I admire the balance of your heart."
  },
  {
    title: "You make me feel understood.",
    message: "Sometimes it is a look, sometimes a question, sometimes the way you simply stay. You have a gift for meeting me where I am."
  },
  {
    title: "Your dreams deserve all the room.",
    message: "I love how your mind reaches toward what could be. I hope you always know I will be right here, cheering you on."
  },
  {
    title: "You have a magic all your own.",
    message: "It is in the way you move through a day, the way your mind works, the way you make people feel. There is no one else like you."
  },
  {
    title: "You make distance feel smaller.",
    message: "A message from you can cross any miles between us. Somehow, a few words from your world bring you right into mine."
  },
  {
    title: "You make me laugh at myself.",
    message: "You can turn one of my ridiculous moments into a story we both love. I adore how much fun we find in being human together."
  },
  {
    title: "You are a beautiful kind of constant.",
    message: "Life changes its scenery all the time. How lucky I am that through it all, I get to keep finding you."
  },
  {
    title: "You make love feel like a verb.",
    message: "In the check-ins, the thoughtful touches, the showing up. You remind me that love is not only something we feel — it is something we make."
  },
  {
    title: "You are my favourite plot twist.",
    message: "Of all the ways I thought life might surprise me, none of them could have prepared me for how lovely it would be to find you."
  },
  {
    title: "You make gratitude feel endless.",
    message: "I could start with a thousand little things and still be here at the end of the night, thinking of one more."
  },
  {
    title: "You are loved in every version.",
    message: "The dazzling you, the tired you, the still-figuring-it-out you. There is no version of you I would trade for another."
  },
  {
    title: "You are my favourite place to return to.",
    message: "At the end of every long day, every bright adventure, every ordinary Tuesday — my heart knows the way back to you."
  },
  {
    title: "Out of all these stars, it is still you.",
    message: "The brightest thing in this whole little universe was never the sky. It was always the person I made it for."
  },
  {
    title: "Zane, you are the reason I made this universe.",
    message: "One star could never hold all the reasons. Forty-two could not either. So here is the truest one, Zane: I love you more than all the ways I know how to say it."
  }
];

const palette = ["#f3bfd8", "#e7c7ff", "#b8c9ff", "#f7d8a1", "#f3aeca"];
const starField = document.querySelector("#star-field");
const universe = document.querySelector("#universe");
const discoveredCount = document.querySelector("#discovered-count");
const totalCount = document.querySelector("#total-count");
const messageLayer = document.querySelector("#message-layer");
const surpriseLayer = document.querySelector("#surprise-layer");
const messageTitle = document.querySelector("#message-title");
const messageBody = document.querySelector("#message-body");
const cardProgress = document.querySelector("#card-progress");
const nextButton = document.querySelector("#next-message");
const closeMessageButton = document.querySelector("#close-message");
const soundToggle = document.querySelector("#sound-toggle");
const soundLabel = document.querySelector("#sound-label");
const song = document.querySelector("#song");

const stars = [];
const discovered = new Set();
let activeStar = null;
let returnFocus = null;
let surpriseShown = false;
let shootingTimer = null;

totalCount.textContent = String(reasons.length);

function createDust() {
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < 84; index += 1) {
    const particle = document.createElement("span");
    const size = index % 11 === 0 ? 2 : 1;
    particle.className = "dust-particle";
    particle.style.left = `${(index * 47.17 + 3) % 100}%`;
    particle.style.top = `${(index * 71.31 + 9) % 100}%`;
    particle.style.setProperty("--size", `${size}px`);
    particle.style.setProperty("--opacity", `${0.18 + ((index * 19) % 62) / 100}`);
    particle.style.setProperty("--duration", `${5 + (index % 8) * 1.1}s`);
    particle.style.setProperty("--delay", `${-((index * 7) % 13)}s`);
    particle.style.setProperty("--drift-x", `${((index * 13) % 21) - 10}px`);
    particle.style.setProperty("--drift-y", `${((index * 17) % 25) - 12}px`);
    particle.style.setProperty("--color", palette[index % palette.length]);
    fragment.append(particle);
  }
  document.querySelector("#dust").append(fragment);
}

function starPosition(index) {
  if (index === reasons.length - 1) return { x: 50, y: 50 };
  const angle = index * 2.399963;
  const radius = 0.32 + Math.sqrt((index + 1) / (reasons.length - 1)) * 0.68;
  const soundClearance = window.matchMedia("(max-width: 640px)").matches ? 120 : 90;
  const verticalSpread = Math.max(12, Math.min(30, 50 - (soundClearance / window.innerHeight) * 100));
  return {
    x: 50 + Math.cos(angle) * radius * 43,
    y: 50 + Math.sin(angle) * radius * verticalSpread
  };
}

function positionStars() {
  stars.forEach((star, index) => {
    const { x, y } = starPosition(index);
    star.style.setProperty("--x", `${x}%`);
    star.style.setProperty("--y", `${y}%`);
  });
}

function createStars() {
  const fragment = document.createDocumentFragment();
  reasons.forEach((reason, index) => {
    const { x, y } = starPosition(index);
    const isCenter = index === reasons.length - 1;
    const star = document.createElement("button");
    star.type = "button";
    star.className = isCenter ? "star is-center" : "star";
    star.style.setProperty("--x", `${x}%`);
    star.style.setProperty("--y", `${y}%`);
    star.style.setProperty("--size", isCenter ? "40px" : `${8 + ((index * 7) % 9)}px`);
    star.style.setProperty("--glow", isCenter ? "32px" : `${8 + ((index * 3) % 10)}px`);
    star.style.setProperty("--pulse", `${1.8 + (index % 6) * 0.38}s`);
    star.style.setProperty("--delay", `${-((index * 5) % 21) / 10}s`);
    star.style.setProperty("--color", isCenter ? "#fff" : palette[(index * 3) % palette.length]);
    star.setAttribute("aria-label", `Discover reason ${index + 1}: ${reason.title}`);
    star.innerHTML = `<span class="star-label">${isCenter ? "the heart of it all" : "a little reason"}</span>`;
    star.addEventListener("click", () => openMessage(index));
    stars.push(star);
    fragment.append(star);
  });
  starField.append(fragment);
}

function updateCounter() {
  discoveredCount.textContent = String(discovered.size);
  stars.forEach((star, index) => {
    star.classList.toggle("is-discovered", discovered.has(index));
  });
}

function zoomToStar(index) {
  const rect = stars[index].getBoundingClientRect();
  const dx = window.innerWidth / 2 - (rect.left + rect.width / 2);
  const dy = window.innerHeight / 2 - (rect.top + rect.height / 2);
  starField.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.16)`;
  starField.classList.add("is-zooming");
}

function showMessage(index, shouldFocusClose = true) {
  activeStar = index;
  discovered.add(index);
  updateCounter();
  zoomToStar(index);
  messageTitle.textContent = reasons[index].title;
  messageBody.textContent = reasons[index].message;
  cardProgress.textContent = `${String(discovered.size).padStart(2, "0")}  /  ${String(reasons.length).padStart(2, "0")} STARS`;
  const hasNext = discovered.size < reasons.length;
  nextButton.hidden = !hasNext;
  nextButton.disabled = !hasNext;
  messageLayer.classList.add("is-open");
  messageLayer.setAttribute("aria-hidden", "false");
  if (shouldFocusClose) {
    window.setTimeout(() => closeMessageButton.focus(), 120);
  }
}

function openMessage(index) {
  if (messageLayer.classList.contains("is-open")) return;
  returnFocus = stars[index];
  showMessage(index);
}

function closeMessage() {
  if (!messageLayer.classList.contains("is-open")) return;
  messageLayer.classList.remove("is-open");
  messageLayer.setAttribute("aria-hidden", "true");
  starField.classList.remove("is-zooming");
  starField.style.transform = "";
  if (returnFocus && document.contains(returnFocus)) returnFocus.focus({ preventScroll: true });

  if (discovered.size === reasons.length && !surpriseShown) {
    surpriseShown = true;
    window.setTimeout(() => {
      surpriseLayer.classList.add("is-open");
      surpriseLayer.setAttribute("aria-hidden", "false");
      document.querySelector("#close-surprise").focus();
    }, 420);
  }
}

function findNextUndiscovered() {
  for (let offset = 1; offset <= reasons.length; offset += 1) {
    const candidate = (activeStar + offset) % reasons.length;
    if (!discovered.has(candidate)) return candidate;
  }
  return -1;
}

async function toggleAmbience() {
  if (song.paused || song.error) {
    try {
      await song.play();
    } catch (error) {
      soundLabel.textContent = "Unable to play the song";
      soundToggle.setAttribute("aria-pressed", "false");
      return;
    }
  } else {
    song.pause();
  }
}

function updateSongButton() {
  const isPlaying = !song.paused && !song.error;
  soundToggle.setAttribute("aria-pressed", String(isPlaying));
  soundLabel.textContent = song.error
    ? "Unable to play the song"
    : isPlaying ? "Sound on · tap to pause" : "Sound off · tap to listen";
}

song.addEventListener("playing", updateSongButton);
song.addEventListener("pause", updateSongButton);
song.addEventListener("ended", updateSongButton);
song.addEventListener("error", updateSongButton);

function scheduleShootingStar() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const shootingStar = document.querySelector("#shooting-star");
  const launch = () => {
    shootingStar.style.top = `${Math.floor(Math.random() * 18) - 7}%`;
    shootingStar.style.left = `${Math.floor(Math.random() * 40) - 20}%`;
    shootingStar.classList.remove("is-shooting");
    void shootingStar.offsetWidth;
    shootingStar.classList.add("is-shooting");
    shootingTimer = window.setTimeout(launch, 8500 + Math.random() * 8500);
  };
  shootingTimer = window.setTimeout(launch, 4500);
}

function closeSurprise() {
  surpriseLayer.classList.remove("is-open");
  surpriseLayer.setAttribute("aria-hidden", "true");
  const centerStar = stars[reasons.length - 1];
  centerStar.focus({ preventScroll: true });
}

document.querySelector("#explore-button").addEventListener("click", () => {
  universe.classList.add("is-entered");
  window.setTimeout(() => stars[reasons.length - 1].focus({ preventScroll: true }), 900);
});

document.querySelector("#backdrop").addEventListener("click", closeMessage);
closeMessageButton.addEventListener("click", closeMessage);
nextButton.addEventListener("click", () => {
  nextButton.classList.remove("is-wiggling");
  void nextButton.offsetWidth;
  nextButton.classList.add("is-wiggling");
  const nextIndex = findNextUndiscovered();
  if (nextIndex !== -1) showMessage(nextIndex);
});
document.querySelector("#close-surprise").addEventListener("click", closeSurprise);
soundToggle.addEventListener("click", toggleAmbience);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (surpriseLayer.classList.contains("is-open")) closeSurprise();
    else closeMessage();
  }
});

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  window.addEventListener("pointermove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;
    universe.style.setProperty("--parallax-x", `${x}px`);
    universe.style.setProperty("--parallax-y", `${y}px`);
  }, { passive: true });
}

createDust();
createStars();
window.addEventListener("resize", positionStars, { passive: true });
updateCounter();
scheduleShootingStar();

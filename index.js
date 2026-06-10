const jokeSetup = document.querySelector(".content__setup");
const jokePunchline = document.querySelector(".content__punchline");

const nextButton = document.querySelector(".next-btn");
const previousButton = document.querySelector(".previous-btn");

const currentQuantity = document.querySelector(".current-quantity");
const totalQuantity = document.querySelector(".total-quantity");

const loading = document.querySelector(".loading");
const content = document.querySelector(".content");

const jokesHistory = [];
let currentIndex = -1;

function search() {
  return fetch("https://official-joke-api.appspot.com/jokes/random").then(
    (res) => {
      if (res.ok) {
        return res.json();
      }

      return Promise.reject("Ошибка загрузки данных");
    },
  );
}

function renderLoading(isLoading) {
  if (isLoading) {
    loading.classList.add("loading_visible");
    content.classList.add("content_hidden");
    nextButton.classList.add("next-btn_disabled");
    nextButton.disabled = true;
  } else {
    loading.classList.remove("loading_visible");
    content.classList.remove("content_hidden");
    nextButton.classList.remove("next-btn_disabled");
    nextButton.disabled = false;
  }
}

function renderJoke(joke) {
  jokeSetup.textContent = joke.setup;
  jokePunchline.textContent = joke.punchline;
  currentQuantity.textContent = currentIndex + 1;
  totalQuantity.textContent = jokesHistory.length;
}

function getNewJoke() {
  renderLoading(true);
  search()
    .then((joke) => {
      jokesHistory.push(joke);
      currentIndex = jokesHistory.length - 1;

      renderJoke(joke);
    })
    .catch((err) => console.log(err))
    .finally(() => renderLoading(false));
}

nextButton.addEventListener("click", () => {
  if (currentIndex < jokesHistory.length - 1) {
    currentIndex++;
    renderJoke(jokesHistory[currentIndex]);
  } else {
    getNewJoke();
  }
});

previousButton.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderJoke(jokesHistory[currentIndex]);
  }
});

getNewJoke();

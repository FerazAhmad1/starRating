"use strict";

const container = document.querySelector(".container");
const star = document.querySelectorAll(".star");
const count = document.querySelector(".count");

const markColor = (index) => {
  star.forEach((ele) => {
    if (ele.dataset.idx <= index) {
      ele.style.color = "yellow";
    }
  });
};

const removeColor = () => {
  star.forEach((ele) => {
    if (ele.style.color == "yellow") {
      ele.style.color = "";
    }
  });
};

container.addEventListener("mouseover", (e) => {
  e.preventDefault();
  console.log("yes", e.target.classList.contains("star"));
  if (!e.target.classList.contains("star")) return;
  const index = e.target.dataset.idx;
  removeColor();
  markColor(index);
});

container.addEventListener("mouseleave", (e) => {
  removeColor();
  if (count.textContent * 1 > 0) {
    markColor(count.textContent * 1);
  }
});

container.addEventListener("click", (e) => {
  if (!e.target.classList.contains("star")) return;
  const index = e.target.dataset.idx;

  star.forEach((ele) => {
    if (ele.dataset.idx <= index) {
      ele.style.color = "yellow";
    }
  });

  count.textContent = index;
});

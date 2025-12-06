const boxes = document.querySelectorAll(".option-container");
const total = document.querySelector(".total");

const defaultBox = boxes[1];
defaultBox.classList.add("active");
defaultBox.querySelector(".radio").classList.add("checked");
defaultBox.querySelector(".dropdowns").style.display = "block";

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    boxes.forEach((b) => {
      b.classList.remove("active");
      b.querySelector(".radio").classList.remove("checked");
      b.querySelector(".dropdowns").style.display = "none";
    });

    box.classList.add("active");
    box.querySelector(".radio").classList.add("checked");
    box.querySelector(".dropdowns").style.display = "block";

    const price = box.querySelector(".price").innerHTML;
    total.innerHTML = "Total: " + price;
  });
});

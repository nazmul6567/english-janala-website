const createElement = (arr) => {
    const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
    console.log(htmlElements.join(" "));
}
const synonym = ["kire", "what", "mor"]
createElement(synonym)
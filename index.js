const createElement = arr => {
  const htmlElements = arr.map(el => `<span class="btn">${el}</span>`);
  return htmlElements.join(' ');
};

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const manageSpinner = status => {
  if (status == true) {
    document.getElementById('spinner').classList.remove('hidden');
    document.getElementById('word-container').classList.add('hidden');
  } else {
    document.getElementById('word-container').classList.remove('hidden');
    document.getElementById('spinner').classList.add('hidden');
  }
};

const loadLesson = () => {
  const url = 'https://openapi.programming-hero.com/api/levels/all';
  fetch(url)
    .then(res => res.json())
    .then(json => displayLesson(json.data));
};

const removeActive = () => {
  const lessonButtons = document.querySelectorAll('.lesson-btn');
  // console.log(lessonButtons);
  lessonButtons.forEach(btn => btn.classList.remove('active'));
};

const loadLevelWord = id => {
  manageSpinner(true);
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then(res => res.json())
    .then(data => {
      removeActive(); //remove all active class
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      console.log(clickBtn);
      clickBtn.classList.add('active'); //active the class clicked
      displayLevelWord(data.data);
    });
};

const loadWordDetail = async id => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  // console.log(url);
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetail(details.data);
};
const displayWordDetail = word => {
  console.log(word);
  const modalBox = document.getElementById('details-container');
  modalBox.innerHTML = `
  
    <div class="">
          <h2 class="font-bold text-2xl">
            ${word.word} (<i class="fa-solid fa-microphone-lines"></i> : ${word.pronunciation})
          </h2>
        </div>
        <div class="div">
          <h3 class="font-bold">Meaning</h3>
          <p>${word.meaning}</p>
        </div>
        <div class="div">
          <h3 class="font-bold">Example</h3>
          <p>${word.sentence}</p>
        </div>
        <div>
          <h2 class="font-bold">সমার্থক শব্দ গুলো</h2>
          <div>${createElement(word.synonyms)}</div>
        </div>    
  `;
  document.getElementById('my_modal').showModal();
};

const displayLevelWord = words => {
  //   1.get the container & empty too
  const levelContainer = document.getElementById('word-container');
  levelContainer.innerHTML = '';

  if (words.length == 0) {
    levelContainer.innerHTML = `
            <div class="font-bangla col-span-full text-center space-y-7 my-10">
            <img class="mx-auto" src="./assets/alert-error.png">
            <p class="">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="font-bold text-3xl">নেক্সট Lesson এ যান</h2>
        </div>
        `;
    manageSpinner(false);
    return;
  }

  //2. get into every level
  words.forEach(word => {
    //3. create element
    const btnDiv = document.createElement('div');
    btnDiv.innerHTML = `
            <div class="bg-white p-5 text-center space-y-3 rounded-md h-full">
                <h3 class="text-xl font-bold">${
                  word.word ? word.word : 'শব্দ পাওয়া যায়নি'
                }</h3>
                <p class="">Meaning /Pronounciation</p>
                <div class="font-bangla text-xl">"${
                  word.meaning ? word.meaning : 'অর্থ পাওয়া যায়নি'
                } / ${
                  word.pronunciation
                    ? word.pronunciation
                    : 'উচ্চারণ পাওয়া যায়নি'
                }"</div>

                <div class="flex justify-between">
                    <button onclick="loadWordDetail(${word.id})" class="bg-[#1A91FF10] hover:bg-[#1A91FF80] p-1">
                        <i class="fa-solid fa-circle-info"></i>
                    </button>
                    <button onclick="pronounceWord('${word.word}')" class="bg-[#1A91FF10] hover:bg-[#1A91FF80] p-1">
                        <i class="fa-solid fa-volume-high"></i>
                    </button>
                    </div>
            </div>
        `;
    manageSpinner(false);
    // 4. append element
    levelContainer.append(btnDiv);
  });
};

const displayLesson = lessons => {
  //   1. Get the Container & empty too
  const lessonContainer = document.getElementById('lesson-container');
  lessonContainer.innerHTML = '';
  // 2. get into every lessons
  lessons.forEach(lesson => {
    // 3. create element
    const btnDiv = document.createElement('div');
    btnDiv.innerHTML = `
                <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn">
                  <i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no}
                </button>
        `;

    //  4.append into container
    lessonContainer.appendChild(btnDiv);
  });
};

loadLesson();

document.getElementById('btn-search').addEventListener('click', () => {
  removeActive()
  const input = document.getElementById('input-search')
  const searchValue = input.value.trim().toLowerCase();
  console.log(searchValue);

  fetch("https://openapi.programming-hero.com/api/words/all")
    .then(res => res.json())
    .then(data => {
      const allWord = data.data;
      // console.log(allWord);

      const filterWords = allWord.filter((word) => word.word.toLowerCase().includes(searchValue))
      // console.log(filterWords);
      displayLevelWord(filterWords);
    });
});

// varaibles
const tabs = document.querySelectorAll(".features_links li>a");
const contents = document.querySelectorAll(".features_image");
const tabBookmark = document.querySelector(".tab_one");
const tabSearch = document.querySelector(".tab_two");
const tabShare = document.querySelector(".tab_three");
const faqAnswers = document.querySelectorAll(".answers");
const faqQuestions = document.querySelectorAll(".faq_questions");

// function to handle bookmark switch
const handleBookmarkSwitch = () => {
  // get each links
  tabs.forEach((tab) => {
    tab.addEventListener("click", (e) => {
      e.preventDefault();

      tabs.forEach((item) => {
        item.classList.remove("active");
      });

      contents.forEach((content) => {
        content.classList.remove("active");
      });

      tab.classList.add("active");

      //   get attribute using the dataset value from tab links
      const target = tab.dataset.tab;

      document.getElementById(target).classList.add("active");
    });
  });
};

handleBookmarkSwitch();

// handle FAQs
faqQuestions.forEach((quesItem) => {
  const getQuestion = quesItem.querySelector(".questions");

  getQuestion.addEventListener("click", () => {
    // checking...
    faqQuestions.forEach((checkQuestItem) => {
      if (checkQuestItem !== quesItem) {
        checkQuestItem.classList.remove("open");
      }
    });

    quesItem.classList.toggle("open");
  });
});

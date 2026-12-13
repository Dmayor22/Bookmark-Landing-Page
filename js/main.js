// varaibles
const tabs = document.querySelectorAll(".features_links li>a");
const contents = document.querySelectorAll(".features_image");
const tabBookmark = document.querySelector(".tab_one");
const tabSearch = document.querySelector(".tab_two");
const tabShare = document.querySelector(".tab_three");
const faqAnswers = document.querySelectorAll(".answers");
const faqQuestions = document.querySelectorAll(".faq_questions .questions");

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
faqQuestions.forEach((ques) => {
  // get question
  ques.addEventListener("click", () => {
    // open faq answer
    faqAnswers.forEach((ans) => {
      ans.classList.toggle("open");

      faqQuestions.forEach((faqQues) => {
        if (faqQues !== ques) {
          ans.classList.remove("open");
        }
      });
    });
  });
});

// faqQuestions.forEach((faqItem) => {
//   const question = faqItem.querySelector(".questions");

//   question.addEventListener("click", () => {
//     faqQuestions.forEach((faq) => {
//       if (faq !== faqItem) {
//         faq.classList.remove("open");
//       }
//     });

//     faqItem.classList.toggle("open");
//   });
// });

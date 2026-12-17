// varaibles
const tabs = document.querySelectorAll(".features_links li>a");
const contents = document.querySelectorAll(".features_image");
const tabBookmark = document.querySelector(".tab_one");
const tabSearch = document.querySelector(".tab_two");
const tabShare = document.querySelector(".tab_three");
const faqAnswers = document.querySelectorAll(".answers");
const faqQuestions = document.querySelectorAll(".faq_questions");
const formSubmit = document.querySelector("#form_submit");
const formEmail = document.querySelector("#email");
const emailContainer = document.querySelector(".form_input");
const errIcon = document.querySelector("#err_icon");
const errMsg = document.querySelector("#errmsg");
const hamburger = document.querySelector(".hamburger");
const closeIcon = document.querySelector(".close");
const mobileNav = document.querySelector(".mobile_nav");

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

// handle form submission
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const formColor = {
  color: "hsl(0, 94%, 66%)",
};

const handleFormSubmit = () => {
  formSubmit.addEventListener("submit", (e) => {
    e.preventDefault();

    const userEmailInput = formEmail.value.trim().toLowerCase();

    // check for mail accuracy
    if (!userEmailInput || !emailRegex.test(userEmailInput)) {
      emailContainer.style.border = `2px solid ${formColor.color}`;
      errIcon.style.display = "block";
      errMsg.style.display = "block";

      errMsg.textContent = "Whoops, make sure it's an email";
    }
  });
};

handleFormSubmit();

// menu display
hamburger.addEventListener("click", () => {
  mobileNav.style.display = "block";
  closeIcon.style.display = "block";
});
closeIcon.addEventListener("click", () => {
  mobileNav.style.display = "none";
  hamburger.style.display = "none";
});

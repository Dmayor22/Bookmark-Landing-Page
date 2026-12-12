// varaibles
const tabs = document.querySelectorAll(".features_links li>a");
const contents = document.querySelectorAll(".features_image");
const tabBookmark = document.querySelector(".tab_one");
const tabSearch = document.querySelector(".tab_two");
const tabShare = document.querySelector(".tab_three");

// function to handle bookmark switch
const handleBookmarkSwitch = () => {
  // get each linsk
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

      const target = tab.dataset.tab;

      document.getElementById(target).classList.add("active");
    });
  });
};

handleBookmarkSwitch();

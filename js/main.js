// varaibles
const tabs = document.querySelectorAll(".features_links li>a");

// function to handle bookmark switch
const handleBookmarkSwitch = () => {
  // get each linsk
  tabs.forEach((tab) => {
    tab.addEventListener("click", (e) => {
      e.preventDefault();

      tabs.forEach((item) => {
        item.classList.remove("active");
      });

      tab.classList.add("active");
    });
  });
};

handleBookmarkSwitch();

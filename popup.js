const slider = document.getElementById("speed");
const val = document.getElementById("val");

slider.oninput = () => {
  val.textContent = slider.value + "x";

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: (rate) => {
        const vid = document.querySelector("video");
        if (vid) vid.playbackRate = parseFloat(rate);
      },
      args: [slider.value]
    });
  });
};

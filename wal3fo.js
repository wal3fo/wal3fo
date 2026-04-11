(function () {
  // 🚨 Run immediately
  const block = () => {
    document.documentElement.innerHTML = "";
    document.write("Access Denied");
    document.close();
    throw new Error("Bot blocked");
  };

  // 🔍 1. Detect suspicious user agents
  const ua = navigator.userAgent.toLowerCase();

  const badAgents = [
    "httrack",
    "wget",
    "curl",
    "python",
    "scrapy",
    "node",
    "axios",
    "java",
    "libwww",
    "phantomjs",
    "headless",
    "bot",
    "spider",
    "crawler"
  ];

  if (badAgents.some(agent => ua.includes(agent))) {
    block();
  }

  // 🧠 2. Detect headless browsers
  if (navigator.webdriver) {
    block();
  }

  // 🖥️ 3. Detect no screen / fake environment
  if (!window.screen || screen.width === 0 || screen.height === 0) {
    block();
  }

  // 🖱️ 4. Require human interaction
  let human = false;

  const markHuman = () => human = true;

  ["mousemove", "keydown", "scroll", "click", "touchstart"].forEach(evt => {
    window.addEventListener(evt, markHuman, { once: true });
  });

  setTimeout(() => {
    if (!human) {
      block();
    }
  }, 2000); // no interaction in 2s = likely bot

  // ⏱️ 5. Timing attack (bots execute too fast)
  const start = performance.now();
  debugger; // slows real users slightly if devtools open

  setTimeout(() => {
    const end = performance.now();
    if (end - start < 5) {
      block();
    }
  }, 100);

  // 🧩 6. Detect missing JS features (basic bots)
  try {
    eval("(()=>{})");
  } catch {
    block();
  }

})();

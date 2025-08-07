document.getElementById("moodForm").addEventListener("submit", function (e) {
    e.preventDefault();
  
    const goal = document.getElementById("goal").value;
    const suggestionCard = document.getElementById("suggestion");
    const suggestionText = document.getElementById("suggestionText");
    const emoji = document.getElementById("emoji");
  
    let suggestion = "";
    let moodEmoji = "🍬";
  
    switch (goal) {
      case "Calm and relaxed":
        suggestion = "🧘 <strong>Ashwagandha gummies</strong> are a soft hug for your senses.";
        moodEmoji = "🧘‍♀️";
        break;
      case "Energized and awake":
        suggestion = "⚡ <strong>Citrus B12 gummies</strong> will power you up naturally!";
        moodEmoji = "⚡";
        break;
      case "Focused and alert":
        suggestion = "🎯 <strong>Green Tea gummies</strong> help you stay sharp and focused.";
        moodEmoji = "🎯";
        break;
      case "Happy and uplifted":
        suggestion = "😊 <strong>Vannila and banana flavoured gummies</strong> will brighten your mood!";
        moodEmoji = "😊";
        break;
      default:
        suggestion = "🍭 <strong>Pick any fruity gummy you love</strong> and enjoy!";
        moodEmoji = "🍭";
    }
  
    suggestionText.innerHTML = suggestion;
    emoji.innerText = moodEmoji;
    suggestionCard.classList.remove("hidden");
  });

  

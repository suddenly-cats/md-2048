function update_captions(){
  if(window.innerWidth < 520){
    captions = ["Coffee", "Panini",
      "PreMed", "MS1",
      "<span style='display:inline-block;line-height:11px;vertical-align:middle'>Research</span>",
      "<span style='font-size:11px;display:inline-block;line-height:11px;vertical-align:middle'>Rotations</span>",
      "<span style='font-size:11px'>USMLE</span>", "Match",
      "<span style='font-size:11px'>Intern</span>", "Resident", "Chief",
      "<span style='font-size:11px'>Fellow</span>",
      "<span style='font-size:11px'>Attending</span>", 
	  "<span style='font-size:smaller'>Professor</span>", "Chair", "Dean",  "CEO", 
	  "<span style='font-size:smaller'>Surgeon General</span>", "GOD", "Bab", "Junior", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>Junior Junior</span>", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>Junior Jr Jr</span>", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>Junior Jr SENIOR</span>", "Mbappe", "Messi", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>Ganbari Tao</span>", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>Finger Tao</span>", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>Side Eye Tao</span>", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>Black Shirt Tao</span>", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>Shake Head Tao</span>", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>还会<br>换手！</span>"];
    captions_rel = ["<span style='font-size:9px;'>Relationship</span>",
      "<span style='font-size:11px;'>Break-up</span>"];
  }
  else{
    captions = ["Coffee", "Panini",
      "PreMed", "MS1",
      "<span style='font-size:24px;display:inline-block;line-height:24px;vertical-align:middle'>Research</span>",
      "<span style='font-size:20px;display:inline-block;line-height:20px;vertical-align:middle'>Rotations</span>",
      "<span style='font-size:20px'>USMLE</span>", "Match",
      "<span style='font-size:20px'>Intern</span>", "Resident", "Chief",
      "<span style='font-size:20px'>Fellow</span>",
      "<span style='font-size:20px'>Attending</span>", 	  
	  "<span style='font-size:smaller'>Professor</span>", "Chair", "Dean", "CEO", 
	  "<span style='font-size:smaller'>Surgeon General</span>", "GOD", "Bab", "Junior", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>Junior Junior</span>", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>Junior Jr Jr</span>", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>Junior Jr SENIOR</span>", "Mbappe", "Messi", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>Ganbari Tao</span>", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>Finger Tao</span>", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>Side Eye Tao</span>", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>Black Shirt Tao</span>", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>Shake Head Tao</span>", "<span style='font-size:smaller;display:inline-block;line-height:1.1;vertical-align:middle'>还会<br>换手！</span>"];
    captions_rel = ["<span style='font-size:15px;'>Relationship</span>",
      "<span style='font-size:20px;'>Break-up</span>"];
  }
}

function setup_text(){
  update_captions();
  window.addEventListener('resize', update_captions, true);

  caption_garbage = "<span style='font-size:smaller'>Garbage</span>";
  window.game.actuate();

  game_title = "MD";
  game_alt_title = "Love";
  result_msg = "You got a ";
  var titleElem = document.getElementById('title');
  if(titleElem.textContent != "Love") titleElem.textContent = game_title;
  document.querySelector('.restart-button').textContent = "Drop out";
  document.querySelector('.retry-button').textContent = "Try again";
  document.querySelector('.game-explanation').innerHTML = "<strong class='important'>How to play:</strong> Use your <strong>arrow keys</strong> to move the bricks. When two bricks of the same type touch, they <strong>merge into one!</strong><br>However, your ideas and experiments may not always work &mdash; they may produce the sticky <strong>garbage</strong>, which is resistant to moves. Two garbage bricks vanish when they touch. You will stop producing garbage after getting a <strong>paper</strong> (except for one more piece to help you eliminate any existing garbage).<br>A <strong>relationship</strong> upgrades any brick it touches for the first time. The brick shows the number of times you have benefited from it. When the 10-sec relationship ends, it will become a <strong>break-up</strong> (or garbage if you didn't use it), which downgrades bricks until you have repaid the benefits.";
}

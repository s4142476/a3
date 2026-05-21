let bgImg0, bgImg1, bgImg4, bgImg5, btnImg, shutdownImg, logoImg;
let profileImg, profileHoverImg; 
let courseImg, courseHoverImg;
let dashImg, dashHoverImg;
let arrowImg, arrowHoverImg;
let courdashImg;
let interactImg; 
let a3Img; 
let proImg, coImg; 
let hoverSound, clickSound; 
let logoutImg;
// Mới: Biến cho progress và play
let progressImg, progress1Img, progress2Img, progress3Img, playImg;
let startTime = 0;

// Các biến điều khiển
let currentScale = 1.0, targetScale = 1.0;
let currentScaleShut = 1.0, targetScaleShut = 1.0;
let currentScaleLogo = 1.0, targetScaleLogo = 1.0;
let currentScaleCourdash = 1.0, targetScaleCourdash = 1.0;
let currentScaleInteract = 1.0, targetScaleInteract = 1.0;
let currentScaleA3 = 1.0, targetScaleA3 = 1.0;
let currentScaleLogout = 1.0, targetScaleLogout = 1.0;
let currentScalePlay = 1.0, targetScalePlay = 1.0;

let soundPlayed = false, soundPlayedShut = false, soundPlayedLogo = false;
let soundPlayedProfile = false, soundPlayedCourse = false, soundPlayedDash = false;
let soundPlayedArrow = false, soundPlayedCourdash = false, soundPlayedInteract = false, soundPlayedA3 = false, soundPlayedLogout = false, soundPlayedPlay = false;

// Tọa độ
let btnX = 805, btnY = 771, btnW = 309, btnH = 309;
let shutX = 1798, shutY = 960, shutW = 90, shutH = 90;
let logoX = 0, logoY = 0, logoW = 161, logoH = 161;
let profX = 0, profY = 161, profW = 161, profH = 161;
let dashX = 0, dashY = 322, dashW = 161, dashH = 161;
let courseX = 0, courseY = 483, courseW = 161, courseH = 161;
let arrowX = 0, arrowY = 919, arrowW = 161, arrowH = 161;
let courdashX = 225, courdashY = 243, courdashW = 644, courdashH = 161;
let interactX = 177, interactY = 241, interactW = 244, interactH = 44;
let a3X = 254, a3Y = 318, a3W = 680, a3H = 81; 
let logoutX = 301, logoutY = 196, logoutW = 200, logoutH = 200;
let panelX = 161, panelY = 0, panelW = 500, panelH = 1080;
// Tọa độ progress và play
let progX = 310, progY = 495, progW = 1300, progH = 147.54;
let playX = 805, playY = 771, playW = 309, playH = 309;

let input;
let trangHienTai = 0;
let showProPanel = false; 
let showCoPanel = false; 
let proAlpha = 0, coAlpha = 0;
let proTargetAlpha = 0, coTargetAlpha = 0;

function preload() {
  bgImg0 = loadImage('0.png');
  bgImg1 = loadImage('1.png'); 
  bgImg4 = loadImage('4.png');
  bgImg5 = loadImage('5.png');
  btnImg = loadImage('login.png');
  shutdownImg = loadImage('shutdown.png');
  logoImg = loadImage('logo.png'); 
  logoutImg = loadImage('logout.png');
  profileImg = loadImage('profile.png');
  profileHoverImg = loadImage('profilehover.png');
  dashImg = loadImage('dashboard.png');
  dashHoverImg = loadImage('dashboardhover.png');
  courseImg = loadImage('course.png');
  courseHoverImg = loadImage('coursehover.png');
  arrowImg = loadImage('arrow.png');
  arrowHoverImg = loadImage('arrowhover.png');
  courdashImg = loadImage('courdash.png');
  interactImg = loadImage('interact1.png');
  a3Img = loadImage('a3.png');
  proImg = loadImage('pro.png'); 
  coImg = loadImage('co.png');
  // Load ảnh mới
  progressImg = loadImage('progress.png');
  progress1Img = loadImage('progress1.png');
  progress2Img = loadImage('progress2.png');
  progress3Img = loadImage('progress3.png');
  playImg = loadImage('play.png');
  
  soundFormats('mp3');
  hoverSound = loadSound('hover.mp3');
  clickSound = loadSound('click.mp3');
}

function setup() {
  createCanvas(1920, 1080);
  input = createInput();
  input.style('box-sizing', 'border-box');
  input.style('position', 'absolute');
  input.style('width', '626px');
  input.style('height', '72px');
  input.style('left', '460px');
  input.style('top', '550px');
  input.style('background', '#FFFFFF');
  input.style('border', '10px solid #707078');
  input.style('font-size', '24px');
  input.style('padding', '10px');
}

function draw() {
  background(0);
  
  if (trangHienTai === 0) {
    image(bgImg0, 0, 0, 1920, 1080);
    input.show(); 
    
    if (mouseX > btnX && mouseX < btnX + btnW && mouseY > btnY && mouseY < btnY + btnH) {
      targetScale = 1.1;
      if (!soundPlayed) { hoverSound.play(); soundPlayed = true; }
    } else {
      targetScale = 1.0;
      soundPlayed = false;
    }
    currentScale = lerp(currentScale, targetScale, 0.2);
    push();
    translate(btnX + btnW / 2, btnY + btnH / 2);
    scale(currentScale);
    imageMode(CENTER);
    image(btnImg, 0, 0, btnW, btnH);
    pop();
    
  } else if (trangHienTai === 1 || trangHienTai === 4 || trangHienTai === 5) {
    if (trangHienTai === 1) image(bgImg1, 0, 0, 1920, 1080);
    else if (trangHienTai === 4) image(bgImg4, 0, 0, 1920, 1080);
    else image(bgImg5, 0, 0, 1920, 1080);
    input.hide(); 
    
    let blockInteraction = (showProPanel || showCoPanel);

    // Vẽ các nút cố định (Logo, Profile, Dashboard, Course, Arrow) - Ẩn ở trang 5
    if (trangHienTai !== 5) {
        if (!blockInteraction && mouseX > logoX && mouseX < logoX + logoW && mouseY > logoY && mouseY < logoY + logoH) {
          targetScaleLogo = 1.1; 
          if (!soundPlayedLogo) { hoverSound.play(); soundPlayedLogo = true; }
        } else {
          targetScaleLogo = 1.0; 
          soundPlayedLogo = false;
        }
        currentScaleLogo = lerp(currentScaleLogo, targetScaleLogo, 0.2);
        push();
        translate(logoX + logoW / 2, logoY + logoH / 2);
        scale(currentScaleLogo);
        imageMode(CENTER);
        image(logoImg, 0, 0, logoW, logoH);
        pop();
    
        if (!blockInteraction && mouseX > profX && mouseX < profX + profW && mouseY > profY && mouseY < profY + profH) {
          if (!soundPlayedProfile) { hoverSound.play(); soundPlayedProfile = true; }
          image(profileHoverImg, profX, profY, profW, profH);
        } else {
          soundPlayedProfile = false;
          image(profileImg, profX, profY, profW, profH);
        }
    
        if (!blockInteraction && mouseX > dashX && mouseX < dashX + dashW && mouseY > dashY && mouseY < dashY + dashH) {
          if (!soundPlayedDash) { hoverSound.play(); soundPlayedDash = true; }
          image(dashHoverImg, dashX, dashY, dashW, dashH);
        } else {
          soundPlayedDash = false;
          image(dashImg, dashX, dashY, dashW, dashH);
        }
    
        if (!blockInteraction && mouseX > courseX && mouseX < courseX + courseW && mouseY > courseY && mouseY < courseY + courseH) {
          if (!soundPlayedCourse) { hoverSound.play(); soundPlayedCourse = true; }
          image(courseHoverImg, courseX, courseY, courseW, courseH);
        } else {
          soundPlayedCourse = false;
          image(courseImg, courseX, courseY, courseW, courseH);
        }
    
        if (!blockInteraction && mouseX > arrowX && mouseX < arrowX + arrowW && mouseY > arrowY && mouseY < arrowY + arrowH) {
          if (!soundPlayedArrow) { hoverSound.play(); soundPlayedArrow = true; }
          image(arrowHoverImg, arrowX, arrowY, arrowW, arrowH);
        } else {
          soundPlayedArrow = false;
          image(arrowImg, arrowX, arrowY, arrowW, arrowH);
        }
    }

    // Logic nút A3 (Chỉ hiện ở trang 4)
    if (trangHienTai === 4 && !blockInteraction) {
      if (mouseX > a3X && mouseX < a3X + a3W && mouseY > a3Y && mouseY < a3Y + a3H) {
        targetScaleA3 = 1.05;
        if (!soundPlayedA3) { hoverSound.play(); soundPlayedA3 = true; }
      } else {
        targetScaleA3 = 1.0;
        soundPlayedA3 = false;
      }
      currentScaleA3 = lerp(currentScaleA3, targetScaleA3, 0.2);
      push();
      translate(a3X + a3W / 2, a3Y + a3H / 2);
      scale(currentScaleA3);
      imageMode(CENTER);
      image(a3Img, 0, 0, a3W, a3H);
      pop();
    }

    // Trang 5: Logic Progress
    if (trangHienTai === 5) {
      let timeElapsed = (millis() - startTime) / 1000;
      if (timeElapsed < 3) {
        image(progressImg, progX, progY, progW, progH);
      } else if (timeElapsed < 5) {
        image(progress1Img, progX, progY, progW, progH);
      } else if (timeElapsed < 8) {
        image(progress2Img, progX, progY, progW, progH);
      } else {
        image(progress3Img, progX, progY, progW, progH);
        // Nút Play
        if (mouseX > playX && mouseX < playX + playW && mouseY > playY && mouseY < playY + playH) {
          targetScalePlay = 1.1;
          if (!soundPlayedPlay) { hoverSound.play(); soundPlayedPlay = true; }
        } else {
          targetScalePlay = 1.0;
          soundPlayedPlay = false;
        }
        currentScalePlay = lerp(currentScalePlay, targetScalePlay, 0.2);
        push();
        translate(playX + playW / 2, playY + playH / 2);
        scale(currentScalePlay);
        imageMode(CENTER);
        image(playImg, 0, 0, playW, playH);
        pop();
      }
    }

    if (trangHienTai === 1) {
      if (!blockInteraction && mouseX > courdashX && mouseX < courdashX + courdashW && mouseY > courdashY && mouseY < courdashY + courdashH) {
        targetScaleCourdash = 1.1; 
        if (!soundPlayedCourdash) { hoverSound.play(); soundPlayedCourdash = true; }
      } else {
        targetScaleCourdash = 1.0; 
        soundPlayedCourdash = false;
      }
      currentScaleCourdash = lerp(currentScaleCourdash, targetScaleCourdash, 0.2);
      push();
      translate(courdashX + courdashW / 2, courdashY + courdashH / 2);
      scale(currentScaleCourdash);
      imageMode(CENTER);
      image(courdashImg, 0, 0, courdashW, courdashH);
      pop();
    }

    proTargetAlpha = showProPanel ? 255 : 0;
    proAlpha = lerp(proAlpha, proTargetAlpha, 0.15); 
    if (proAlpha > 1) {
      push(); tint(255, proAlpha); image(proImg, panelX, panelY, panelW, panelH);
      if (proAlpha > 200) {
        if (mouseX > logoutX && mouseX < logoutX + logoutW && mouseY > logoutY && mouseY < logoutY + logoutH) {
          targetScaleLogout = 1.1;
          if (!soundPlayedLogout) { hoverSound.play(); soundPlayedLogout = true; }
        } else {
          targetScaleLogout = 1.0; soundPlayedLogout = false;
        }
        currentScaleLogout = lerp(currentScaleLogout, targetScaleLogout, 0.2);
        push(); translate(logoutX + logoutW / 2, logoutY + logoutH / 2); scale(currentScaleLogout); imageMode(CENTER); image(logoutImg, 0, 0, logoutW, logoutH); pop();
      }
      pop();
    }

    coTargetAlpha = showCoPanel ? 255 : 0;
    coAlpha = lerp(coAlpha, coTargetAlpha, 0.15);
    if (coAlpha > 1) {
      push(); tint(255, coAlpha); image(coImg, panelX, panelY, panelW, panelH);
      if (mouseX > interactX && mouseX < interactX + interactW && mouseY > interactY && mouseY < interactY + interactH) {
        targetScaleInteract = 1.1;
        if (!soundPlayedInteract) { hoverSound.play(); soundPlayedInteract = true; }
      } else {
        targetScaleInteract = 1.0;
        soundPlayedInteract = false;
      }
      currentScaleInteract = lerp(currentScaleInteract, targetScaleInteract, 0.2);
      push();
      translate(interactX + interactW / 2, interactY + interactH / 2);
      scale(currentScaleInteract);
      imageMode(CENTER);
      image(interactImg, 0, 0, interactW, interactH);
      pop();
      pop();
    }
  }

  // Nút Shutdown
  if (mouseX > shutX && mouseX < shutX + shutW && mouseY > shutY && mouseY < shutY + shutH) {
    targetScaleShut = 1.1;
    if (!soundPlayedShut) { hoverSound.play(); soundPlayedShut = true; }
  } else {
    targetScaleShut = 1.0;
    soundPlayedShut = false;
  }
  currentScaleShut = lerp(currentScaleShut, targetScaleShut, 0.2);
  push();
  translate(shutX + shutW / 2, shutY + shutH / 2);
  scale(currentScaleShut);
  imageMode(CENTER);
  image(shutdownImg, 0, 0, shutW, shutH);
  pop();
}

function mousePressed() {
  userStartAudio();
  if (showProPanel && proAlpha > 200 && mouseX > logoutX && mouseX < logoutX + logoutW && mouseY > logoutY && mouseY < logoutY + logoutH) {
    clickSound.play(); trangHienTai = 0; showProPanel = false; return;
  }
  if (trangHienTai === 0 && mouseX > btnX && mouseX < btnX + btnW && mouseY > btnY && mouseY < btnY + btnH) {
    clickSound.play(); trangHienTai = 1; 
  }
  if (trangHienTai === 4 && mouseX > a3X && mouseX < a3X + a3W && mouseY > a3Y && mouseY < a3Y + a3H) {
    clickSound.play(); trangHienTai = 5; startTime = millis();
  }
  // Click logo
  if ((trangHienTai === 1 || trangHienTai === 4) && !showProPanel && !showCoPanel && mouseX > logoX && mouseX < logoX + logoW && mouseY > logoY && mouseY < logoY + logoH) {
    clickSound.play(); trangHienTai = 0; 
  }
  // Click Profile, Course, Dash, Arrow (Chỉ khi không ở trang 5)
  if (trangHienTai !== 5) {
    if (mouseX > profX && mouseX < profX + profW && mouseY > profY && mouseY < profY + profH) {
      clickSound.play(); showProPanel = !showProPanel; if (showProPanel) showCoPanel = false; 
    }
    if (mouseX > courseX && mouseX < courseX + courseW && mouseY > courseY && mouseY < courseY + courseH) {
      clickSound.play(); showCoPanel = !showCoPanel; if (showCoPanel) showProPanel = false; 
    }
    if (mouseX > dashX && mouseX < dashX + dashW && mouseY > dashY && mouseY < dashY + dashH) {
      clickSound.play(); trangHienTai = 1; showProPanel = false; showCoPanel = false;
    }
    if (mouseX > arrowX && mouseX < arrowX + arrowW && mouseY > arrowY && mouseY < arrowY + arrowH) {
      clickSound.play(); trangHienTai = 0; showProPanel = false; showCoPanel = false;
    }
  }

  if (showCoPanel && coAlpha > 200 && mouseX > interactX && mouseX < interactX + interactW && mouseY > interactY && mouseY < interactY + interactH) {
    clickSound.play(); trangHienTai = 4; showCoPanel = false;
  }
  if (trangHienTai === 1 && mouseX > courdashX && mouseX < courdashX + courdashW && mouseY > courdashY && mouseY < courdashY + courdashH) {
    clickSound.play(); trangHienTai = 4; showCoPanel = false;
  }
  
  if (mouseX > shutX && mouseX < shutX + shutW && mouseY > shutY && mouseY < shutY + shutH) {
    window.close();
  }
}
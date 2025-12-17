const Engine = Matter.Engine;
const Bodies = Matter.Bodies;
const Composite = Matter.Composite;
const Mouse = Matter.Mouse;
const MouseConstraint = Matter.MouseConstraint;

let pond;
let paths;

let engine, canvas, mouse;

let handScaleX, handScaleY;

let handPose;
let video;
let hands = [];

let letters = [];

let font;
let r = 20;

let infoBoxX = null;
let infoBoxY = null;

let waves = [];
let lastWaveTime = 0;

let svgScaleX, svgScaleY;

let frogCluster = [];

let reeds = [];

let lastPlantSpawnTime = 0;
let plantSpawnInterval = 3000;

let plants = ["검정말", "애기부들", "갈대", "연", "개구리밥", "창포"];

let plantInfo = {
  갈대: "강가나 연못가 등 물기가 많은 곳에 무리지어 자라는 여러해살이풀. 줄기는 비교적 곧게 자라 1~3m에 달한다. 줄기에 잎은 어긋나게 달리며 줄기잎은 피짐형이다.",
  연꽃: "연꽃과에 속하는 다년생 초본식물. 연못에서 자라는 식물인데 논밭에다 재배하기도 한다.꽃은 7, 8월에 피고 지름 15~20cm로서 연한 홍색 또는 백색이며, 화경은 엽병처럼 가시가 있고 끝에 1개의 꽃이 달린다.",
  검정말:
    "저수지나 연못에 자라는 침수성 여러해살이풀. 검정말은 물속에서 무리를 만들고, 거무칙칙하게 보인다. 긴 줄기를 뻗으며, 약 1cm 간격으로 마디가 있다.",
  개구리밥:
    "개구리밥과에 속하는 부유성 여러해살이풀. 개구리밥이라는 이름은 개구리가 많이 사는 연못이나 논에 사는 생활습성에서 얻어진 것으로 생각된다. 표면은 연한 녹색이고 뒷면은 적자색으로, 끝에는 검은색의 뿌리골무로 싸여 있다.",
  나사말:
    "저수지나 하천에 자라는 침수성 여러해살이풀. 줄기는 옆으로 벋으면서 뿌리를 내리고, 흰색 또는 녹색이다. 잎은 어긋나지만, 응축되어 모여 나는 것처럼 보인다.",
  창포: "연못 가장자리에 자라는 다년생 식물이다.",
  부레옥잠:
    "열대 아메리카 원산의 부엽성 여러해살이물풀. 잎자루는 길이 10-20cm로 중앙부가 부레와 같이 되어 물 위에 뜬다. 잎은 뿌리에서 모여 나며 밝은 녹색으로 두껍다.",
  물상추:
    "물 위에 떠서 자라는 부유성 수생식물로 여러해살이풀이다. 뿌리는 깃털 모양으로 많이 나오고, 물속으로 처지며, 길이 50cm까지 자란다. 잎은 지름 6-30cm의 로제트 모양으로 난다.",
  수선화:
    "수선화과에 속하는 다년생 초본식물. 잎은 늦가을에 자라기 시작하고 4-6개이며 길이 20-40cm, 폭 8-15mm로서 긴 선형이고 끝이 둔하며 백록색을 띠고 두껍다.",
  부들: "부들과에 속하는 다년생 초본식물. 연못가와 습지에서 자라는 식물로, 근경은 옆으로 뻗고 백색이며 수염뿌리가 있다.",
};

let selectedPlant = null;

function preload() {
  handPose = ml5.handPose({ flipped: true });
  font = loadFont("fonts/wptlnt.otf");
  pond = loadStrings("pond.svg");
  pond2 = loadStrings("pond2.svg");
  pond3 = loadStrings("pond3.svg");
}

function gotHands(results) {
  hands = results;
}

function setup() {
  canvas = createCanvas(windowWidth, windowHeight);

  video = createCapture(VIDEO);
  video.size(640, 480);

  handScaleX = width / 640;
  handScaleY = height / 480;
  video.hide();
  handPose.detectStart(video, gotHands);

  svgScaleX = windowWidth / 640;
  svgScaleY = windowHeight / 480;

  engine = Engine.create();
  engine.world.gravity.y = 0;

  reeds.push(
    new plantUdWt(width * 0.45, height * 0.37, "검정말", 7),
    new plantUdWt(width * 0.47, height * 0.4, "검정말", 9),
    new plantUdWt(width * 0.48, height * 0.35, "검정말", 12),
    new plantUdWt(width * 0.46, height * 0.35, "검정말", 10),
    new plantUdWt(width * 0.5, height * 0.4, "검정말", 9),
    new plantUdWt(width * 0.49, height * 0.36, "검정말", 6)
  );
  reeds.push(
    new plantOtWt(width * 0.76, height * 0.25, "갈대", 15),
    new plantOtWt(width * 0.75, height * 0.18, "갈대", 12),
    new plantOtWt(width * 0.74, height * 0.23, "갈대", 18),
    new plantOtWt(width * 0.77, height * 0.3, "갈대", 12),
    new plantOtWt(width * 0.745, height * 0.15, "갈대", 20),
    new plantOtWt(width * 0.73, height * 0.23, "갈대", 18),
    new plantOtWt(width * 0.775, height * 0.25, "갈대", 12),
    new plantOtWt(width * 0.78, height * 0.23, "갈대", 15),
    new plantOtWt(width * 0.79, height * 0.2, "갈대", 17),

    new plantOtWt(width * 0.2, height * 0.023, "갈대", 18),
    new plantOtWt(width * 0.175, height * 0.125, "갈대", 12),
    new plantOtWt(width * 0.18, height * 0.07, "갈대", 15),
    new plantOtWt(width * 0.19, height * 0.02, "갈대", 17),

    new plantOtWt(width * 0.25, height * 0.27, "나사말", 5),
    new plantOtWt(width * 0.27, height * 0.3, "나사말", 7),
    new plantOtWt(width * 0.28, height * 0.25, "나사말", 6),
    new plantOtWt(width * 0.26, height * 0.25, "나사말", 4),
    new plantOtWt(width * 0.3, height * 0.3, "나사말", 5),
    new plantOtWt(width * 0.29, height * 0.26, "나사말", 7),

    new plantOtWtTri(width * 0.48, height * 0.12, "창포", 7),
    new plantOtWtTri(width * 0.495, height * 0.115, "창포", 5),
    new plantOtWtTri(width * 0.5, height * 0.1, "창포", 8),
    new plantOtWtTri(width * 0.52, height * 0.09, "창포", 7),
    new plantOtWtTri(width * 0.53, height * 0.08, "창포", 9),
    new plantOtWtTri(width * 0.54, height * 0.06, "창포", 10),

    new plantOtWtHd(width * 0.1, height * 0.2, "부들", 25),
    new plantOtWtHd(width * 0.11, height * 0.26, "부들", 23),
    new plantOtWtHd(width * 0.13, height * 0.25, "부들", 20),
    new plantOtWtHd(width * 0.135, height * 0.25, "부들", 20),
    new plantOtWtHd(width * 0.1, height * 0.26, "부들", 18),
    new plantOtWtHd(width * 0.12, height * 0.35, "부들", 24),

    new plantOtWtTri(width * 0.38, height * 0.68, "수선화", 8),
    new plantOtWtTri(width * 0.42, height * 0.69, "수선화", 7),
    new plantOtWtTri(width * 0.43, height * 0.68, "수선화", 9),
    new plantOtWtTri(width * 0.44, height * 0.66, "수선화", 10)
  );

  frogCluster.push(
    new plantOnWt(
      width * 0.31,
      height * 0.53,
      "개구리밥",
      5,
      20,
      windowWidth / 150
    ),
    new plantOnWt(
      width * 0.32,
      height * 0.51,
      "개구리밥",
      5,
      20,
      windowWidth / 150
    ),
    new plantOnWt(
      width * 0.35,
      height * 0.5,
      "개구리밥",
      6,
      20,
      windowWidth / 150
    ),
    new plantOnWt(
      width * 0.33,
      height * 0.56,
      "개구리밥",
      4,
      20,
      windowWidth / 150
    ),
    new plantOnWt(
      width * 0.34,
      height * 0.53,
      "개구리밥",
      5,
      20,
      windowWidth / 150
    ),
    new plantOnWt(
      width * 0.33,
      height * 0.53,
      "개구리밥",
      12,
      40,
      windowWidth / 150
    ),

    new plantOnWt(
      width * 0.51,
      height * 0.27,
      "개구리밥",
      5,
      20,
      windowWidth / 150
    ),
    new plantOnWt(
      width * 0.52,
      height * 0.25,
      "개구리밥",
      5,
      20,
      windowWidth / 150
    ),

    new plantOnWt(width * 0.81, height * 0.77, "연꽃", 4, 50, windowWidth / 60),
    new plantOnWt(
      width * 0.81,
      height * 0.77,
      "연꽃",
      10,
      50,
      windowWidth / 60
    ),
    new plantOnWt(
      width * 0.81,
      height * 0.77,
      "연꽃",
      14,
      60,
      windowWidth / 60
    ),
    new plantOnWt(
      width * 0.81,
      height * 0.77,
      "연꽃",
      20,
      60,
      windowWidth / 60
    ),

    new plantOnWt(
      width * 0.2,
      height * 0.45,
      "부레옥잠",
      4,
      40,
      windowWidth / 80
    ),
    new plantOnWt(
      width * 0.24,
      height * 0.47,
      "부레옥잠",
      4,
      40,
      windowWidth / 80
    ),

    new plantOnWt(
      width * 0.65,
      height * 0.3,
      "물상추",
      3,
      50,
      windowWidth / 80
    ),
    new plantOnWt(
      width * 0.62,
      height * 0.4,
      "물상추",
      1,
      50,
      windowWidth / 80
    ),
    new plantOnWt(
      width * 0.55,
      height * 0.35,
      "물상추",
      1,
      50,
      windowWidth / 80
    )
  );

  mouse = Mouse.create(canvas.elt);
  mouse.pixelRatio = pixelDensity();
  let mouseConstraint = MouseConstraint.create(engine, {
    mouse,
    constraint: { stiffness: 1 },
  });
  Composite.add(engine.world, mouseConstraint);

  // SVG
  let svgDoc = new DOMParser().parseFromString(
    pond.join("\n"),
    "image/svg+xml"
  );
  paths = svgDoc.querySelectorAll("path");

  let svgDoc2 = new DOMParser().parseFromString(
    pond2.join("\n"),
    "image/svg+xml"
  );
  paths2 = svgDoc2.querySelectorAll("path");

  let svgDoc3 = new DOMParser().parseFromString(
    pond3.join("\n"),
    "image/svg+xml"
  );
  paths3 = svgDoc3.querySelectorAll("path");

  createWall(40);
  textFont(font);

  // 🌱 초기 글자만 생성
}

function draw() {
  Engine.update(engine);
  background("#a6d5b2");

  textSize(windowWidth / 40);
  fill("#62a973");
  for (let i = 0; i < 50; i++) {
    for (let j = 0; j < 40; j++) {
      text("*", 10 + svgScaleX * 16 * i, 10 + svgScaleY * 16 * j);
    }
  }

  // 연못 영역
  fill("#83cccb");
  noStroke();
  for (let p of paths) {
    beginShape();
    let verts = Matter.Svg.pathToVertices(p, 10);
    for (let v of verts) {
      vertex(v.x * svgScaleX + 0.08 * width, v.y * svgScaleY + 0.08 * height);
    }
    endShape(CLOSE);
  }
  fill("#74c4d2");
  noStroke();
  for (let p of paths2) {
    beginShape();
    let verts2 = Matter.Svg.pathToVertices(p, 10);
    for (let v of verts2) {
      vertex(v.x * svgScaleX + 0.105 * width, v.y * svgScaleY + 0.104 * height);
    }
    endShape(CLOSE);
  }
  fill("#5fb7ce");
  noStroke();
  for (let p of paths3) {
    beginShape();
    let verts3 = Matter.Svg.pathToVertices(p, 10);
    for (let v of verts3) {
      vertex(v.x * svgScaleX + 0.153 * width, v.y * svgScaleY + 0.152 * height);
    }
    endShape(CLOSE);
  }

  for (let r of reeds) {
    r.display();
  }

  for (let f of frogCluster) {
    f.update();
    f.display();
  }

  applyHandForces();
  /* 손 위치
  for (let hand of hands) {
    for (let k of hand.keypoints) {
      fill(0, 255, 0);
      noStroke();
      circle(k.x, k.y, 10);
    }
  }
*/
  // 물결
  for (let i = waves.length - 1; i >= 0; i--) {
    waves[i].update();
    waves[i].display();
    if (waves[i].isDead()) {
      waves.splice(i, 1);
    }
  }

  push(); // 스타일 저장
  textSize(width / 24);
  fill("#354e3cff");
  noStroke(); // 테두리
  text("식물을 클릭해보세요!", width * 0.15, height * 0.92);
  pop(); // 스타일 복원

  if (selectedPlant) {
    let info = plantInfo[selectedPlant] || "설명이 없습니다.";
    let fullText = selectedPlant + ": " + info;

    textSize(16);
    let words = fullText.split(" ");
    let padding = 20;

    let lines = [];
    let current = "";

    // 우선 자동으로 줄바꿈 처리
    for (let w of words) {
      if (textWidth(current + w + " ") < 300) {
        // 너무 길면 자동 줄바꿈
        current += w + " ";
      } else {
        lines.push(current);
        current = w + " ";
      }
    }
    lines.push(current);

    // 줄 중에서 가장 긴 줄의 width 계산
    let maxLineWidth = 0;
    for (let ln of lines) {
      maxLineWidth = max(maxLineWidth, textWidth(ln));
    }

    // 박스 width 는 가장 긴 줄 + padding
    let boxW = maxLineWidth + padding * 2;

    // height 도 자동
    let lineHeight = 25;
    let boxH = lines.length * lineHeight + padding * 2;

    // 박스 위치
    let boxX = infoBoxX + boxW / 2;
    let boxY = infoBoxY - boxH / 2;

    // 박스 그리기
    fill("#83cccb");
    stroke(255);
    strokeWeight(2);
    if (boxX + boxW > width) {
      rect(boxX - boxW * 1.5, boxY - boxH / 2, boxW, boxH, 20);
    } else {
      rect(boxX - boxW / 2, boxY - boxH / 2, boxW, boxH, 20);
    }

    // 텍스트 출력
    fill(0);
    noStroke();
    textAlign(LEFT, TOP);

    let ty = infoBoxY - boxH + padding;
    let tx = infoBoxX + padding;
    if (boxX + boxW > width) {
      for (let ln of lines) {
        text(ln, tx - boxW, ty);
        ty += lineHeight;
      }
    } else {
      for (let ln of lines) {
        text(ln, tx, ty);
        ty += lineHeight;
      }
    }
    //drawInfoBox();
  }
  /*랜덤스폰
  if (millis() - lastPlantSpawnTime > plantSpawnInterval) {
    spawnPlantNearSameType();
    lastPlantSpawnTime = millis();
  }*/
}

function applyHandForces() {
  for (let hand of hands) {
    let index = hand.keypoints[8]; // 검지 끝
    if (!index) continue;

    let hx = index.x * handScaleX;
    let hy = index.y * handScaleY;

    if (isPointInPond(hx, hy) && millis() - lastWaveTime > 200) {
      waves.push(new Wave(hx, hy));
      lastWaveTime = millis();
    }

    // 🌿 모든 갈대/식물에 공통 전달
    for (let r of reeds) {
      if (r.reactToHand) {
        r.reactToHand(hx, hy);
      }
    }
    for (let f of frogCluster) {
      if (f.reactToHand) f.reactToHand(hx, hy);
    }

    // 🔤 기존 글자 인터랙션 (유지)
    for (let letter of letters) {
      let dx = letter.body.position.x - hx;
      let dy = letter.body.position.y - hy;
      let d = dx * dx + dy * dy;

      if (d < 400) {
        Matter.Body.applyForce(letter.body, letter.body.position, {
          x: dx * 0.000003,
          y: dy * 0.000003,
        });
        letter.amp = lerp(letter.amp, 20, 0.2);
      } else {
        letter.amp = lerp(letter.amp, 8, 0.05);
      }
    }
  }
}

class Wave {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 5;
    this.alpha = 100;
    this.growth = random(1.5, 3); // 퍼지는 속도
  }

  update() {
    this.radius += this.growth;
    this.alpha -= 3; // 투명도 감소
  }

  display() {
    noFill();
    stroke(213, 247, 247, this.alpha);
    strokeWeight(2);
    circle(this.x, this.y, this.radius * 2);
  }

  isDead() {
    return this.alpha <= 0;
  }
}

function mousePressed() {
  let found = false;

  // 🌿 갈대 먼저 검사
  for (let r of reeds) {
    if (r.contains(mouseX, mouseY)) {
      selectedPlant = r.word;
      infoBoxX = mouseX;
      infoBoxY = mouseY;
      found = true;
      break;
    }
  }
  if (!found) {
    for (let f of frogCluster) {
      if (f.contains(mouseX, mouseY)) {
        selectedPlant = f.word;
        infoBoxX = mouseX;
        infoBoxY = mouseY;
        found = true;
        break;
      }
    }
  }

  // ❌ 아무것도 안 눌렀으면 해제
  if (!found) {
    selectedPlant = null;
    infoBoxX = null;
    infoBoxY = null;
  }
}

function createWall(t) {
  Composite.add(engine.world, [
    Bodies.rectangle(0, height / 2, t, height, { isStatic: true }),
    Bodies.rectangle(width, height / 2, t, height, { isStatic: true }),
    Bodies.rectangle(width / 2, 0, width, t, { isStatic: true }),
    Bodies.rectangle(width / 2, height, width, t, { isStatic: true }),
  ]);
}

class plantUdWt {
  constructor(x, y, word, count = 8, gap = windowWidth / 80) {
    this.points = [];
    this.word = word;

    this.windT = random(1000);
    this.windSpeed = random(0.002, 0.004);
    this.windAmp = random(0.00002, 0.00004); // ⭐ 힘의 크기

    for (let i = 0; i < count; i++) {
      let isBottom = i === count - 1; // ⭐ 위 고정 (방향 통일)
      this.baseX = x;
      this.baseY = y;
      this.t = random(1000);
      let body = Bodies.circle(x, y + i * gap, 2, {
        isStatic: isBottom,
        frictionAir: 0.02, // ⭐ 관성 줄이기
      });

      this.points.push(body);
      Composite.add(engine.world, body);

      if (i > 0) {
        let constraint = Matter.Constraint.create({
          bodyA: this.points[i - 1],
          bodyB: body,
          stiffness: 0.6, // ⭐ 더 말랑
          damping: 0.5, // ⭐ 튐 제거 핵심
          length: gap,
        });
        Composite.add(engine.world, constraint);
      }
    }
  }

  display() {
    this.windT += this.windSpeed;

    for (let i = 1; i < this.points.length; i++) {
      let p = this.points[i];
      Matter.Body.applyForce(p, p.position, {
        x: 0,
        y: -0.00001,
      });
      let ratio = i / (this.points.length - 1); // 위쪽이 더 약함

      let fx = sin(this.windT + i) * this.windAmp * ratio;
      let fy = cos(this.windT * 0.7 + i) * this.windAmp * 0.3 * ratio;

      Matter.Body.applyForce(p, p.position, {
        x: fx,
        y: fy,
      });
    }

    this.t += 0.01;

    textAlign(CENTER, CENTER);
    textSize(windowWidth / 150);
    fill("#354e3cff");

    for (let i = 0; i < this.points.length; i++) {
      let p = this.points[i];

      let ratio = i / (this.points.length - 1); // 위 0 → 아래 1
      let sway = sin(this.t + i * 0.4) * ratio * 3; // ⭐ 아주 작게

      text(this.word, p.position.x + sway, p.position.y);
    }
  }

  contains(mx, my) {
    textSize(15);
    let w = textWidth(this.word);
    let h = 18;

    for (let p of this.points) {
      let x = p.position.x;
      let y = p.position.y;

      if (
        mx > x - w / 2 &&
        mx < x + w / 2 &&
        my > y - h / 2 &&
        my < y + h / 2
      ) {
        return true;
      }
    }
    return false;
  }
  reactToHand(hx, hy) {
    for (let i = 1; i < this.points.length; i++) {
      let p = this.points[i];
      let d = dist(hx, hy, p.position.x, p.position.y);

      if (d < 25) {
        let f = map(d, 25, 0, 0.000001, 0.00001, true);
        Matter.Body.applyForce(p, p.position, {
          x: (p.position.x - hx) * f,
          y: (p.position.y - hy) * f,
        });
      }
    }
  }
}

class plantOtWt {
  constructor(x, y, word, count = 8, gap = windowWidth / 80) {
    this.word = word;
    this.count = count;
    this.gap = gap;

    this.floatT = random(1000);
    this.floatAmp = random(0.15, 0.3); // ⭐ 아주 작게
    this.floatSpeed = random(0.003, 0.006);

    this.follow = [];
    for (let i = 0; i < this.count; i++) {
      this.follow.push({
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        spring: 0.0, // 복원력
        damping: 0.4, // 감쇠 (0.9 이상이어야 출렁)
      });
    }

    // 🌱 기준점 (고정)
    this.baseX = x;
    this.baseY = y;

    // 🌱 현재 오프셋 (튕김의 주인공)
    this.offsetX = 0;
    this.offsetY = 0;

    // 🌱 속도
    this.vx = 1;
    this.vy = 1;

    // 🌱 탄성 세팅
    this.spring = 0.05; // ⭐ 복원력 (클수록 튕김)
    this.damping = 0.88; // ⭐ 감쇠 (작을수록 오래 튕김)
  }

  // ✋ 손에 의해 밀림
  reactToHand(hx, hy) {
    let dx = this.baseX - hx;
    let dy = this.baseY - hy * 0.5;
    let d = dist(hx, hy, this.baseX, this.baseY);

    if (d < 100) {
      let strength = map(d, 150, 0, 6, 20, true);

      // ⭐ 방향만 사용 (정규화)
      let len = sqrt(dx * dx + dy * dy) || 1;
      dx /= len;
      dy /= len;

      // ⭐ offset을 직접 밀기
      this.offsetX += dx * strength;
      this.offsetY += dy * strength;
    }
  }

  update() {
    // 혼자 나풀나풀 (확실히 보이게)
    this.floatT += this.floatSpeed;
    this.vx += sin(this.floatT) * 0.15;
    this.vy += cos(this.floatT * 0.8) * 0.1;

    // 🌾 복원력 (스프링)
    this.vx += -this.offsetX * this.spring;
    this.vy += -this.offsetY * this.spring;

    // 🌾 감쇠
    this.vx *= this.damping;
    this.vy *= this.damping;

    // 🌾 위치 갱신
    this.offsetX += this.vx;
    this.offsetY += this.vy;

    // 🌾 아래 글자들이 부드럽게 따라옴
    for (let i = 0; i < this.count; i++) {
      let ratio = 1 - i / (this.count - 1); // 아래 0 → 위 1

      // ⭐ 위로 갈수록 더 많이 움직임
      let bend = pow(ratio, 1.6);

      // ⭐ 살짝 휘어지는 곡선
      let curve = sin(ratio * PI) * this.offsetX * 0.4;

      let targetX = this.offsetX * bend + curve;
      let targetY = this.offsetY * bend;

      this.follow[i].x = lerp(this.follow[i].x, targetX, 0.15);
      this.follow[i].y = lerp(this.follow[i].y, targetY, 0.15);
    }
  }

  display() {
    this.update();

    textAlign(CENTER, CENTER);
    textSize(windowWidth / 120);
    fill("#354e3cff");

    for (let i = 0; i < this.count; i++) {
      let x = this.baseX + this.follow[i].x;
      let y = this.baseY + i * this.gap + this.follow[i].y;

      text(this.word, x, y);
    }
  }

  contains(mx, my) {
    textSize(15);
    let w = textWidth(this.word);
    let h = 18;

    for (let i = 0; i < this.count; i++) {
      let ratio = i / (this.count - 1);
      let x = this.baseX + this.offsetX * ratio;
      let y = this.baseY + i * this.gap + this.offsetY * ratio;

      if (
        mx > x - w / 2 &&
        mx < x + w / 2 &&
        my > y - h / 2 &&
        my < y + h / 2
      ) {
        return true;
      }
    }
    return false;
  }
}

class plantOnWt {
  constructor(
    cx,
    cy,
    word = "개구리밥",
    count = 7,
    radius = windowWidth / 40,
    ftsize
  ) {
    this.word = word;
    this.bodies = [];
    this.constraints = [];
    this.floatStrength = 1;
    this.ftsize = ftsize;

    // 🌱 원형 배치
    this.anchors = [];

    for (let i = 0; i < count; i++) {
      let angle = (TWO_PI / count) * i;
      let px = cx + cos(angle) * radius;
      let py = cy + sin(angle) * radius;

      let body = Bodies.circle(px, py, 6, {
        frictionAir: 0.15, // ⭐ 중요: 혼자 못 날아가게
        restitution: 0.2,
      });
      body.ftsize = ftsize;
      this.bodies.push(body);
      this.anchors.push({ x: px, y: py });
      Composite.add(engine.world, body);
    }

    // 🌐 이웃끼리 연결 (원형 링)
    for (let i = 0; i < count; i++) {
      let a = this.bodies[i];
      let b = this.bodies[(i + 1) % count];

      let c = Matter.Constraint.create({
        bodyA: a,
        bodyB: b,
        stiffness: 0.2,
        damping: 0.4,
        length: radius * 0.6,
      });

      Composite.add(engine.world, c);
      this.constraints.push(c);
    }

    // 🌐 대각선 연결 (메쉬 느낌)
    for (let i = 0; i < count; i++) {
      let a = this.bodies[i];
      let b = this.bodies[(i + 2) % count];

      let c = Matter.Constraint.create({
        bodyA: a,
        bodyB: b,
        stiffness: 0.08,
        damping: 0.4,
        length: radius,
      });

      Composite.add(engine.world, c);
      this.constraints.push(c);
    }
  }

  display() {
    textAlign(CENTER, CENTER);
    fill("#354e3cff");

    for (let b of this.bodies) {
      textSize(b.ftsize);
      text(this.word, b.position.x, b.position.y);
    }
  }

  reactToHand(hx, hy) {
    for (let b of this.bodies) {
      let d = dist(hx, hy, b.position.x, b.position.y);

      if (d < 40) {
        let f = map(d, 40, 0, 0.000002, 0.00001, true);

        Matter.Body.applyForce(b, b.position, {
          x: (b.position.x - hx) * f,
          y: (b.position.y - hy) * f,
        });
      }
    }
  }
  update() {
    let g = engine.world.gravity.y;

    for (let i = 0; i < this.bodies.length; i++) {
      let b = this.bodies[i];
      let a = this.anchors[i];

      // 🌊 중력 상쇄
      Matter.Body.applyForce(b, b.position, {
        x: 0,
        y: 0,
      });

      // 원래 자리로 끌어당기는 힘 (아주 약하게!)
      let dx = a.x - b.position.x;
      let dy = a.y - b.position.y;

      Matter.Body.applyForce(b, b.position, {
        x: dx * 0.00001,
        y: dy * 0.00001,
      });
    }
  }
  contains(mx, my) {
    textSize(this.ftsize || 15);
    let w = textWidth(this.word);
    let h = this.ftsize || 15;

    for (let b of this.bodies) {
      let x = b.position.x;
      let y = b.position.y;

      if (
        mx > x - w / 2 &&
        mx < x + w / 2 &&
        my > y - h / 2 &&
        my < y + h / 2
      ) {
        return true;
      }
    }
    return false;
  }
}
class plantOtWtTri {
  constructor(x, y, word, count = 10, gap = windowWidth / 90) {
    this.word = word;
    this.count = count;
    this.gap = gap;

    // 🌱 기준점
    this.baseX = x;
    this.baseY = y;

    // 🌱 공통 오프셋 (튕김의 핵심)
    this.offsetX = 0;
    this.offsetY = 0;
    this.vx = 0;
    this.vy = 0;

    this.spring = 0.05;
    this.damping = 0.88;

    // 🌬 혼자 흔들림
    this.floatT = random(1000);
    this.floatSpeed = random(0.003, 0.006);

    // 🌿 3갈래
    this.branchCount = 3;
    this.branches = [];

    for (let b = 0; b < this.branchCount; b++) {
      let branch = [];
      for (let i = 0; i < this.count; i++) {
        branch.push({ x: 0, y: 0 });
      }
      this.branches.push(branch);
    }

    // 🌿 갈래 벌어짐 각도
    this.spread = [-1, 0, 1]; // 좌 / 중앙 / 우
  }

  // ✋ 손에 밀리기
  reactToHand(hx, hy) {
    let dx = this.baseX - hx;
    let dy = this.baseY - hy;
    let d = dist(hx, hy, this.baseX, this.baseY);

    if (d < 100) {
      let strength = map(d, 140, 0, 8, 24, true);
      let len = sqrt(dx * dx + dy * dy) || 1;
      dx /= len;
      dy /= len;

      this.offsetX += dx * strength;
      this.offsetY += dy * strength;
    }
  }

  update() {
    // 🌬 혼자 흔들림
    this.floatT += this.floatSpeed;
    this.vx += sin(this.floatT) * 0.12;
    this.vy += cos(this.floatT * 0.9) * 0.08;

    // 🌾 복원
    this.vx += -this.offsetX * this.spring;
    this.vy += -this.offsetY * this.spring;

    this.vx *= this.damping;
    this.vy *= this.damping;

    this.offsetX += this.vx;
    this.offsetY += this.vy;

    // 🌿 갈래별 follow
    for (let b = 0; b < this.branchCount; b++) {
      for (let i = 0; i < this.count; i++) {
        let ratio = 1 - i / (this.count - 1); // 아래 → 위
        let bend = pow(ratio, 1.5);

        // ⭐ 갈래 퍼짐
        let spreadX = this.spread[b] * ratio * 30;

        // ⭐ 곡선
        let curve = sin(ratio * PI) * this.offsetX * 0.35 * this.spread[b];

        let tx = this.offsetX * bend + spreadX + curve;
        let ty = this.offsetY * bend;

        this.branches[b][i].x = lerp(this.branches[b][i].x, tx, 0.18);
        this.branches[b][i].y = lerp(this.branches[b][i].y, ty, 0.18);
      }
    }
  }

  display() {
    this.update();

    textAlign(CENTER, CENTER);
    textSize(windowWidth / 150);
    fill("#354e3cff");

    for (let b = 0; b < this.branchCount; b++) {
      for (let i = 0; i < this.count; i++) {
        let x = this.baseX + this.branches[b][i].x;
        let y = this.baseY + i * this.gap + this.branches[b][i].y;

        text(this.word, x, y);
      }
    }
  }

  contains(mx, my) {
    let w = textWidth(this.word);
    let h = 18;

    for (let b = 0; b < this.branchCount; b++) {
      for (let i = 0; i < this.count; i++) {
        let x = this.baseX + this.branches[b][i].x;
        let y = this.baseY + i * this.gap + this.branches[b][i].y;

        if (
          mx > x - w / 2 &&
          mx < x + w / 2 &&
          my > y - h / 2 &&
          my < y + h / 2
        ) {
          return true;
        }
      }
    }
    return false;
  }
}

class plantOtWtHd {
  constructor(x, y, word, count = 8, gap = windowWidth / 80) {
    this.word = word;
    this.count = count;
    this.gap = gap;

    this.floatT = random(1000);
    this.floatAmp = random(0.15, 0.3);
    this.floatSpeed = random(0.003, 0.006);

    this.follow = [];
    for (let i = 0; i < this.count; i++) {
      this.follow.push({
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        spring: 0.0,
        damping: 0.4,
      });
    }

    this.baseX = x;
    this.baseY = y;
    this.offsetX = 0;
    this.offsetY = 0;
    this.vx = 1;
    this.vy = 1;
    this.spring = 0.05;
    this.damping = 0.88;
  }

  reactToHand(hx, hy) {
    let dx = this.baseX - hx;
    let dy = this.baseY - hy * 0.5;
    let d = dist(hx, hy, this.baseX, this.baseY);

    if (d < 120) {
      let strength = map(d, 150, 0, 6, 20, true);
      let len = sqrt(dx * dx + dy * dy) || 1;
      dx /= len;
      dy /= len;

      this.offsetX += dx * strength;
      this.offsetY += dy * strength;
    }
  }

  update() {
    this.floatT += this.floatSpeed;
    this.vx += sin(this.floatT) * 0.15;
    this.vy += cos(this.floatT * 0.8) * 0.1;

    this.vx += -this.offsetX * this.spring;
    this.vy += -this.offsetY * this.spring;

    this.vx *= this.damping;
    this.vy *= this.damping;

    this.offsetX += this.vx;
    this.offsetY += this.vy;

    for (let i = 0; i < this.count; i++) {
      let ratio = 1 - i / (this.count - 1);
      let bend = pow(ratio, 1.6);
      let curve = sin(ratio * PI) * this.offsetX * 0.4;

      let targetX = this.offsetX * bend + curve;
      let targetY = this.offsetY * bend;

      this.follow[i].x = lerp(this.follow[i].x, targetX, 0.15);
      this.follow[i].y = lerp(this.follow[i].y, targetY, 0.15);
    }
  }

  display() {
    this.update();

    textAlign(CENTER, CENTER);
    fill("#354e3cff");

    for (let i = 0; i < this.count; i++) {
      let x = this.baseX + this.follow[i].x;
      let y = this.baseY + i * this.gap + this.follow[i].y;

      if (i < 3) {
        textSize((windowWidth / 150) * 1.5);
      } else {
        textSize(windowWidth / 150);
      }

      text(this.word, x, y);
    }
  }

  contains(mx, my) {
    textSize(15);
    let w = textWidth(this.word);
    let h = 18;

    for (let i = 0; i < this.count; i++) {
      let ratio = i / (this.count - 1);
      let x = this.baseX + this.offsetX * ratio;
      let y = this.baseY + i * this.gap + this.offsetY * ratio;

      if (
        mx > x - w / 2 &&
        mx < x + w / 2 &&
        my > y - h / 2 &&
        my < y + h / 2
      ) {
        return true;
      }
    }
    return false;
  }
}

function isPointInPond(mx, my) {
  for (let p of paths) {
    let verts = Matter.Svg.pathToVertices(p, 10);

    // 화면 좌표 → 연못 좌표로 보정
    let polygon = verts.map((v) => ({
      x: v.x * svgScaleX + 0.08 * width,
      y: v.y * svgScaleY + 0.08 * height,
    }));

    if (pointInPolygon(mx, my, polygon)) {
      return true;
    }
  }
  return false;
}
function pointInPolygon(x, y, polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    let xi = polygon[i].x,
      yi = polygon[i].y;
    let xj = polygon[j].x,
      yj = polygon[j].y;

    let intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;

    if (intersect) inside = !inside;
  }
  return inside;
}

function spawnPlantNearSameType() {
  // 🌱 어떤 그룹에서 뽑을지 랜덤
  let useReeds = random() < 0.6; // 갈대류가 많으니까 가중치 줘도 좋음

  if (useReeds && reeds.length > 0) {
    let target = random(reeds);

    // ✨ 살짝 옆 좌표
    let offsetX = random(-30, 30);
    let offsetY = random(-20, 20);

    let x = target.baseX + offsetX;
    let y = target.baseY + offsetY;

    // 🌾 클래스 타입별로 분기
    if (target instanceof plantOtWt) {
      reeds.push(new plantOtWt(x, y, target.word, target.count));
    } else if (target instanceof plantUdWt) {
      reeds.push(new plantUdWt(x, y, target.word, target.points.length));
    } else if (target instanceof plantOtWtTri) {
      reeds.push(new plantOtWtTri(x, y, target.word, target.count));
    } else if (target instanceof plantOtWtHd) {
      reeds.push(new plantOtWtHd(x, y, target.word, target.count));
    }
  } else if (frogCluster.length > 0) {
    let target = random(frogCluster);

    let center = getPlantCenter(target);

    let x = center.x + random(-40, 40);
    let y = center.y + random(-40, 40);

    frogCluster.push(
      new plantOnWt(
        x,
        y,
        target.word,
        target.bodies.length,
        random(30, 60),
        target.ftsize
      )
    );
  }
}
function getPlantCenter(plant) {
  let x = 0;
  let y = 0;

  for (let b of plant.bodies) {
    x += b.position.x;
    y += b.position.y;
  }

  return {
    x: x / plant.bodies.length,
    y: y / plant.bodies.length,
  };
}

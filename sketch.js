
let posisiX = 500;
let posisiY = 390;
let sudut = 0;
let ukuran = 1;
let cermin = 1;
let kemiringan = 0;

let waktuApi = 0;

// Posisi karakter Adu Du
let adudu1 = {
  x: 250,
  y: 300,
  ukuran: 0.8
};

let adudu2 = {
  x: 700,
  y: 350,
  ukuran: 0.7
};

// ===============================
// SETUP
// ===============================

function setup() {
  createCanvas(900, 650);
  angleMode(RADIANS);
}

// ===============================
// DRAW UTAMA
// ===============================

function draw() {
  gambarLatar();

  // Judul
  noStroke();
  fill(255);
  textAlign(CENTER);
  textSize(25);
  textStyle(BOLD);
  text("AIRCRAFT 2D SIMULATOR", width / 2, 35);

  fill(160, 190, 220);
  textSize(12);
  textStyle(NORMAL);
  text("SIMULASI TRANSFORMASI GEOMETRI", width / 2, 58);

  // Animasi api
  waktuApi += 0.15;

  // Gambar pesawat dengan transformasi
  push();

  translate(posisiX, posisiY);
  rotate(sudut);
  scale(ukuran * cermin, ukuran);
  shearX(kemiringan);

  gambarPesawat();

  pop();

  // Karakter melayang
  animasiAduDu();

  // Panel informasi
  gambarPanelKontrol();
}

// ===============================
// LATAR BELAKANG
// ===============================

function gambarLatar() {
  background(5, 12, 35);

  // Bintang
  randomSeed(10);
  noStroke();

  for (let i = 0; i < 90; i++) {
    fill(180, 210, 255, 150);
    circle(random(width), random(height), random(1, 3));
  }

  // Grid
  stroke(30, 65, 110, 65);
  strokeWeight(1);

  for (let x = 0; x < width; x += 45) {
    line(x, 80, x, height);
  }

  for (let y = 80; y < height; y += 45) {
    line(0, y, width, y);
  }

  // Garis horizon
  stroke(40, 160, 230, 100);
  line(0, 480, width, 480);

  // Bulan
  noStroke();
  fill(190, 210, 240, 100);
  circle(800, 230, 75);

  fill(5, 12, 35);
  circle(820, 215, 65);
}

// ===============================
// GAMBAR PESAWAT
// ===============================

function gambarPesawat() {

  // Api di belakang pesawat
  gambarApi();

  // Sayap belakang
  noStroke();
  fill(30, 65, 110);

  beginShape();
  vertex(-85, -5);
  vertex(-165, -95);
  vertex(-110, 5);
  vertex(-160, 90);
  vertex(-80, 20);
  endShape(CLOSE);

  // Sayap utama
  fill(45, 110, 165);

  beginShape();
  vertex(-45, -12);
  vertex(-100, -125);
  vertex(25, -35);
  vertex(80, -25);
  vertex(25, 0);
  vertex(80, 25);
  vertex(25, 35);
  vertex(-100, 125);
  vertex(-45, 12);
  endShape(CLOSE);

  // Badan pesawat
  fill(115, 155, 185);

  beginShape();
  vertex(-155, 0);
  vertex(-110, -18);
  vertex(90, -20);
  vertex(145, 0);
  vertex(90, 20);
  vertex(-110, 18);
  endShape(CLOSE);

  // Bagian atas badan
  fill(185, 205, 220);

  beginShape();
  vertex(-110, -12);
  vertex(90, -14);
  vertex(145, 0);
  vertex(90, 7);
  vertex(-110, 8);
  endShape(CLOSE);

  // Hidung pesawat
  fill(220, 230, 240);

  beginShape();
  vertex(90, -14);
  vertex(170, 0);
  vertex(90, 14);
  endShape(CLOSE);

  // Kokpit
  fill(10, 45, 85);
  stroke(100, 210, 255);
  strokeWeight(2);

  beginShape();
  vertex(15, -13);
  vertex(65, -11);
  vertex(88, 0);
  vertex(65, 11);
  vertex(15, 10);
  vertex(-5, 0);
  endShape(CLOSE);

  // Detail kokpit
  stroke(100, 200, 255);
  line(25, -8, 65, -7);

  // Ekor atas
  noStroke();
  fill(35, 85, 135);

  beginShape();
  vertex(-110, -10);
  vertex(-145, -75);
  vertex(-70, -20);
  endShape(CLOSE);

  // Ekor bawah
  fill(35, 85, 135);

  beginShape();
  vertex(-110, 10);
  vertex(-145, 75);
  vertex(-70, 20);
  endShape(CLOSE);

  // Garis detail badan
  stroke(35, 75, 110);
  strokeWeight(2);
  line(-80, 0, 75, 0);

  // Lampu pesawat
  noStroke();

  fill(0, 220, 255);
  circle(-120, -8, 5);

  fill(255, 70, 50);
  circle(-120, 8, 5);
}

// ===============================
// API PESAWAT
// ===============================

function gambarApi() {
  push();

  let gerak = sin(waktuApi) * 8;
  let panjangApi = 75 + gerak;

  noStroke();

  // Cahaya api
  fill(255, 70, 0, 70);
  ellipse(
    -155 - panjangApi / 2,
    0,
    panjangApi + 45,
    65
  );

  // Api luar
  fill(255, 75, 0);

  beginShape();
  vertex(-125, -18);
  vertex(-125 - panjangApi, 0);
  vertex(-125, 18);
  endShape(CLOSE);

  // Api tengah
  fill(255, 170, 0);

  beginShape();
  vertex(-125, -11);
  vertex(-125 - panjangApi * 0.75, 0);
  vertex(-125, 11);
  endShape(CLOSE);

  // Api dalam
  fill(255, 245, 120);

  beginShape();
  vertex(-125, -5);
  vertex(-125 - panjangApi * 0.45, 0);
  vertex(-125, 5);
  endShape(CLOSE);

  pop();
}

// ===============================
// KARAKTER ADU DU
// ===============================

function gambarAduDu(x, y, s) {
  push();

  translate(x, y);
  scale(s);

  // Efek cahaya karakter
  noStroke();
  fill(100, 255, 100, 30);
  ellipse(0, 15, 85, 105);

  // Telinga
  fill(90, 190, 70);
  ellipse(-23, -35, 13, 28);
  ellipse(23, -35, 13, 28);

  // Kepala
  fill(120, 220, 90);
  ellipse(0, -20, 48, 48);

  // Mata
  fill(255);
  ellipse(-10, -24, 16, 19);
  ellipse(10, -24, 16, 19);

  // Bola mata
  fill(20, 35, 25);
  circle(-10, -23, 7);
  circle(10, -23, 7);

  // Alis
  stroke(40, 100, 40);
  strokeWeight(2);
  line(-17, -36, -5, -34);
  line(5, -34, 17, -36);

  // Mulut
  noFill();
  stroke(30, 80, 40);
  strokeWeight(2);
  arc(0, -10, 15, 9, 0, PI);

  // Badan
  noStroke();
  fill(45, 65, 145);
  rect(-18, 2, 36, 42, 9);

  // Bagian dada
  fill(80, 120, 200);
  rect(-10, 8, 20, 15, 4);

  // Tangan
  stroke(120, 220, 90);
  strokeWeight(7);
  line(-16, 12, -29, 25);
  line(16, 12, 29, 25);

  // Kaki
  stroke(40, 50, 110);
  strokeWeight(8);
  line(-8, 42, -13, 55);
  line(8, 42, 13, 55);

  // Sepatu
  stroke(20, 25, 65);
  strokeWeight(7);
  line(-13, 55, -20, 56);
  line(13, 55, 20, 56);

  pop();
}

// ===============================
// ANIMASI ADU DU
// ===============================

function animasiAduDu() {

  // Karakter pertama
  let x1 = adudu1.x +
    sin(frameCount * 0.025) * 45;

  let y1 = adudu1.y +
    cos(frameCount * 0.04) * 35;

  // Karakter kedua
  let x2 = adudu2.x +
    sin(frameCount * 0.03) * 40;

  let y2 = adudu2.y +
    cos(frameCount * 0.035) * 30;

  gambarAduDu(x1, y1, adudu1.ukuran);
  gambarAduDu(x2, y2, adudu2.ukuran);
}

// ===============================
// PANEL KEYBOARD CONTROL
// ===============================

function gambarPanelKontrol() {

  // Panel atas
  noStroke();
  fill(10, 25, 55, 230);
  rect(20, 80, 860, 85, 12);

  fill(0, 210, 255);
  textAlign(CENTER);
  textSize(15);
  textStyle(BOLD);
  text("KEYBOARD CONTROL", 450, 105);

  fill(230);
  textSize(12);
  textStyle(NORMAL);

  text("W A S D : Translasi", 150, 140);
  text("R : Rotasi", 330, 140);
  text("+ / - : Scaling", 470, 140);
  text("X : Refleksi", 620, 140);
  text("H : Shearing", 770, 140);

  // Panel Flight Status
  fill(10, 25, 55, 220);
  rect(20, 190, 190, 180, 12);

  fill(0, 210, 255);
  textAlign(LEFT);
  textSize(14);
  textStyle(BOLD);
  text("FLIGHT STATUS", 35, 215);

  fill(220);
  textSize(12);
  textStyle(NORMAL);

  text("Position X : " + round(posisiX), 35, 245);
  text("Position Y : " + round(posisiY), 35, 270);
  text("Rotation   : " + round(degrees(sudut)) + "°", 35, 295);
  text("Scale      : " + ukuran.toFixed(2), 35, 320);
  text("Shear      : " + kemiringan.toFixed(2), 35, 345);

  // Footer
  fill(120, 190, 230);
  textAlign(CENTER);
  textSize(11);
  text("2D GEOMETRIC TRANSFORMATION", 450, 630);
}

// ===============================
// KONTROL KEYBOARD
// ===============================

function keyPressed() {

  // Translasi
  if (key === 'w' || key === 'W') {
    posisiY -= 15;
  }

  if (key === 's' || key === 'S') {
    posisiY += 15;
  }

  if (key === 'a' || key === 'A') {
    posisiX -= 15;
  }

  if (key === 'd' || key === 'D') {
    posisiX += 15;
  }

  // Rotasi
  if (key === 'r' || key === 'R') {
    sudut += PI / 12;
  }

  // Scaling
  if (key === '+' || key === '=') {
    ukuran += 0.1;
  }

  if (key === '-') {
    ukuran = max(0.2, ukuran - 0.1);
  }

  // Refleksi
  if (key === 'x' || key === 'X') {
    cermin *= -1;
  }

  // Shearing
  if (key === 'h' || key === 'H') {
    kemiringan += 0.1;

    if (kemiringan > 0.5) {
      kemiringan = 0;
    }
  }

  return false;
}

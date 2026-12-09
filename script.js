<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>Kejutan Ulang Tahun</title>
<meta name="claude:search" content="Halaman kejutan ulang tahun interaktif untuk dibuka di HP. Ada tirai biru yang dibuka, foto yang disobek, game lari menghindari monster, kue dengan lilin yang ditiup, lalu video ucapan. Mirip kartu ucapan digital bergaya game.">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=1, user-scalable=no">
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css?v=5">
</head>
<body>
<div id="app">

  <!-- tahap 2: foto aib -> robek -> glow up -->
  <section class="stage" id="photoStage">
    <div id="box">
      <img class="under" id="p2" alt="Foto glow up" src="assets/image1.jpg">
      <div class="half" id="hB"></div>
      <div class="half" id="hT"></div>
      <div class="spark hide" id="spark"></div>
    </div>
    <p id="cap">Arsip aib 📁</p>
    <div id="hint">⬅ geser untuk robek fotonya</div>
  </section>

  <!-- tahap 3: game -->
  <section class="stage hide" id="game">
    <canvas id="cv"></canvas>
    <div id="hud"><span id="hearts">❤️❤️❤️</span><div id="bar"><b></b></div><span>🏁</span></div>
    <div id="intro">Awas, ada monster! Lompati &amp; tundukin rintangannya 👹</div>
    <div id="tip"></div>
    <div id="ctr"><button id="bDuck">TUNDUK ⬇</button><button id="bJump">LOMPAT ⬆</button></div>
    <div id="over" class="hide"><div>Ketangkep monster 👹</div><button class="btn" id="retry">Coba lagi</button></div>
  </section>

  <!-- tahap 4: kue & video -->
  <section class="stage hide" id="cakeStage">
    <h2 id="cakeTitle">Tiup lilinnya 🕯️</h2>
    <div id="cake">
      <div class="candles" id="candles"></div>
      <div class="t1"></div><div class="t2"></div><div class="t3"></div><div class="pl"></div>
    </div>
    <div id="cakeHint">Pencet lilinnya untuk meniup 👆</div>
    <div id="gift"><div class="lid"><span>🎀</span></div><div class="gb"></div></div>
    <div id="vid"><video id="v" src="assets/video1.mp4" controls playsinline preload="metadata"></video></div>
  </section>

  <!-- tirai -->
  <section class="stage" id="curtain">
    <div class="panel l"></div><div class="panel r"></div>
    <div class="ctext"><h1>Ada kejutan buat kamu 🎁</h1><button class="btn pulse" id="open">Pencet di sini</button></div>
  </section>

  <div id="black"></div>
</div>
<audio id="s1" src="assets/audio1.mp3" preload="auto"></audio>
<audio id="s2" src="assets/audio2.mp3" preload="auto"></audio>
<audio id="s3" src="assets/audio3.mp3" preload="auto" loop></audio>
<audio id="s4" src="assets/audio4.mp3" preload="auto"></audio>

<script src="script.js?v=5"></script>
</body>
</html>

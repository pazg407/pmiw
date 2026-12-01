//Serena Gerace - https://youtu.be/FeW6joVAjd8?si=FyoE_GGyWMCBMdEH
//María Paz García - https://www.youtube.com/watch?v=hC_NK5ANebk
//comisión 1
//"el jardin de senderos que se bifurcan" (pahtalla en la q yutsun decide esperar el tren y los secuaces lo encuentran)

let yutsun=[];
let yutsunataca=[];
let yutsunsalto = [];
let secuaces=[];
let secuacesataca = [];
let juego;
let fondo;
let fuente
let vidasjugador=[];
let muerte = [];
let pantallainicio;
let controles;
let musica, musicon, musicoff;

function setup() {
  createCanvas(800, 400);
  juego = new principal();
  textFont (fuente);
}

function preload() {
  for (let i=0; i<10; i++) {
    yutsun[i] = loadImage("data/yutsun"+i+".png");
  }
  for (let i=0; i<6; i++) {
    yutsunataca[i] = loadImage("data/golpe"+i+".png");
  }
  for (let i=0; i<9; i++) {
    secuaces[i] = loadImage("data/secuaz"+i+".png");
  }
  for (let i=0; i<9; i++) {
    secuacesataca[i] = loadImage("data/ataque"+i+".png");
  }
  for (let i=0; i<6; i++) {
    vidasjugador[i] = loadImage("data/vidas" +i+ ".png");
  }
  for (let i = 0; i < 3; i++) {
    muerte[i] = loadImage("data/muerte" + i + ".png");
  }
  for (let i = 0; i < 4; i++) {
    yutsunsalto[i] = loadImage("data/salto" + i + ".png");
  }
  fuente=loadFont ("data/fuente.ttf");
  fondo=loadImage("data/fondo.png");
  pantallainicio = loadImage("data/inicio.png");
  controles= loadImage("data/controles.png");
  musicoff = loadImage("data/musicaoff.png");
  musicon= loadImage("data/musicaon.png");
  musica= loadSound("data/musica.mp3");
}
function draw() {
  background(60);
  juego.dibujar();
}

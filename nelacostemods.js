/* nelacoste-mods — всё в одном файле (js + css + картинки + шрифты) */
(function () {
  if (window.__nelacosteModsLoaded) return;
  window.__nelacosteModsLoaded = true;

  const ASSETS = {};
  const CSS = "\nbody {\n  font-family: var(--font-famaly-all);\n}\n\n.nelacoste-mods-prev-mn {\n  pointer-events: none; \n  width: 11vh;\n  height: 3vh;\n  margin-left: 2vh;\n}\n\n#app .hud-radmir-radar {\n  overflow: hidden;\n  width: 23vh;\n  height: 23vh;\n  left: 6vh;\n  bottom: 5vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transform: scale3d(0.9, 0.9, 1);\n  transform-origin: 0% 100% 0px;\n}\n#app .hud-radmir-radar__radar,\n#app .hud-hassle-map,\n#app .hud-hassle-map .map-mask {\n  border-radius: 0;\n}\n#app .hud-radmir-radar__radar > img,\n#app .hud-hassle-map > img {\n  display: none;\n}\n#app .hud-hassle-map .map-mask {\nheight: 155% !important;\nwidth: 155% !important;\n}\n#app .hud-radmir-wanted {\ndisplay: none;\n}\n\n@font-face {\nfont-family: GothamPro;\nsrc: url(nelacoste-mods/font/GothamPro-Black.ttf) format(\"truetype\");\nfont-weight: 900;\nfont-style: normal;\n}\n@font-face {\nfont-family: GothamPro;\nsrc: url(nelacoste-mods/font/GothamPro-BlackItalic.ttf) format(\"truetype\");\nfont-weight: 900;\nfont-style: italic;\n}\n@font-face {\nfont-family: GothamPro;\nsrc: url(nelacoste-mods/font/GothamPro-Bold.ttf) format(\"truetype\");\nfont-weight: 700;\nfont-style: normal;\n}\n@font-face {\nfont-family: GothamPro;\nsrc: url(nelacoste-mods/font/GothamPro-Medium.ttf) format(\"truetype\");\nfont-weight: 500;\nfont-style: normal;\n}\n@font-face {\nfont-family: GothamPro;\nsrc: url(nelacoste-mods/font/GothamPro.ttf) format(\"truetype\");\nfont-weight: 400;\nfont-style: normal;\n}\n@font-face {\nfont-family: GothamPro;\nsrc: url(nelacoste-mods/font/GothamPro-Light.ttf) format(\"truetype\");\nfont-weight: 300;\nfont-style: normal;\n}\n@font-face {\nfont-family: GothamPro;\nsrc: url(nelacoste-mods/font/GothamPro-LightItalic.ttf) format(\"truetype\");\nfont-weight: 300;\nfont-style: italic;\n}\n@font-face {\nfont-family: ALSRubl;\nsrc: url(nelacoste-mods/font/ALSRubl.ttf) format(\"truetype\");\nfont-weight: 400;\nfont-style: normal;\n}\n@font-face {\n  font-family: SAfonts;\n  font-weight: 600;\n  font-style: normal;\n  src: url(nelacoste-mods/font/SAfonts-Regular.ttf) format(\"truetype\");\n}\n@font-face {\n  font-family: \"BankGothic\";\n  font-weight: 500;\n  font-style: normal;\n  src: url(nelacoste-mods/font/BankGothicRUSSMedium.ttf) format(\"truetype\");\n}\n@font-face {\n  font-family: \"PricedownRus\";\n  font-weight: normal;\n  font-style: normal;\n  src: url(nelacoste-mods/font/PricedownRus.ttf) format(\"truetype\");\n}\n\n:root {\n--bg: #000;\n  --bg-20: #00000033;\n  --bg-40: #00000066;\n  --bg-50: #00000080;\n  --bg-60: #00000099;\n  --bg-80: #000000cc;\n  \n--color: #fff;\n  --color-10: #ffffff1a;\n  --color-30: #ffffff4d;\n\n--font-famaly-all: GothamPro, \"Open Sans\";\n\n--add-bg: #000000cc;\n--add-bg-2: black;\n--progress-bg: black;\n--item-select-active: #85171a;\n--item-color-shadow: #85171a99;\n--color-buttom-active: #00800066;\n--color-buttom-hover: #0080001a;\n--border-container: 0.1852vh solid #fff;\n--border-container-active: 0.1852vh solid #85171a;\n--border-seriy: 0.3704vh solid #797778;\n--border-bottom-white: 0.4630vh solid #ffffff1a;\n--add-text: white;\n}\n\n.nelacoste-mods-hud {  \n  width: 100vw;\n  height: 100vh;\n  pointer-events: none;\n  z-index: -1;\n}\n.nelacoste-mods-hud-base {\n  transform-origin: top right;\n  position: absolute;\n  right: 0;\n  top: 0;\n}\n\n.nelacoste-mods-hud__radar-border {\n  position: absolute;\n  transform-origin: bottom left;\n  left: 4.8vh;\n  bottom: 3.8vh;\n}\n.nelacoste-mods-radar__images {\n  width: 23.1vh;\n  height: 23.1vh;\n}\n\n.nelacoste-mods-hud__green-zone {\n  position: absolute;\n  transform-origin: bottom right;\n  right: 8vh ;\n  bottom: 5vh;\n  transition: all .35s ease;\n  z-index: -1;\n}\n.nelacoste-mods-green-zone__image {\n  width: 11.3889vh;\n  height: 4.8148vh;\n}\n\n.nelacoste-mods-hud__logo {\n  position: absolute;\n  top: 1vh;\n  right: 4.7222vh;\n  transform-origin: top right;\n}\n.nelacoste-mods-logo__bonus {\n  background-color: #000;\n  right: -1.2963vh;\n  \n  top: 3.7037vh;\n  font-style: normal;\n  width: 2.9630vh;\n  height: 2.9630vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.4815vh;\n  color: #fff;\n  font-weight: 700;\n  position: absolute;\n  border-radius: 50%;\n  font-weight: 900;\n}\n.nelacoste-mods-logo__image {\n\n  background-size: contain;\n  background-repeat: no-repeat;\n  background-position: right;  \n  width: 20.9259vh;\n  height: 5.5556vh;\n}\n\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"1\"] {\n  background-image: url(nelacoste-mods/img/logo-1/1.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"2\"] {\n  background-image: url(nelacoste-mods/img/logo-1/2.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"3\"] {\n  background-image: url(nelacoste-mods/img/logo-1/3.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"4\"] {\n  background-image: url(nelacoste-mods/img/logo-1/4.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"5\"] {\n  background-image: url(nelacoste-mods/img/logo-1/5.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"6\"] {\n  background-image: url(nelacoste-mods/img/logo-1/6.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"7\"] {\n  background-image: url(nelacoste-mods/img/logo-1/7.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"8\"] {\n  background-image: url(nelacoste-mods/img/logo-1/8.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"9\"] {\n  background-image: url(nelacoste-mods/img/logo-1/9.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"10\"] {\n  background-image: url(nelacoste-mods/img/logo-1/10.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"11\"] {\n  background-image: url(nelacoste-mods/img/logo-1/11.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"12\"] {\n  background-image: url(nelacoste-mods/img/logo-1/12.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"13\"] {\n  background-image: url(nelacoste-mods/img/logo-1/13.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"14\"] {\n  background-image: url(nelacoste-mods/img/logo-1/14.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"15\"] {\n  background-image: url(nelacoste-mods/img/logo-1/15.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"16\"] {\n  background-image: url(nelacoste-mods/img/logo-1/16.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"17\"] {\n  background-image: url(nelacoste-mods/img/logo-1/17.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"18\"] {\n  background-image: url(nelacoste-mods/img/logo-1/18.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"19\"] {\n  background-image: url(nelacoste-mods/img/logo-1/19.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"20\"] {\n  background-image: url(nelacoste-mods/img/logo-1/20.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"21\"] {\n  background-image: url(nelacoste-mods/img/logo-1/21.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"22\"] {\n  background-image: url(nelacoste-mods/img/logo-1/22.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"23\"] {\n  background-image: url(nelacoste-mods/img/logo-1/23.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"24\"] {\n  background-image: url(nelacoste-mods/img/logo-1/24.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"25\"] {\n  background-image: url(nelacoste-mods/img/logo-1/25.png);\n}\n\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"1\"] {\n  background-image: url(nelacoste-mods/img/logo-2/1.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"2\"] {\n  background-image: url(nelacoste-mods/img/logo-2/2.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"3\"] {\n  background-image: url(nelacoste-mods/img/logo-2/3.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"4\"] {\n  background-image: url(nelacoste-mods/img/logo-2/4.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"5\"] {\n  background-image: url(nelacoste-mods/img/logo-2/5.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"6\"] {\n  background-image: url(nelacoste-mods/img/logo-2/6.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"7\"] {\n  background-image: url(nelacoste-mods/img/logo-2/7.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"8\"] {\n  background-image: url(nelacoste-mods/img/logo-2/8.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"9\"] {\n  background-image: url(nelacoste-mods/img/logo-2/9.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"10\"] {\n  background-image: url(nelacoste-mods/img/logo-2/10.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"11\"] {\n  background-image: url(nelacoste-mods/img/logo-2/11.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"12\"] {\n  background-image: url(nelacoste-mods/img/logo-2/12.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"13\"] {\n  background-image: url(nelacoste-mods/img/logo-2/13.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"14\"] {\n  background-image: url(nelacoste-mods/img/logo-2/14.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"15\"] {\n  background-image: url(nelacoste-mods/img/logo-2/15.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"16\"] {\n  background-image: url(nelacoste-mods/img/logo-2/16.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"17\"] {\n  background-image: url(nelacoste-mods/img/logo-2/17.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"18\"] {\n  background-image: url(nelacoste-mods/img/logo-2/18.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"19\"] {\n  background-image: url(nelacoste-mods/img/logo-2/19.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"20\"] {\n  background-image: url(nelacoste-mods/img/logo-2/20.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"21\"] {\n  background-image: url(nelacoste-mods/img/logo-2/21.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"22\"] {\n  background-image: url(nelacoste-mods/img/logo-2/22.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"23\"] {\n  background-image: url(nelacoste-mods/img/logo-2/23.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"24\"] {\n  background-image: url(nelacoste-mods/img/logo-2/24.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"25\"] {\n  background-image: url(nelacoste-mods/img/logo-2/25.png);\n}\n\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"1\"] {\n  background-image: url(nelacoste-mods/img/logo-3/1.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"2\"] {\n  background-image: url(nelacoste-mods/img/logo-3/2.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"3\"] {\n  background-image: url(nelacoste-mods/img/logo-3/3.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"4\"] {\n  background-image: url(nelacoste-mods/img/logo-3/4.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"5\"] {\n  background-image: url(nelacoste-mods/img/logo-3/5.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"6\"] {\n  background-image: url(nelacoste-mods/img/logo-3/6.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"7\"] {\n  background-image: url(nelacoste-mods/img/logo-3/7.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"8\"] {\n  background-image: url(nelacoste-mods/img/logo-3/8.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"9\"] {\n  background-image: url(nelacoste-mods/img/logo-3/9.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"10\"] {\n  background-image: url(nelacoste-mods/img/logo-3/10.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"11\"] {\n  background-image: url(nelacoste-mods/img/logo-3/11.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"12\"] {\n  background-image: url(nelacoste-mods/img/logo-3/12.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"13\"] {\n  background-image: url(nelacoste-mods/img/logo-3/13.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"14\"] {\n  background-image: url(nelacoste-mods/img/logo-3/14.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"15\"] {\n  background-image: url(nelacoste-mods/img/logo-3/15.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"16\"] {\n  background-image: url(nelacoste-mods/img/logo-3/16.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"17\"] {\n  background-image: url(nelacoste-mods/img/logo-3/17.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"18\"] {\n  background-image: url(nelacoste-mods/img/logo-3/18.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"19\"] {\n  background-image: url(nelacoste-mods/img/logo-3/19.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"20\"] {\n  background-image: url(nelacoste-mods/img/logo-3/20.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"21\"] {\n  background-image: url(nelacoste-mods/img/logo-3/21.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"22\"] {\n  background-image: url(nelacoste-mods/img/logo-3/22.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"23\"] {\n  background-image: url(nelacoste-mods/img/logo-3/23.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"24\"] {\n  background-image: url(nelacoste-mods/img/logo-3/24.png);\n}\n.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server=\"25\"] {\n  background-image: url(nelacoste-mods/img/logo-3/25.png);\n}\n\n.nelacoste-mods-hud__weapon {\n  position: absolute;\n  top: 4.5370vh;\n  right: 26.6667vh;\n  \n}\n.nelacoste-mods-weapon__icon {\n\n  height: 12.8704vh;\n  width: 12.8704vh;\n}\n.nelacoste-mods-weapon__ammo {\n  position: absolute;\n  right: -2.5926vh;\n  top: 10.0000vh;\n  color: #c8e0fa;\n  width: 18.5185vh;\n  text-align: center;\n  display: flex;\n  flex-direction: row;\n  align-items: flex-end;\n  justify-content: center;\n  \n}\n.nelacoste-mods-weapon__ammo #nelacoste-mods-ammo__in-clip,\n.nelacoste-mods-weapon__ammo #nelacoste-mods-ammo__total {\n  font-family: GothamPro;\n  font-weight: 900;\n  font-size: 2.3148vh;\n  text-shadow: 0 -0.1852vh 0 #000000, 0 -0.1852vh 0 #000000, 0 0.1852vh 0 #000000,\n    0 0.1852vh 0 #000000, -0.1852vh 0 0 #000000, 0.1852vh 0 0 #000000, -0.1852vh 0 0 #000000,\n    0.1852vh 0 0 #000000, -0.0926vh -0.1852vh 0 #000000, 0.0926vh -0.1852vh 0 #000000, -0.0926vh 0.1852vh 0 #000000,\n    0.0926vh 0.1852vh 0 #000000, -0.1852vh -0.0926vh 0 #000000, 0.1852vh -0.0926vh 0 #000000,\n    -0.1852vh 0.0926vh 0 #000000, 0.1852vh 0.0926vh 0 #000000, -0.1852vh -0.1852vh 0 #000000,\n    0.1852vh -0.1852vh 0 #000000, -0.1852vh 0.1852vh 0 #000000, 0.1852vh 0.1852vh 0 #000000,\n    -0.1852vh -0.1852vh 0 #000000, 0.1852vh -0.1852vh 0 #000000, -0.1852vh 0.1852vh 0 #000000, 0.1852vh 0.1852vh 0 #000;\n}\n.nelacoste-mods-weapon__ammo #nelacoste-mods-ammo__total::before {\n  content: \"-\";\n  margin-right: 0.3704vh;\n}\n\n.nelacoste-mods-hud__wanted {\n  position: absolute;\n  right: 8.7037vh;\n  top: 22.6852vh;\n}\n.nelacoste-mods-wanted__row {\n  display: flex;\n  flex-direction: row;\n}\n.nelacoste-mods-wanted__row > img {\n  width: 5.0926vh;\n  height: 5.0926vh;\n}\n.nelacoste-mods-hud__wanted--always-show .nelacoste-mods-wanted__inactive {\n  opacity: 0;\n}\n\n.nelacoste-mods-hud__cash {\n  position: absolute;\n  right: 8.8889vh;\n  top: 16.0185vh;\n  transform: scale(1, 0.85);\n  display: inline-flex;\n  align-items: center;\n}\n.nelacoste-mods-hud__cash #nelacoste-mods-cash__value::before {\n  position: absolute;\n  content: \"j\";\n  font-family: \"ALSRubl\";\n  left: -3.8889vh;\n  z-index: -1;\n  margin-top: 0.2778vh;\n  color: #36662c;\n  text-shadow: 0 -0.4630vh 0 #000300, 0 -0.4630vh 0 #000300, 0 0.4630vh 0 #000300,\n    0 0.4630vh 0 #000300, -0.4630vh 0 0 #000300, 0.4630vh 0 0 #000300, -0.4630vh 0 0 #000300,\n    0.4630vh 0 0 #000300, -0.0926vh -0.4630vh 0 #000300, 0.0926vh -0.4630vh 0 #000300, -0.0926vh 0.4630vh 0 #000300,\n    0.0926vh 0.4630vh 0 #000300, -0.4630vh -0.0926vh 0 #000300, 0.4630vh -0.0926vh 0 #000300,\n    -0.4630vh 0.0926vh 0 #000300, 0.4630vh 0.0926vh 0 #000300, -0.1852vh -0.4630vh 0 #000300,\n    0.1852vh -0.4630vh 0 #000300, -0.1852vh 0.4630vh 0 #000300, 0.1852vh 0.4630vh 0 #000300,\n    -0.4630vh -0.1852vh 0 #000300, 0.4630vh -0.1852vh 0 #000300, -0.4630vh 0.1852vh 0 #000300,\n    0.4630vh 0.1852vh 0 #000300, -0.2778vh -0.4630vh 0 #000300, 0.2778vh -0.4630vh 0 #000300,\n    -0.2778vh 0.4630vh 0 #000300, 0.2778vh 0.4630vh 0 #000300, -0.4630vh -0.2778vh 0 #000300,\n    0.4630vh -0.2778vh 0 #000300, -0.4630vh 0.2778vh 0 #000300, 0.4630vh 0.2778vh 0 #000300,\n    -0.3704vh -0.4630vh 0 #000300, 0.3704vh -0.4630vh 0 #000300, -0.3704vh 0.4630vh 0 #000300,\n    0.3704vh 0.4630vh 0 #000300, -0.4630vh -0.3704vh 0 #000300, 0.4630vh -0.3704vh 0 #000300,\n    -0.4630vh 0.3704vh 0 #000300, 0.4630vh 0.3704vh 0 #000300, -0.4630vh -0.4630vh 0 #000300,\n    0.4630vh -0.4630vh 0 #000300, -0.4630vh 0.4630vh 0 #000300, 0.4630vh 0.4630vh 0 #000300,\n    -0.4630vh -0.4630vh 0 #000300, 0.4630vh -0.4630vh 0 #000300, -0.4630vh 0.4630vh 0 #000300,\n    0.4630vh 0.4630vh 0 #000300;\n  font-size: 5.0926vh;\n}\n.nelacoste-mods-hud__cash #nelacoste-mods-cash__value {\n  font-weight: 900;\n  display: inline-block;\n  letter-spacing: 0.2778vh;\n  font-family: SAfonts;\n  font-style: normal;\n  color: #36662c;\n  font-size: 7.5000vh;\n  text-shadow: 0 -0.4630vh 0 #000300, 0 -0.4630vh 0 #000300, 0 0.4630vh 0 #000300,\n    0 0.4630vh 0 #000300, -0.4630vh 0 0 #000300, 0.4630vh 0 0 #000300, -0.4630vh 0 0 #000300,\n    0.4630vh 0 0 #000300, -0.0926vh -0.4630vh 0 #000300, 0.0926vh -0.4630vh 0 #000300, -0.0926vh 0.4630vh 0 #000300,\n    0.0926vh 0.4630vh 0 #000300, -0.4630vh -0.0926vh 0 #000300, 0.4630vh -0.0926vh 0 #000300,\n    -0.4630vh 0.0926vh 0 #000300, 0.4630vh 0.0926vh 0 #000300, -0.1852vh -0.4630vh 0 #000300,\n    0.1852vh -0.4630vh 0 #000300, -0.1852vh 0.4630vh 0 #000300, 0.1852vh 0.4630vh 0 #000300,\n    -0.4630vh -0.1852vh 0 #000300, 0.4630vh -0.1852vh 0 #000300, -0.4630vh 0.1852vh 0 #000300,\n    0.4630vh 0.1852vh 0 #000300, -0.2778vh -0.4630vh 0 #000300, 0.2778vh -0.4630vh 0 #000300,\n    -0.2778vh 0.4630vh 0 #000300, 0.2778vh 0.4630vh 0 #000300, -0.4630vh -0.2778vh 0 #000300,\n    0.4630vh -0.2778vh 0 #000300, -0.4630vh 0.2778vh 0 #000300, 0.4630vh 0.2778vh 0 #000300,\n    -0.3704vh -0.4630vh 0 #000300, 0.3704vh -0.4630vh 0 #000300, -0.3704vh 0.4630vh 0 #000300,\n    0.3704vh 0.4630vh 0 #000300, -0.4630vh -0.3704vh 0 #000300, 0.4630vh -0.3704vh 0 #000300,\n    -0.4630vh 0.3704vh 0 #000300, 0.4630vh 0.3704vh 0 #000300, -0.4630vh -0.4630vh 0 #000300,\n    0.4630vh -0.4630vh 0 #000300, -0.4630vh 0.4630vh 0 #000300, 0.4630vh 0.4630vh 0 #000300,\n    -0.4630vh -0.4630vh 0 #000300, 0.4630vh -0.4630vh 0 #000300, -0.4630vh 0.4630vh 0 #000300,\n    0.4630vh 0.4630vh 0 #000300;\n}\n.nelacoste-mods-hud__cash #nelacoste-mods-cash__value {\n  font-family: SAfonts !important;\n}\n\n.nelacoste-mods-hud__params {\n  display: flex;\n  flex-direction: column;\n  position: absolute;\n  right: 9.3519vh;\n  width: 16.2037vh;\n  top: 7.3148vh;\n  justify-content: flex-end;\n  height: 9.1852vh;\n  padding-bottom: 0.7407vh;\n}\n.nelacoste-mods-param {\n  position: relative;\n  margin-top: 0.4630vh;\n  display: flex;\n  align-items: center;\n}\n.nelacoste-mods-param__progress {\n  flex-shrink: 0;\n  width: 16.2037vh;\n  height: 1.1111vh;\n  box-shadow: #000 0 0 0 0.4167vh;\n}\n.nelacoste-mods-progress__value {\n  height: 1.1111vh;\n}\n.show-values .nelacoste-mods-param__amount {\n  opacity: 1;\n}\n.nelacoste-mods-param__amount {\n  opacity: 0;\n  width: 4.6296vh;\n  color: #fff;\n  font-size: 1.6667vh;\n  font-weight: 500;\n  left: 0;\n  width: 100%;\n  position: absolute;\n  display: flex;\n  justify-content: center;\n  text-align: center;\n  text-shadow: 0 -0.1852vh 0 #000000, 0 -0.1852vh 0 #000000, 0 0.1852vh 0 #000000,\n    0 0.1852vh 0 #000000, -0.1852vh 0 0 #000000, 0.1852vh 0 0 #000000, -0.1852vh 0 0 #000000,\n    0.1852vh 0 0 #000000, -0.0926vh -0.1852vh 0 #000000, 0.0926vh -0.1852vh 0 #000000, -0.0926vh 0.1852vh 0 #000000,\n    0.0926vh 0.1852vh 0 #000000, -0.1852vh -0.0926vh 0 #000000, 0.1852vh -0.0926vh 0 #000000,\n    -0.1852vh 0.0926vh 0 #000000, 0.1852vh 0.0926vh 0 #000000, -0.1852vh -0.1852vh 0 #000000,\n    0.1852vh -0.1852vh 0 #000000, -0.1852vh 0.1852vh 0 #000000, 0.1852vh 0.1852vh 0 #000000,\n    -0.1852vh -0.1852vh 0 #000000, 0.1852vh -0.1852vh 0 #000000, -0.1852vh 0.1852vh 0 #000000,\n    0.1852vh 0.1852vh 0 #000000;\n}\n\n.nelacoste-mods-param__health .nelacoste-mods-param__progress {\n  background-color: #5a0c0e;\n}\n.nelacoste-mods-param__health .nelacoste-mods-progress__value {\n  width: 50%;\n  background-color: #b11a22;\n}\n\n.nelacoste-mods-param__hunger .nelacoste-mods-param__progress {\n  background-color: #5a2f10;\n}\n.nelacoste-mods-param__hunger .nelacoste-mods-progress__value {\n  width: 50%;\n  background-color: #ff872e;\n}\n\n.nelacoste-mods-param__armour .nelacoste-mods-param__progress {\n  background-color: #5e5e5e;\n}\n.nelacoste-mods-param__armour .nelacoste-mods-progress__value {\n  width: 50%;\n  background-color: #ffffff;\n}\n\n.nelacoste-mods-param__breath {\n  position: absolute;\n  top: 30vh;\n}\n.nelacoste-mods-param__breath .nelacoste-mods-param__progress {\n  background-color: #3c6893;\n}\n.nelacoste-mods-param__breath .nelacoste-mods-progress__value {\n  background-color: #9fcfff;\n}\n\n.nelacoste-mods-param__freeze .nelacoste-mods-param__progress {\n  background-color: #1f4f5a;\n}\n.nelacoste-mods-param__freeze .nelacoste-mods-progress__value {\n  background-color: #97ebff;\n}\n\n.nelacoste-mods-speedometer {\n  position: absolute;\n  right: 0;\n  bottom: 4vh;\n  display: flex;\n  transform-origin: center right;\n  transition: all .35s ease;\n  color: white;\n  font-family: GothamPro, sans-serif;\n  z-index: -1;\n}\n\n.nelacoste-mods-speedometer-bg {\n  width: 38.7037vh;\n  height: 13.8889vh;\n  position: absolute;\n  z-index: -1;\n  display: flex;\n}\n.nelacoste-mods-digit-big {\n  width: 1.2037vh;\n  height: 1.2963vh;\n}\n.nelacoste-mods-digit-small {\n  width: 0.9259vh;\n  height: 0.9259vh;\n}\n.nelacoste-mods-digit-small.nelacoste-mods-digit-1 {\n  width: 0.3704vh;\n  height: 0.9259vh;\n}\n.nelacoste-mods-digit-big.nelacoste-mods-digit-1 {\n  width: 0.5556vh;\n  height: 1.2963vh;\n}\n.nelacoste-mods-digit-big.nelacoste-mods-digit-3 {\n  width: 1.1111vh;\n  height: 1.2963vh;\n}\n.nelacoste-mods-digit-big.nelacoste-mods-digit-4 {\n  width: 1.2963vh;\n  height: 1.2963vh;\n}\n.nelacoste-mods-digit-big.nelacoste-mods-digit-6 {\n  width: 1.2963vh;\n  height: 1.2963vh;\n}\n@keyframes turn {\n  0% {\n    opacity: 0.5;\n  }\n\n  to {\n    opacity: 1;\n  }\n}\n@keyframes speed {\n  0% {\n    opacity: 0;\n  }\n\n  100% {\n    opacity: 1;\n  }\n}\n\n.nelacoste-mods-speedometer__turns {\n  display: flex;\n  position: relative;\n  top: 5.8333vh;\n  left: -6.4815vh;\n  display: none;\n}\n.nelacoste-mods-speedometer__turns > div {\n  width: 3.2407vh;\n  height: 1.8519vh;\n  mask-image: url(nelacoste-mods/img/speed/turn.png);\n  mask-size: contain;\n  background-color: #c47521;\n  opacity: 0.5;\n}\n.nelacoste-mods-speedometer-turn__right {\n  transform: rotate(180deg);\n}\n.nelacoste-mods-speedometer-turn--active {\n  animation: turn 0.4s linear 0s infinite alternate;\n}\n\n.nelacoste-mods-speedometer-speed__arrow {\n  transform: scale(-1);\n  height: 13.8889vh;\n  width: 13.8889vh;\n}\n.nelacoste-mods-speedometer-speed__data {\n  position: relative;\n  text-align: center;\n  bottom: 8.3333vh;\n}\n\n.nelacoste-mods-speedometer__params {\n  display: flex;\n  justify-content: space-around;\n  position: relative;\n  top: 9.5370vh;\n  left: -13.4259vh;\n  width: 15.2778vh;\n}\n\n.nelacoste-mods-speedometer__params > div {\n  width: 2.9630vh;\n  height: 2.9630vh;\n  mask-size: contain;\n  background-color: #c83f3c;\n}\n.nelacoste-mods-speedometer__params > div.nelacoste-mods-spedometer-param--active {\n  background-color: #69bd2c;\n}\n\n.nelacoste-mods-spedometer-param__key {\n  mask-image: url(nelacoste-mods/img/speed/engine_icon.png);\n}\n\n.nelacoste-mods-spedometer-param__doors {\n  mask-image: url(nelacoste-mods/img/speed/door_icon.png);\n}\n\n.nelacoste-mods-spedometer-param__rem {\n  mask-image: url(nelacoste-mods/img/speed/belt_icon.png);\n}\n\n.nelacoste-mods-spedometer-param__lights {\n  mask-image: url(nelacoste-mods/img/speed/light_icon.png);\n}\n\n.nelacoste-mods-speedometer__progress-bar {\n  position: absolute;\n  bottom: 61.1111vh;\n  left: 3.7037vh;\n}\n.nelacoste-mods-speedometer__damage,\n.nelacoste-mods-speedometer__wash {\n  background-color: #00000080;\n  width: 30.0926vh;\n  \n  margin-bottom: 0.5556vh;\n  \n  padding-left: 0.5556vh;\n}\n.nelacoste-mods-speedometer-damage__data,\n.nelacoste-mods-speedometer-wash__data {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.nelacoste-mods-speedometer-damage__icon,\n.nelacoste-mods-speedometer-wash__icon {\n  margin-right: 0.5556vh;\n}\n.nelacoste-mods-speedometer-wash__bar,\n.nelacoste-mods-speedometer-damage__bar {\n  width: 25.6481vh;\n  height: 1.7593vh;\n}\n.nelacoste-mods-wash-bar__value,\n.nelacoste-mods-damage-bar__value {\n  height: 1.7593vh;\n}\n\n.nelacoste-mods-speedometer-fuel__bar {\n  width: 10.6481vh;\n  height: 2.9630vh;\n  mask-image: url(nelacoste-mods/img/speed/fuel_bar.png);\n  mask-size: contain;\n  mask-repeat: no-repeat;\n  \n  background-color: #252525;\n  position: absolute;\n  left: 4.4444vh;\n}\n\n.nelacoste-mods-fuel-bar__value {\n  \n  width: 19%;\n  height: 2.9630vh;\n}\n\n.nelacoste-mods-speedometer__fuel {\n  position: absolute;\n  left: 15.3704vh;\n  top: 5.3704vh;\n  width: 2.3148vh;\n}\n\n.nelacoste-mods-speedometer-fuel__data {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n\n.nelacoste-mods-speedometer-fuel__icon {\n  width: 1.5741vh;\n  height: 1.5741vh;\n  background-color: #dc5f18;\n  mask-image: url(nelacoste-mods/img/speed/fuel_icon.png);\n  mask-size: contain;\n  margin-bottom: 0.3704vh;\n}\n\n.nelacoste-mods-speedometer-fuel__value {\n  display: flex;\n  align-items: center;\n}\n.nelacoste-mods-speedometer-fuel__value > img:first-child {\n  margin-right: 0.1852vh;\n}\n\n.nelacoste-mods-wash__icon {\n  width: 2.6852vh;\n  height: 1.8519vh;\n  margin: 0.4630vh 0.2778vh 0 0.2778vh;\n}\n.nelacoste-mods-speedometer-wash__bar {\n  background-color: #08474e99;\n}\n.nelacoste-mods-wash-bar__value {\n  width: 50%;\n  background-color: #1ea0aee6;\n}\n\n.nelacoste-mods-damage__icon {\n  width: 3.0556vh;\n  height: 2.1296vh;\n  margin: 0.1852vh 0.1852vh 0 0;\n  margin-top: 0.1852vh;\n}\n.nelacoste-mods-speedometer-damage__bar {\n  background-color: #5e5e5e;\n}\n.nelacoste-mods-speedometer-damage__bar {\n  background-color: #635e1199;\n}\n.nelacoste-mods-damage-bar__value {\n  width: 50%;\n  background-color: #c1b929e6;\n}\n\n.nelacoste-mods-speedometer__mileage {\n  height: 100%;\n  margin: 2.0370vh 0 0 1.2037vh;\n  display: flex;\n  align-items: flex-start;\n}\n.nelacoste-mods-speedometer-mileage__value {\n  display: flex;\n  width: 8.6111vh;\n  margin-right: 1.2963vh;\n}\n.nelacoste-mods-speedometer-mileage__value > img {\n  margin-right: 0.2778vh;\n}\n.nelacoste-mods-speedometer-mileage__value > img:last-child {\n  margin-right: 0;\n}\n\n.nelacoste-mods-speedometer__tachometer {\n  position: absolute;\n  width: 17.9630vh;\n  height: 11.5741vh;\n  background-image: url(nelacoste-mods/img/speed/back-tachometer.png);\n  transform: scale(1.199);\n  bottom: 2.4074vh;\n  left: -12.6852vh;\n}\n.nelacoste-mods-tachometer__data {\n  position: relative;\n  text-align: center;\n  bottom: 7.4074vh;\n  width: 11.4815vh;\n  transform: scale(0.86); \n}\n.nelacoste-mods-tachometer__arrow {\n  transition: 200ms;\n  transform: rotate(180deg);\n}\n\n#app .scrollable-container_type_1 .scrollable-container__rail_y {\n  display: none;\n}\n#app .radmir-chat-input__input {\n  padding: 0 0.9259vh;\n  border-radius: 0.8333vh;\n  background-color: var(--add-bg-2);\n  border: 0.18vh solid #cdcdcd;\n}\n#app .radmir-chat-input__input input {\n  color: white !important;\n}\n#app .radmir-chat-input__input-lang {\n  padding: 0 0.4630vh 0.3704vh 0.4630vh;\n  color: white !important;\n  border-left: 0.18vh solid #cdcdcd;\n}\n#app .radmir-chat:before {\n  width: 70vw !important;\n  background: linear-gradient(148deg, #141414d1 10%, #14141400 50%) !important;\n}\n#app .radmir-chat-input__input {\n  padding: 0 0.93vh !important;\n}\n#app .radmir-chat_inactive {\n  opacity: 1 !important;\n}\n\n#app .vignette {\n  display: none;\n}\n\n#app .overlay-container {\n  display: none;\n}\n\n#app .container {\n  background: none;\n  background-color: var(--add-bg);\n  border-radius: 0;\n  \n}\n\n#app .window .modal-container-wrapper {\n  background: none;\n  background-color: #000000d9;\n  border-radius: 0;\n  border: none;\n  box-shadow: none;\n  padding: 0;\n  transform: scale(0.8);\n}\n#app .window .modal-container {\n  border: none;\n  padding: 0;\n  padding-bottom: 2.22vh;\n  border-radius: 0;\n}\n#app .window .modal__pattern-wrapper {\n  display: none;\n}\n#app .window .modal__title {\n  font-family:  var(--font-famaly-all) ;\n  font-style: normal;\n  text-transform: none;\n  \n  line-height: 2vh;\n  color: var(--add-text);\n  font-size: 2vh;\n  font-weight: 700;\n  background-color: #000;\n  padding: 1vh;\n}\n#app .window .window__subtitle {\n  font-family:  var(--font-famaly-all) ;\n  margin: 0 2.96vh;\n}\n#app .window .window__image {\n  border-radius: 0;\n}\n#app .window .scrollable-container__container {\n  mask-image: none !important;\n  width: auto;\n}\n#app .window .window__content-container {\n  min-width: 50vh;\n    padding-right: 0px;\n}\n#app .window .window__content {\n  min-width: initial !important;\n}\n#app .window[data-dialog-type=\"2\"] .window__content-container {\n  background-color: #000;\n  border: 0.1852vh solid #fff;\n  border-radius: 0.7407vh;\n  margin: 1.5741vh;\n}\n#app .window .window-table__item {  \n  background: none;\n  border: 0 !important;\n  border-radius: 0;\n  margin-top: 0;\n  height: 2.3148vh;\n  color: var(--color);\n  box-shadow: none;\n    min-height: 2.3148vh;\n    height: auto;\n    padding-left: 0.93vh;\n}\n#app .window-table__head {\n    padding-left: 0.93vh;\n    margin-left: 0.463vh;\n    margin-right: 0.463vh;\n}\n\n#app .window[data-dialog-type=\"2\"] .window-table__item {  \n  margin-left: 0.4630vh;\n  margin-right: 0.4630vh;\n}\n#app .window[data-dialog-type=\"2\"] .window-table__item:first-child {  \n  margin-top: 0.4630vh;\n}\n#app .window[data-dialog-type=\"2\"] .window-table__item:last-child {  \n  margin-bottom: 0.4630vh;\n}\n#app .window .window-table__item:hover {\n  background: #212121cc;\n}\n#app .window .window-table__item.selected {  \n  background-color: #85171a !important;\n  color: #fff !important; \n}\n#app .window .window-table__col {  \n  justify-content: flex-start;\n  padding: 0;  \n  \n  font-weight: 500;\n}\n#app .window .window-table__item.selected p {\n  color: #fff !important;\n}\n#app .window .window__buttons {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transform: scale(1.2);\n  width: auto;\n}\n#app .window .window__buttons .controls-button__container {\n  position: relative;\n}\n#app .window .window__buttons .controls-button {\n  position: absolute;\n  width: 100%;\n}\n#app .window .window__buttons .controls-button-shadow {\n  display: none;\n}\n#app .window .window__buttons .controls-button-background,\n#app .window .window__buttons .controls-button--text,\n#app .window .window__buttons .controls-button-icon {\n  opacity: 0 !important;\n}\n#app .window .window__buttons .controls-button__container-text {\n  background: #000;\n  color: white;\n  border-radius: 0.9259vh;\n  padding: 0.1vh 1.4vh 0.2vh;\n  line-height: 2.31vh;\n  font-weight: 500;\n  font-size: 1.11vh;\n  font-family:  var(--font-famaly-all) ;\n  border: 0.1852vh solid #fff;\n}\n#app .window .window__buttons .controls-button__container:hover .controls-button__container-text {\n  border: 0.1852vh solid #85171a;\n  transform: translate(0.2778vh, -0.2778vh);\n  background-color: #000 !important;\n  color: white !important;\n  box-shadow: none;\n}\n#app .window .window__buttons .controls-button__container_disabled {\n  pointer-events: none;\n}\n#app .window .window__buttons .controls-button__container_disabled .controls-button__container-text {\n  opacity: .25;\n}\n#app .window .window-input__text-wrapper,\n#app .window .window-input,\n#app .window .window-text__item,\n#app .window .window__paginate,\n#app .window .window__description {\n  padding-left: 2.96vh;\n  padding-right: 2.96vh;\n}\n#app .window .input-field {\n  border-radius: 1.2vh;\n  background-color: #2a2a2a;\n  border: 0.1852vh solid #464646;\n  box-shadow: none;\n}\n#app .window .input-field_hoverable:hover {  \n  background-color: #2a2a2a66\n}\n#app .window .input-field_focused,\n#app .window .input-field_hoverable:hover.input-field_focused  {\n  background-color: #000;\n  border: 0.1852vh solid #fff;\n}\n#app .window .input-field input,\n#app .window .input-field__placeholder {  \n  font-family:  var(--font-famaly-all);\n  font-weight: 500;\n}\n#app .window .input-field_focused input,\n#app .window .input-field_hoverable:hover.input-field_focuse input,\n#app .window .input-field_focused .input-field__placeholder,\n#app .window .input-field_hoverable:hover.input-field_focuse .input-field__placeholder {  \n  color: #fff;\n}\n\n#app .inventory {\n  background: none;\n  box-sizing: border-box;\n}\n#app .inventory__container {\n  justify-content: center;\n}\n#app .inventory-main,\n#app .inventory-extra__container,\n#app .inventory-action__modal {\n  background-image: radial-gradient(\n    88.63% 124.53% at 37.23% 28.18%,\n    #af713d 5.78%,\n    #573647 44.33%,\n    #332a46 65.83%\n  );\n  padding: 2vh;\n  border-radius: 1vh;\n  border: none;\n}\n#app .inventory-extra__container {\n  background: none;\n  background-color: #332a46;\n}\n#app .inventory-extra {\n  margin-bottom: 0;\n  margin-left: 1vh;\n}\n#app .inventory-main__before,\n#app .inventory-main__after {\n  display: none;\n}\n#app .inventory-container__box {\n  background-color: #0000004d;\n  border-radius: 1vh;\n}\n#app .inventory-container__slot {\n  background-color: #00000066;\n}\n#app .inventory-capacity {\n  background-color: #0000004d;\n}\n#app .inventory-container__slot,\n#app .inventory-capacity,\n#app .inventory-container__slot:before,\n#app .inventory-action__item__icon,\n#app .inventory-capacity__bar__fill,\n#app .inventory-wear__bar__fill {\n  border-radius: 1vh;\n}\n#app .inventory-player {\n  border: none;\n}\n#app .inventory-capacity,\n#app .inventory-action .inventory-item-value, \n#app .inventory-action .inventory-wear {\n  box-sizing: border-box;\n}\n#app .inventory-action .inventory-wear {\n  height: 4vh;\n}\n#app .inventory-capacity__bar,\n#app .inventory-wear__bar {\n  background-color: #f4f1e133;\n  border-radius: 1vh;\n  position: relative;\n  bottom: -0.5vh;\n}\n#app .inventory-extra__content {\n  padding-bottom: 0.833vw;\n}\n#app .inventory-container__slot:before {\n  background-image: linear-gradient(300deg, #ffc539cc, #ff7318cc);\n}\n#app .inventory-container__info__container {\n  border: none;\n  padding-top: 0.8vh;\n  border-radius: 1vh;\n  background-color: #00000099;\n}\n#app .inventory-action__modal {\n  background-image: none;\n  background-color: #00000099;\n}\n\n#app .inventory-item-value {\n  padding: 0 2vh;\n}\n\n#app .inventory-container__slot-image,\n#app .inventory-container__count {\n  z-index: 1;\n}\n\n.inventory-container__info__container-wrapper > div {\n  background-color: var(--bg-60);\n  border-radius: 1vh;\n  padding-top: 0.8vh;\n  border: none;\n}\n.inventory-container__info__container-wrapper .inventory-container__actions {\n  border-bottom-left-radius: 1vh;\n  border-bottom-right-radius: 1vh;\n  overflow: hidden;\n}\n#app .inventory-extra__container:not(:first-child) {\n    margin-left: 1vh;\n}\n\n#app .trade-items {\n  background: none;\n}\n#app .trade-items__container {\n  margin-bottom: 5vh;\n}\n#app .trade-items-main__content { \n  background-image: radial-gradient(\n    88.63% 124.53% at 37.23% 28.18%,\n    #af713d 5.78%,\n    #573647 44.33%,\n    #332a46 65.83%\n  );\n  padding: 2vh;\n  border-radius: 1vh;\n}\n#app .trade-items-main__content:nth-child(2) { \n  background: none;\n  background-color: #332a46;\n}\n#app .trade-items-main__action, \n#app .trade-items-main__stop {\n  border-radius: 1vh;\n}\n\n#app .quests-progress-info {\n  background: none;\n  padding: 0;\n  top: auto;\n  right: auto;\n  bottom: 11vh;\n  \n  left: 33vh;\n  \n  height: 17.31vh;\n  width: 30vh;\n  align-items: center;\n}\n\n#app .quests-progress-info__before {\n  background-image: url(nelacoste-mods/img/interfaces/bg-quest.png);\n  background-repeat: no-repeat;\n  background-size: contain;\n  opacity: 1;\n  \n  width: 30vh;\n  height: 17.31vh;\n  top: -0.2vh;\n}\n#app .quests-progress-info__content {\n  \n  display: flex;\n  flex-direction: column-reverse;\n  align-items: flex-start;\n  justify-content: flex-end;\n  width: 100%;\n  \n  height: 8.2vh;\n  padding-left: 9vh;\n  padding-top: 2vh;\n}\n#app .quests-progress-info__text {\n  margin-top: 0.3vh;\n  padding-top: 0;\n  text-shadow: none;\n  display: none;\n}\n#app .quests-progress-info__title:before {\n  content: \"Задание:\";\n  padding-right: 0.4630vh;\n}\n#app .quests-progress-info__title:before,\n#app .quests-progress-info__title-text,\n#app .quests-progress-info__progress,\n#app .quests-progress-info__text {\n  text-align: left;\n  color: #000000;\n  font-family: var(--font-famaly-all);\n  font-weight: 500;\n  font-size: 1.2vh;\n  line-height: 130%;\n}\n#app .quests-progress-info__title:before,\n#app .quests-progress-info__title-text {\n  font-weight: 600;\n  font-size: 1.3vh;\n}\n#app .quests-progress-info__title {\n  flex-wrap: wrap;\n  justify-content: flex-start;\n  margin-bottom: 0.3vh;\n}\n#app .quests-progress-info__progress {\n  text-shadow: none;\n}\n\n#app .trade__cards {\n  position: absolute;\n  top: -2vh;\n  right: -29.8vh;\n  width: 92vh;\n}\n\n#app .trade {\n  width: 32.28vh;\n  height: 40vh;\n  border-radius: 0;\n  background: #323232;\n  padding: 0.8vh;\n  min-height: 40vh;\n}\n\n#app .trade__title {\n  position: absolute;\n  width: 32.28vh;\n  text-align: center;\n  background: #0d99cc;\n  font-family: \"BankGothic\";\n  font-style: normal;\n  font-weight: 400;\n  font-size: 2.0370vh;\n  line-height: 1.2963vh;\n  text-transform: lowercase;\n  padding: 0.8333vh 0;\n  top: 0;\n  left: 0;\n}\n\n#app .trade__close,\n#app .modal__close[data-v-85eb9678] {\n  z-index: 2;\n  top: 0.5vh;\n  right: 1vh;\n  background: url(nelacoste-mods/img/interfaces/close.55ec58fa.svg);\n  background-position: center;\n  width: 2vh;\n  height: 2vh;\n}\n\n#app .trade__close > img,\n#app .modal__close[data-v-85eb9678] img {\n  opacity: 0;\n}\n\n#app .trade__attention {\n  background: none;\n  font-family: \"BankGothic\";\n  font-style: normal;\n  font-size: 1.4815vh;\n  line-height: 1.3889vh;\n  text-transform: lowercase;\n  padding: 0;\n  text-align: left;\n  transform: scale(1, 1.5);\n  color: #ebebeb;\n  text-shadow: 0.0926vh 0.1852vh 0.0000vh rgba(0, 0, 0, 0.25);\n  margin-top: 6vh;\n  border-radius: 0;\n}\n\n#app .trade__button-container {\n  position: absolute;\n  bottom: -3.8vh;\n  margin-top: 0;\n  width: 32.28vh;\n  left: 0;\n}\n\n#app .trade__button {\n  width: 32.28vh;\n  background: #0d99cc;\n  padding: 1vh 0;\n  height: auto;\n  border-radius: 0;\n}\n\n#app .trade__button .text,\n#app .trade__card-button .text {\n  font-family: \"BankGothic\";\n  font-style: normal;\n  font-size: 1.4815vh;\n  line-height: 1.2963vh;\n  text-transform: uppercase;\n  transform: scale(1, 1.5);\n}\n\n#app .trade__button img {\n  display: none;\n}\n\n#app .trade__button:hover {\n  box-shadow: none;\n  color: #f7c822;\n}\n\n#app .modal__cards[data-v-85eb9678] {\n  display: flex;\n  align-items: flex-start;\n  flex-direction: column;\n  margin-top: 2vh;\n  flex-wrap: nowrap;\n}\n\n#app .modal__card-image[data-v-85eb9678] {\n  display: none;\n}\n\n#app .modal__card-data[data-v-85eb9678] {\n  margin-top: 0;\n}\n\n#app .modal__card-data[data-v-85eb9678] .text {\n  display: none;\n}\n\n#app .modal__card[data-v-85eb9678] {\n  background: none;\n  text-align: left;\n  border-radius: 0;\n  padding: 0.2vh 0;\n  height: 3vh;\n  width: 100%;\n}\n\n#app .modal__card[data-v-85eb9678]:hover {\n  box-shadow: none;\n  transform: scale3d(1, 1, 1);\n  background-color: var(--item-select-active);\n}\n\n#app .modal__card-data[data-v-85eb9678] .title:before {\n  content: \"-\";\n  margin-left: 0.5vh;\n  margin-right: 0.2vh;\n}\n\n#app .modal[data-v-85eb9678] {\n  border-radius: 0;\n  background-color: var(--add-bg);\n  padding: 0;\n}\n\n#app .modal__input[data-v-85eb9678] {  \n  margin: 4vh 1.85vh 0;\n  border-radius: 0.9259vh;\n  background-color: #000000;\n  border: 0.1852vh solid #ffffff;\n}\n#app .modal__input[data-v-85eb9678].error {  \n  border: 0.1852vh solid rgba(255, 0, 0, 1);\n}\n#app .modal__input[data-v-85eb9678] input {\n  line-height: 3vh;\n  font-weight: 500;\n  font-size: 1.11vh;\n}\n#app .modal__input[data-v-85eb9678] input::placeholder {\n  color: #949494;\n}\n#app .modal__input[data-v-85eb9678] svg {\n  margin-left: -0.5741vh;\n}\n#app .modal__button[data-v-85eb9678] {\n  min-width: 1vh;\n  background-color: #000 !important;\n  color: white !important;\n  border-radius: 0.9259vh;\n  padding: 0.1vh 1.4vh 0.2vh;\n  line-height: 2.5vh;\n  font-weight: 500;\n  font-size: 1.11vh;\n  text-transform: capitalize;\n  border: 0.1852vh solid #fff;\n  margin-top: 1vh 1.85vh 1.85vh;\n}\n#app .modal__button[data-v-85eb9678]:hover {\n  border: 0.1852vh solid #85171a;\n  transform: translate(0.2778vh, -0.2778vh);\n  background-color: #000 !important;\n  color: white !important;\n  box-shadow: none;\n}\n#app .modal__card-data[data-v-85eb9678] .title {  \n  display: flex;\n  flex-direction: row;\n}\n#app .modal__cards-container[data-v-85eb9678]:before {\n  background: none;\n}\n\n#app .modal__title[data-v-85eb9678] {\n  background-color: var(--add-bg-2);\n  position: absolute;\n  top: 0;\n  left: 0;    \n  width: 100%;\n  text-indent: 0.7407vh;\n  padding: 0.4vh 0 0.4vh 1.85vh;\n}\n#app .modal__cards-container[data-v-85eb9678] {  \n  padding: 2vh 1.85vh 1.85vh;\n}\n\n#app .modal__close[data-v-85eb9678] {\n  z-index: 7;\n}\n\n#app .trade__card-image img {\n  width: 15vh;\n}\n\n#app .trade__card-image {\n  background: none;\n  width: auto !important;\n  border: 0.2778vh solid #0d99cc;\n  height: auto;\n  margin: 0;\n  margin-top: -1.5vh;\n}\n#app .trade__card.trade__card_player .trade__card-image {\n  margin-top: 2vh;\n}\n#app .trade__card.you .trade__card-values {  \n  margin-bottom: 7vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n}\n#app .trade__card-values {  \n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n\n#app .trade__card {\n  background: #323232;\n  border-radius: 0;\n  padding: 0;\n  height: 40vh;\n}\n\n#app .trade__card-text,\n#app .trade__card-name,\n#app .trade__card-value,\n#app .trade__card-button .text,\n#app .trade__card-button.wait,\n#app .trade__card_player .trade__card-button {\n  font-family: \"BankGothic\";\n  font-size: 1.4815vh !important;\n  font-weight: 400 !important;\n  line-height: 1.3889vh;\n  text-transform: lowercase;\n  transform: scale(1, 1.5);\n  color: #ebebeb;\n  text-shadow: 0.0926vh 0.1852vh 0.0000vh rgb(0 0 0 / 25%);\n}\n#app .trade__card.you .trade__card-text {\n  margin-bottom: -9vh;\n}\n#app .trade__card.you > div:nth-child(2),\n#app .trade__card-values > div {  \n  margin: 0 !important;\n}\n#app .trade__card-values > div:nth-child(1) {\n  margin-bottom: 2vh !important;\n}\n\n#app .trade__card-name {  \n  margin-top: -4vh;\n}\n#app .trade__card-data .data {  \n  margin-top: 3vh;\n  padding: 0 1.5vh;\n}\n#app .trade__card-value {  \n  margin-bottom: 3vh;\n  margin-top: 0;\n}\n#app .trade__card-value .value,\n#app .trade__card-value .title {\n  margin: 0;\n}\n#app .trade__card-value.redo img {  \n  width: 2.1vh;\n}\n\n#app .trade__card.you:before {\n  content: \"Ваша сторона\";\n  left: 0;\n}\n\n#app .trade__card.trade__card_player:before {\n  content: \"Другая сторона\";\n  right: 0;\n}\n#app .trade__card.you:before,\n#app .trade__card.trade__card_player:before {\n  position: relative;\n  width: 28.89vh;\n  text-align: center;\n  background: #0d99cc;\n  font-family: \"BankGothic\";\n  font-style: normal;\n  font-weight: 400;\n  color: #fff;\n  font-size: 2.0370vh;\n  line-height: 1.2963vh;\n  text-transform: lowercase;\n  padding: 0.8333vh 0 0.8333vh 5vh;\n  display: flex;\n  justify-content: center;\n  top: 0;\n}\n\n#app .trade__card-image.player1:hover {\n  background: #0d99cc;\n}\n\n#app .trade__card-value .value svg {\n  margin-top: 0.5vh;\n}\n\n#app .trade__card.you .trade__card-button {\n  width: 28.89vh;\n  border-radius: 0;\n  padding-left: 1.67vh;\n  padding-right: 1.67vh;\n  height: 3.4vh;\n  overflow: visible;\n}\nbody #app .trade__card.you .trade__card-button:hover {  \n  background-color: rgba(159, 86, 216, 1) !important;\n}\n#app .trade__card.you .trade__card-button::after {  \n  opacity: 0;\n}\n\n#app .trade__card-button.wait,\n#app .trade__card_player .trade__card-button {  \n  width: 28.89vh;\n  border-radius: 0;\n  margin-bottom: -3.2vh;\n  padding-left: 1.67vh;\n  padding-right: 1.67vh;\n  height: 2.35vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n} \n#app .trade__card_player .trade__card-button {\n  background: #32c131;\n}\n#app .trade__card-button.wait {\n  background: #e23924 !important;\n}\n\n#app .trade__card-button.wait:before {\n  content: \"Статус:\";\n  margin-right: 0.9259vh;\n}\n\n#app .trade__card-button.ready::after,\n#app .trade__card-button.no-ready::after {\n  content: \"\";\n  position: absolute;\n  bottom: -3.8vh;\n  left: 0px;\n  width: 28.89vh;\n  height: 3.5vh;\n  z-index: -2;\n  border-radius: 0;\n  opacity: 1 !important;\n}\n#app .trade__card-button.ready::after {\n  background: #e23924;\n}\n#app .trade__card-button.no-ready::after {\n  background: #32c131;\n}\n\n#app .trade-skin__bg {\n  filter: grayscale(1);\n}\n#app .trade-skin__buttons .button--main {\n  background-color: var(--color);\n  color: var(--bg);\n}\n#app .trade-skin__buttons .button--main:hover {\n  box-shadow: 0 1.11vh 2.04vh var(--color-30);\n}\n\n#app .buy-car-number {\n  background: none;\n  background-color: var(--add-bg);\n  border-radius: 0;\n  padding: 0;\n  width: 92vh;\n  height: 60vh;\n}\n\n#app .buy-car-number .title {\n  text-align: left;\n  font-size: 2.3148vh !important;\n  font-weight: 700 !important;\n  background-color: var(--add-bg-2) !important;\n  padding: 0.8333vh 0 0.8333vh 0.8333vh !important;\n  color: #ffc600;\n}\n\n#app .buy-car-number .close-button {\n  top: 0.3vh;\n  right: 1vh;\n}\n\n#app .buy-car-number .columns {\n  display: flex;\n  align-items: flex-start;\n  flex-direction: row;\n  padding: 2vh;\n  margin-top: 0;\n}\n\n#app .buy-car-number .number-types {\n  display: flex;\n  flex-direction: row;\n}\n\n#app .buy-car-number .column-title {\n  margin-bottom: 2vh;\n  font-family: var(--font-famaly-all);\n  font-style: normal;\n  font-weight: 400;\n  font-size: 1.8519vh;\n  line-height: 2.3889vh;\n  letter-spacing: -0.02em;\n  text-indent: 0.5556vh;\n  text-transform: lowercase;\n}\n\n#app .buy-car-number .columns > div:first-child {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n}\n\n#app .buy-car-number .columns > div:first-child .column-title:before {\n  content: \"Для начала выберите\";\n  text-transform: initial;\n  text-indent: 0;\n}\n\n#app .buy-car-number .columns > div:first-child .column-title:after {\n  content: \":\";\n  text-transform: initial;\n  text-indent: 0.1852vh;\n}\n\n#app .buy-car-number .number-types button {\n  width: 10vh;\n  height: 3vh;\n  border-radius: 0;\n  background: rgb(255 255 255 / 10%);\n  color: white;\n}\n\n#app .buy-car-number .number-types button.active {\n  background: rgb(0 128 0 / 40%);\n}\n\n#app\n  .buy-car-number\n  .columns\n  > div:last-child\n  .column-title\n  > span:first-child {\n  display: none;\n}\n\n#app .buy-car-number .columns > div:last-child .column-title:before {\n  content: \"А теперь введите номер, который вы хотите установить на свой личный ТС\";\n  text-transform: initial;\n  text-indent: 0;\n}\n\n#app .buy-car-number .columns > div:last-child {\n  width: 49vh;\n  margin-left: 0;\n}\n\n#app .buy-car-number .available-symbols,\n#app .buy-car-number .number-format {\n  color: #ffffffb3;\n  animation: blink1 0.3s infinite;\n  animation-play-state: paused;\n}\n\n#app .buy-car-number .available-symbols {\n  margin-top: 1vh;\n}\n\n@keyframes blink1 {\n  0% {\n    color: #ffffffb3;\n  }\n  50% {\n    color: #ffffff;\n  }\n  to {\n    color: #4e4e4e;\n  }\n}\n\n#app .fuel {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  margin-left: -10vh;\n  font-family: \"BankGothic\";\n  font-style: normal;\n  font-weight: 400;\n}\n#app .fuel__container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  margin: 0;\n  \n  border-radius: 0;\n  background-color: var(--add-bg);\n  padding: 0 2vh 3vh;\n  width: 42vh;\n}\n#app .fuel__container-before,\n#app .fuel__close .controls-close--text,\n#app .fuel-volume__icon,\n#app .fuel-tank__fill--after,\n#app .fuel-tank__fill--before,\n#app .fuel__close .controls-button--text,\n#app .fuel-volume-bar,\n#app .fuel-classification__title,\n#app .fuel__content>div:nth-child(3) .fuel__subtitle,\n#app .fuel-classification__column-before,\n#app .fuel-classification__marker  {\n  display: none;\n}\n#app .fuel__content {\n  width: 100%;\n}\n#app .fuel__close {\n  justify-content: center;\n  transition: all .25s ease;\n  left: auto !important;\n  right: -1.3vh;\n  top: 0.5vh !important;\n  display: flex;\n  transform: scale(1.5);\n  align-items: center;\n}\n#app .fuel__close .controls-button {\n  background: #00447c96;\n  height: auto;\n}\n#app .fuel__close .controls-button:hover {\n  background-color: var(--add-bg);\n}\n#app .fuel__close .controls-button:before {\n  content: \"\";\n  background: url(nelacoste-mods/img/interfaces/close.55ec58fa.svg);\n  background-position: center;\n  background-repeat: no-repeat;\n  width: 1.8519vh;\n  height: 1.8519vh;\n}\n#app .fuel__title {\n  border: 0;\n  left: -2vh;\n  top: 0;\n  text-indent: 0.5vh;\n  text-align: left;\n  background: #018affb0;\n  color: #fff;\n  font-size: 2.0370vh;\n  line-height: 1.2963vh;\n  text-transform: lowercase;\n  padding: 0.8333vh 0 0.8333vh 1vh;\n  position: relative;\n  width: 42vh;\n}\n#app .fuel__row {\n  position: relative\n}\n#app .fuel-volume__text {  \n  display: flex;\n  justify-content: center;\n  align-items: center;\n  width: 100%;\n}\n#app .fuel-classification__subtitle {\n  color: transparent;\n  font-size: 0;\n  width: 100%;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  margin-left: -2vh;\n}\n#app .fuel-volume__value_active,\n#app .fuel-volume__text>div:last-child,\n#app .fuel-classification>div:nth-child(2) .fuel-classification__subtitle:before,\n#app .fuel-tank__volume {\n  font-size: 2.5vh;\n  font-style: normal;\n  color: #e2bd63;\n  text-shadow: 0.0926vh 0.1852vh 0.0000vh rgba(0, 0, 0, 0.25);\n  border-radius: 0;\n  box-shadow: none;\n  text-shadow: 0.4630vh 0.4630vh 0.0000vh rgb(0 0 0 / 25%);\n  letter-spacing: 0.4630vh;\n}\n#app .fuel-volume__value_active {\n  display: flex;\n  \n}\n#app .fuel-volume__value_active:before {\n  content: \"В баке:\";\n  padding-right: 1vh;\n  \n  text-transform: initial;\n  letter-spacing: normal;\n  color: #ebebeb;\n}\n#app .fuel-volume__text > div:last-child {\n  color: rgb(235 235 235 / 60%);\n}\n#app .fuel-classification {\n  flex-direction: column-reverse;\n}\n#app .fuel-classification>div:nth-child(2) .fuel-classification__subtitle:before {\n  content: \"Заправка на:\";\n  letter-spacing: normal !important;\n  color: #ebebeb !important;\n}\n#app .fuel-classification>div:nth-child(1) .fuel-classification__subtitle {\n  display: none;\n}\n#app .fuel-classification>div:nth-child(2)>div:last-child {\n  height: 2vh\n}\n#app .fuel-classification__tank {\n  transform: rotate(90deg);\n  width: 3vh;\n  position: relative;\n  top: -1.3vh;\n  left: 37.7vh;\n  margin: 0;\n  top: 2.54vh;\n  left: 27.7vh;\n}\n#app .fuel__tank-empty {\n  width: 100%;\n  transform: rotate(-90deg);\n  top: -0.8vh;\n  left: -4.55vh;\n  position: relative;\n  background: none;\n}\n#app .fuel-tank {\n  height: 36.7vh;\n  background: rgb(255 255 255 / 50%);\n  overflow: visible;\n  width: 1vh;\n  margin-top: -7vh;\n}\n#app .fuel-tank__fill:before {\n  content: '';\n  \n  background: #fff;\n  box-shadow: 0 0 0.9259vh 0 #000;\n  \n  border-radius: 2vh;\n  margin: -1vh;\n  display: flex;\n  width: 1.5vh;\n  height: 0.8vh;\n}\n#app .fuel-tank__volume {\n  transform: rotate(-90deg);\n  left: -3.7vh;\n  top: -14.5vh;\n  justify-content: flex-end;\n  font-weight: 400 !important;\n  color: #529541;\n  font-size: 2.8vh;\n}\n#app .fuel-tank__fill {\n  background: rgba(255, 121, 0, 0.5);\n}\n#app .fuel-classification__content {\n  height: auto;\n  position: absolute;\n  top: 9.5vh;\n  left: -2vh;\n  margin-top: 0;\n}\n\n#app .fuel-classification__column {\n  margin-right: 0.7vh;\n  width: 10vh;\n  height: 5vh;\n  border: 0;\n  border-top: 0.5556vh solid transparent;\n  background-color: var(--add-bg);\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  transition: 0.25s;\n}\n#app .fuel-classification__column:last-child {\n  margin-right: 0;\n}\n#app .fuel-classification__number {\n  margin: 0 0.6vh 0.6vh 0;\n  font-size: 4vh;\n  font-weight: 400;\n  color: white;\n  text-shadow: 0.4630vh 0.4630vh 0.0000vh rgb(0 0 0 / 25%);\n}\n#app .fuel-classification__column:hover .fuel-classification__number,\n#app .fuel-classification__column:hover .fuel-classification__title {\n  color: #ffb200;\n}\n#app .fuel-classification__column.fuel-classification__column_active {\n  border-top: 0.5556vh solid #ff7900;\n  background: rgb(0 28 0 / 70%);\n}\n#app .fuel-classification__column.fuel-classification__column_electro.fuel-classification__column_electro-active {\nborder-top: 0.5556vh solid #ff7900;\nbackground: rgb(0 28 0 / 70%) !important;\n}\n#app .fuel-button {\n  color: var(--add-text) !important;\n  background-color: var(--add-bg) !important;\n  padding: 0.4vh 0;\n  text-transform: capitalize;\n  line-height: 2.96vh;\n  opacity: 1;\n  position: absolute;\n  bottom: -15vh;\n  font-weight: 400;\n  font-size: 2vh;\n  left: -2vh;\n  width: 42vh;\n  letter-spacing: normal;\n}\n#app .fuel-button__icon {\n  width: 2.5vh;\n  margin-left: 1vh;\n  margin-top: 0;\n}\n#app .fuel-button:hover {\n  color: #ffb200 !important;\n  opacity: 1;\n}\n#app .fuel-message {\n  bottom: 5vh;\n  width: 42vh;\n  margin-left: 2vh;\n}\n#app .fuel-message .fuel__subtitle {  \n  font-style: normal;\n}\n#app .fuel-classification__icon--electro {\n  margin-bottom: 0;\n}\n#app .fuel-classification__column.fuel-classification__column_electro {\n  width: 42vh;\n}\n#app .fuel-classification__column.fuel-classification__column_electro.fuel-classification__column_disabled {\n  display: none;\n}\n#app .fuel-classification__column.fuel-classification__column_electro .fuel-classification__title {\n  display: block;\n  transform: rotate(0deg);\n  font-size: 4vh;\n  font-weight: 400;\n  color: white;\n  text-shadow: 0.4630vh 0.4630vh 0.0000vh rgb(0 0 0 / 25%);\n  margin: 0 0.6vh 0 0;\n}\n\n#app .fuel-tank__battery {\n  background: none;\n  mask: none;\n  overflow: visible;\n}\n\n#app .st-card__container,\n#app .manage__container, \n#app .manage__modal,\n#app .stall__container {  \n  border-radius: 0.7407vh;\n  background: none;\n  background-color: var(--all-bg5) ;\n}\n#app .st-card__close,\n#app .manage__close,\n#app .manage-card__stat,\n#app .manage__modal-close,\n#app .manage__modal-item {  \n  filter: grayscale(1);\n}\n#app .manage__modal-item:hover {  \n  filter: brightness(1);\n  background-color: #303030;\n  box-shadow: 0 1.11vh 2.04vh var(--color-30);\n}\n#app .st-card__item-image,\n#app .manage-row__text,\n#app .manage-item__image {\n  filter: grayscale(1) brightness(3); \n}\n#app .st-card__item,\n#app .manage__banner,\n#app .manage-row,\n#app .manage-card,\n#app .manage-item {\n  background: none;\n  background-color: #ffffff40;\n}\n#app .st-card__item:hover,\n#app .manage-item:hover,\n#app .stall__goods {\n  background-color: #ffffff40;\n}\n#app .manage__banner-title,\n#app .manage__banner-text,\n#app .manage-card__text,\n#app .manage__modal-item .text,\n#app .stall__back,\n#app .stall__good-data .data .seller,\n#app .stall__good-data .data .name,\n#app .stall__good-data .data .amount {\n  color: var(--color);\n}\n#app .manage-row.owner {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n}\n#app .manage__modal button,\n#app .stall__button {\n  background: none;\n  background-color: #fff;\n  color: #000;\n}\n#app .manage__modal button:hover {\n  box-shadow: 0 0 1.8519vh #ffffff40 !important;\n}\n#app .stall__head {\n  filter: grayscale(1) brightness(1.5);\n}\n#app .stall__goods-list__col {\n  transform: scale(1.5);\n  margin-left: 6vh;\n}\n#app .stall__goods-list__row .price {\n  margin-top: 0;\n}\n#app .stall__goods-list__row {\n  margin-top: 4vh;\n}\n#app .stall__goods-list__row:first-child {\n  margin: 0;\n}\n#app .stall__goods-list__col:first-child {\n  margin-left: 0;\n}\n#app .stall__back img {\n  filter: invert(1);\n}\n#app .stall__good-data .data > div {\n  margin-top: 1vh;\n}\n#app .stall__goods-container {\n  margin: 0;\n  height: 25vh;\n}\n#app .stall__goods-list {\n  padding: 4.17vh 0 2.3vh;\n}\n\n#app .info-card {  \n  background: none;\n  background: rgba(0, 0, 0, 0.6);\n  border-radius: 0;\n  width: 41.4815vh;\n  height: 22.2222vh;\n}\n#app .info-card .info-card__head {\n  background: none;\n  height: 100%;\n  margin-top: 0.4vh;\n}\n#app .info-card__head img.icon {\n  top: 13vh !important;\n  opacity: 0.5;\n}\n#app .info-card__head-data {\n  position: absolute;\n  top: 0;\n  left: 0;\n  height: 100%;\n  margin: 0;\n}\n#app .info-card .house,\n#app .info-card .biz {\n  height: 100%;\n  margin: 0;\n}\n#app .info-card__head-data .title {\n  font-family: \"BankGothic\";\n  font-style: normal;\n  font-size: 1.4815vh;\n  line-height: 1.2963vh;\n  font-weight: 400;\n  text-transform: lowercase;\n  background: rgb(13 153 204 / 90%);\n  transform: scale(1, 1.5);\n  width: 42vh;\n  padding: 0.2vh 0 0.2vh 1vh;\n}\n#app .info-card__head-data .status,\n#app .info-card__data-row>div,\n#app .info-card .house .text,\n#app .info-card .biz .text {\n  background: none;\n  font-family: \"BankGothic\";\n  font-style: normal;\n  font-size: 2.0370vh;\n  line-height: 1.3889vh;\n  text-transform: lowercase;\n  font-weight: 400;\n  text-align: left;\n  color: #ebebeb;\n  text-shadow: 0.0926vh 0.1852vh 0.0000vh rgba(0, 0, 0, 0.25);\n  border-radius: 0;\n  box-shadow: none;\n}\n#app .info-card .house .text,\n#app .info-card .biz .text,\n#app .info-card__head-data .status {\n  margin-left: 1.9vh;\n  position: absolute;\n  bottom: 3vh;\n}\n#app .info-card .info-card__data {\n  background: none;\n  padding: 4vh 0 0;\n  height: 100%;\n  bottom: 0px;\n  display: flex;\n  align-items: flex-start;\n  justify-content: flex-start;\n}\n#app .info-card__data-row {\n  width: 100%;\n  display: flex;\n  flex-direction: column-reverse;\n  align-items: center;\n}\n#app .info-card .info-card__data-row .title {\n  color: rgba(226, 189, 99, 1);\n  font-size: 2.3148vh;\n}\n#app .info-card__data-row>div {\n  margin-bottom: 0.3704vh;\n  display: flex;\n}\n#app .info-card .info-card__data-row .text::after {\n  content: ':';\n  margin-right: 1vh;\n}\n#app .info-card .params {\n  margin-left: 1.9vh;\n  margin-top: 2vh;\n}\n#app .info-card .params .info-card__data-row {\n  flex-direction: row-reverse;\n  justify-content: flex-end;\n  margin-top: 0vh;\n}\n#app .info-card .params .info-card__data-row .title {\n  margin-top: 0.6481vh;\n}\n\n#app .info-card__head-data .status:before {\n  content: \"Статус:\";\n  margin-right: 1vh;\n  color: #ebebeb;\n}\n\n#app .info-card .biz .text > span {\n  color: #ebebeb !important;\n}\n#app .info-card .house .text > span {\n  margin-top: 0.7vh;\n}\n#app .info-card__head-data .status {\n  color: #529541;\n  display: flex;\n}\n#app .info-card__head-data .status.closed {\n  color: #e23924;\n}\n#app .info-card .params > div:last-child .title {\n  color: #529541;\n}\n\n.capture.iface-centered {\n  justify-content: flex-start;\n}\n#app .capture-table {\n  bottom: 27vh;\n  left: 4vh;\n  background: none;\n  background-color: #00000080;\n  border-radius: 0;\n  align-items: flex-start;\n  flex-direction: column;\n  padding: 1vh 2vh;\n  padding-top: 3.4vh;\n}\n\n#app .capture-table__col-kills,\n#app .capture-table__col .name,\n#app .capture-table__timer {\n  text-shadow: 0 -0.1852vh 0 #000000, 0 -0.1852vh 0 #000000, 0 0.1852vh 0 #000000,\n    0 0.1852vh 0 #000000, -0.1852vh 0 0 #000000, 0.1852vh 0 0 #000000, -0.1852vh 0 0 #000000,\n    0.1852vh 0 0 #000000, -0.0926vh -0.1852vh 0 #000000, 0.0926vh -0.1852vh 0 #000000, -0.0926vh 0.1852vh 0 #000000,\n    0.0926vh 0.1852vh 0 #000000, -0.1852vh -0.0926vh 0 #000000, 0.1852vh -0.0926vh 0 #000000,\n    -0.1852vh 0.0926vh 0 #000000, 0.1852vh 0.0926vh 0 #000000, -0.1852vh -0.1852vh 0 #000000,\n    0.1852vh -0.1852vh 0 #000000, -0.1852vh 0.1852vh 0 #000000, 0.1852vh 0.1852vh 0 #000000,\n    -0.1852vh -0.1852vh 0 #000000, 0.1852vh -0.1852vh 0 #000000, -0.1852vh 0.1852vh 0 #000000,\n    0.1852vh 0.1852vh 0 #000000;\n}\n.capture-table__col {\n  flex-direction: row-reverse;\n}\n.capture-table__col-kills.my {\n  background-image: none !important;\n}\n.capture-table__col-kills {\n  background-image: none !important;\n  font-style: normal !important;\n  color: red !important;\n  font-size: 2.4vh !important;\n  width: auto !important;\n  height: auto !important;\n}\n.capture-table__col .name {\n  color: #dcdddf !important;\n  font-style: normal !important;\n  font-size: 2vh !important;\n  font-weight: 800 !important;\n}\n.capture-table__timer {\n  background-image: none !important;\n  font-style: normal !important;\n  font-size: 2vh !important;\n  position: absolute;\n  bottom: 6vh;\n  left: 2.7vh;\n  font-weight: 800 !important;\n  color: #09bb09 !important;\n}\n.capture-table__timer:before {\n  content: \"Время:\";\n  margin-right: 0.8333vh;\n}\n\n#app .cars-shop {\n  font-family: \"BankGothic\";\n  font-style: normal;\n  text-transform: lowercase;\n  text-shadow: 0.4630vh 0.4630vh 0.0000vh rgb(0 0 0 / 25%);\n}\n#app .cars-shop__close {\n  background: rgba(226, 57, 36, 0.5);\n  border-radius: 0;\n  left: auto;\n  right: 2vw;\n}\n#app .cars-shop__help {\n  background: rgba(0, 0, 0, 0.5);\n  border-radius: 0;\n  bottom: 4vh;\n  right: 4vh;\n  height: 13vh;\n  align-items: flex-start;\n}\n#app .cars-shop__info {\n  background: rgba(0, 0, 0, 0.5);\n  border-radius: 0;\n  top: 27vh;\n  left: auto;\n  right: 4vh;\n}\n#app .cars-shop__bank {\n  top: auto;\n  bottom: 0;\n  right: auto;\n  font-size: 2.6vh;\n  line-height: 2.3vh;\n  font-weight: 500;\n  background: rgba(0, 0, 0, 0.5);\n  padding: 1vh 2vh 1vh 1vh;\n  color: #ebebeb;\n  text-shadow: none;\n}\n#app .cars-shop__cars {\n  background: none;\n  \n  margin: 0;\n  width: 54vh;\n\n    bottom: -13vh;\n  left: 53%;\n  transform: translateX(-50%) rotateZ(-90deg);\n}\n#app .cars-shop__cars-list .item .item-logo img,\n#app .cars-shop__help--arrow,\n#app .cars-shop__info-model .logo,\n#app .cars-shop__info-model .data-meta {\n  display: none;\n}\n#app .cars-shop__cars-list {\n  margin-top: 0;\n  margin-right: 0;\n  height: 36vh;\n  width: 5vh;\n}\n#app .cars-shop__cars-list .item {\n  width: 100vh;\n  \n  pointer-events: none;\n}\n#app .cars-shop__cars-list .item.type-2 {\n  margin-top: 0 !important;\n  padding-top: 2.31vh;\n  pointer-events: auto;\n}\n#app .cars-shop__cars-list .item.type-1 {\n  margin-top: 0 !important;\n  padding-top: 2.31vh;\n}\n#app .cars-shop__cars-list .item.type-1,\n#app .cars-shop__cars-list .item.type-2 {\n  filter: none;\n  font-size: 2.96vh;\n  color: #fff;\n}\n#app .cars-shop__cars-list .item .text {\n  color: transparent;\n  text-shadow: none;\n}\n#app .cars-shop__cars-list > div:nth-child(2).type-2 {\n  padding: 3.5vh 0;\n}\n#app .cars-shop__cars:before,\n#app .cars-shop__cars:after {  \n  position: absolute;\n  top: 7.6vh;\n  z-index: -11;\n}\n#app .cars-shop__cars:before,\n#app .cars-shop__cars:after,\n#app .cars-shop__help--button:before,\n#app .cars-shop__help--button:after {\n  content: \"\";\n  transform: rotate(90deg);\n  width: 5.5vh;\n  height: 4.5vh;\n  background: url(/nelacoste-mods/img/interfaces/arrow-cars-shop.svg);\n  background-position: center;\n  background-repeat: no-repeat;\n  background-size: cover;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n#app .cars-shop__cars:after {\n  top: 18.2vh;\n  transform: rotate(-90deg);\n}\n#app .cars-shop__help--button {\n  position: absolute;\n  bottom: 2.8vh;\n  right: 5vh;\n  color: transparent;\n  display: flex;\n  width: auto;\n  height: auto;\n  background: none;\n  text-shadow: none;\n}\n#app .cars-shop__help--button:before {\n  height: 5.5vh;\n  transform: rotate(0deg);\n  margin-right: 1.5vh;\n}\n#app .cars-shop__help .text {\n  margin: 0;\n  background: rgb(13 153 204 / 90%);\n  padding: 0 2vh;\n  text-shadow: none;\n}\n#app .cars-shop__help--button:after {\n  height: 5.5vh;\n  transform: rotate(180deg);\n}\n#app .cars-shop__bank img {\n  margin: 0 0 0.5vh 0.93vh;\n  width: 1.3vh;\n}\n\n#app .cars-shop__info-model .data-name:before {\n  content: \"Название:\";\n}\n\n#app .cars-shop__info-model .data-name {\n  font-weight: 400;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n\n#app .cars-shop__info:before {\n  content: \"vehicle\";\n  font-size: 2.6vh;\n  line-height: 2.3vh;\n  font-weight: 500;\n  width: 100%;\n  width: 41vh;\n  background: rgb(13 153 204 / 90%);\n  padding: 0 0 0.2vh 2vh;\n  color: #ebebeb;\n  position: absolute;\n  left: 0;\n  top: 0;\n  text-shadow: none;\n  text-indent: 2vh;\n}\n\n#app .cars-shop__info-model {\n  justify-content: center;\n}\n\n#app .cars-shop__info-model .data {\n  margin-left: 0;\n}\n\n#app .cars-shop__info--text {\n  font-size: 2.96vh;\n  line-height: 2.87vh;\n  width: 96%;\n  text-align: center;\n  margin-left: 0.8vh;\n}\n\n#app .cars-shop__info-colors {\n  justify-content: center;\n  margin-top: 2.3vh;\n}\n\n#app .cars-shop__info-colors .color,\n#app .cars-shop__info-colors .color-bl {\n  border-radius: 0;\n}\n\n#app .cars-shop__info-buttons .button {\n  border-radius: 0;\n  font-size: 2.6vh;\n  line-height: 2.3vh;\n  font-weight: 500;\n  width: 50%;\n  background: rgba(0, 0, 0, 0.5);\n  padding: 0 0 0.2vh;\n  color: #ebebeb;\n  text-shadow: none;\n  height: 3.5vh;\n}\n\n#app .cars-shop__info-buttons .button:hover {\n  box-shadow: none;\n  color: #f7c822;\n}\n\n#app .cars-shop__info-buttons .button:last-child:before {\n  content: \"Тест-Драйв\";\n}\n#app .cars-shop__info-buttons .button img {\n  display: none;\n}\n#app .cars-shop__info-buttons {\n  position: absolute;\n  width: 100%;\n  width: 40.85vh;\n  left: 0;\n  bottom: -4.5vh;\n}\n\n#app .cars-shop__result {\n  background: none;\n  font-family: GothamPro;\n  text-transform: initial;\n  font-weight: 700;\n  text-shadow: none;\n}\n\n#app .cars-shop__result-data {\n  background: none;\n  background-color: var(--add-bg);\n  filter: none; \n  padding: 5vh 2vh 6vh;\n  height: auto !important;\n  position: relative;\n}\n\n#app .cars-shop__result-data .title {\n  position: absolute;\n  top: 0;\n  left: 0;\n  text-indent: 0.8vh;\n  font-size: 1.5vh;\n  background-color: var(--add-bg-2);\n  padding: 0.8333vh 0 0.8333vh 0.8333vh;\n  color: transparent;\n  width: 36.11vh;\n  text-align: left;\n  height: 3.2vh;\n}\n\n#app .cars-shop__result-data .positions > div:first-child,\n#app .cars-shop__result-data .position-name {\n  display: none;\n}\n\n#app .cars-shop__result-data .positions:before,\n#app .cars-shop__result-data .positions > div:last-child:before {\n  content: \"Вы действительно хотите купить этот транспорт?\";\n  font-size: 1.2vh;\n  line-height: 100%;\n  color: white;\n  margin-bottom: 0.5vh;\n}\n\n#app .cars-shop__result-data .position:last-child {\n  margin-top: 0;\n  display: flex;\n  justify-content: flex-start;\n}\n\n#app .cars-shop__result-data .positions > div:last-child:before {\n  content: \"Его цена составляет:\";\n  margin-bottom: 0;\n  margin-right: 0.5vh;\n}\n\n#app .cars-shop__result-data .position-value {\n  font-size: 1.2vh;\n  line-height: 100%;\n  text-indent: 0.5vh;\n}\n\n#app .cars-shop__result-buttons {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-top: -4vh;\n}\n\n#app .cars-shop__result-buttons > div {\n  box-shadow: none !important;\n  color: #fff !important;\n  background: #000 !important;\n  border: 0.1852vh solid #fff;\n  opacity: 1 !important;\n  margin-top: 0;\n  padding: 0.5vh 1vh;\n  height: auto;\n  font-size: 1.3vh;\n  border-radius: 1vh;\n}\n#app .cars-shop__result-button.buy {\n  margin-right: 0.5vh;\n}\n\n#app .cars-shop__result-buttons > div > img {\n  display: none;\n}\n\n#app .cars-shop__result-buttons > div:hover {\n  border: 0.1852vh solid #85171a;\n}\n\n#app .cars-shop__result-data .title:before {\n  content: \"Автосалон\";\n  color: #ffc600;\n}\n#app .cars-shop__result-data.long {\n  background-image: none;\n}\n\n#app .dice-game.dice-window {\n  border-radius: 0;\n  background: #121112;\n  padding: 3.33vh 2.69vh 2vh;\n  width: 70vh;\n}\n\n#app .dice-game.dice-window:before {\n  content: \"\";\n  position: absolute;\n  width: 68vh;\n  height: 100%;\n  bottom: 1vh;\n  left: 1vh;\n  border: 0.1852vh solid #ffffff2b;\n}\n\n#app .dice__title {\n  position: absolute;\n  top: 0.93vh;\n  margin-left: 1.2vh;\n}\n\n#app .dice {\n  font-family: \"BankGothic\";\n  font-style: normal;\n\n}\n\n#app .dice__close {\n  top: 0.5vh;\n}\n\n#app .dice-game__result {\n  width: 29vh;\n\n  border: 0.1852vh solid #ffffff2b;\n  margin-top: 2vh;\n  align-items: flex-end;\n  padding: 0.5vh;\n  height: 20vh;\n}\n\n#app .dice-game__result-roll .roll-img {\n  display: none;\n}\n\n#app .dice-game__result-roll .roll {\n  width: 28vh;\n  height: 3vh;\n  background: green;\n  display: flex;\n  flex-direction: row;\n  font-size: 1.7vh;\n  font-weight: 400;\n  margin: 0;\n  margin-right: -0.2vh;\n}\n\n#app .dice-game__result-roll .roll:before {\n  content: \"бросить [\";\n}\n\n#app .dice-game__result-roll .roll:after {\n  content: \"сек. ]\";\n}\n\n#app .dice-game__result-roll .roll .value {\n  position: relative;\n  margin: 0 1vh;\n}\n\n#app .dice-game__result-roll .text {\n  display: none;\n}\n\n#app .dice-game__money img:first-child {\n  display: none;\n}\n\n#app .dice-game__money .data .value img {\n  display: block;\n  margin-bottom: 0;\n}\n\n#app .dice-game__money .data {\n  display: flex;\n  justify-content: flex-start;\n  align-items: center;\n  margin: 0;\n}\n\n#app .dice-game__money .data .value {\n  display: flex;\n  align-items: center;\n  margin: 0;\n  color: #30851a;\n  \n  font-size: 2.5vh;\n}\n\n#app .dice-game__money .data > div,\n#app .dice-game__player-status--money,\n#app .dice-game__player-card .name,\n#app .dice-game__player-icon {\n  font-size: 1.5vh;\n  font-weight: 400;\n  color: #ffffff;\n}\n\n#app .dice-game__money .data > div {\n  display: flex;\n}\n#app .dice-game__player-card img:first-child {\n  opacity: 0;\n}\n\n#app .dice-game__money .data .text:after {\n  content: \":\";\n}\n\n#app .dice-game__money:before {\n\n}\n\n#app .dice-game__money:first-child {\n  display: flex;\n  align-items: center;\n}\n\n#app .dice-game__player-status--money {\n  display: none;\n}\n\n#app .dice-game__players > div:first-child .dice-game__player-status--money {\n  position: absolute;\n  top: 7vh;\n  left: 1.5vh;\n  background: none;\n  display: flex;\n  width: auto;\n  color: #30851a;\n  margin-left: 0.2vh;\n  font-size: 2.5vh;\n}\n\n#app\n  .dice-game__players\n  > div:first-child\n  .dice-game__player-status--money:before {\n  content: \"Ваша ставка:\";\n  color: #ffffff;\n  font-size: 1.5vh;\n}\n\n#app .dice-game__player-status--money img {\n  margin-bottom: 0;\n}\n\n#app .dice-game__block:last-child {\n  margin-top: 5vh;\n}\n\n#app .dice-game__player-card {\n  display: flex;\n  flex-direction: row-reverse;\n  justify-content: space-between;\n  padding: 0;\n  background: none;\n  height: auto;\n  width: 28vh;\n}\n\n#app .dice-game__player-card .type {\n  display: none;\n}\n\n#app .dice-game__player-card .name {\n  margin: 0;\n}\n\n#app .dice-game__player-card .name,\n#app .dice-game__player-icon {\n  font-size: 2vh;\n}\n\n#app .dice-game__player-icon {\n  background: none;\n  display: flex;\n  justify-content: flex-end;\n}\n\n#app .dice-game__player-icon:before {\n  \n  margin-right: 1.2vh;\n}\n\n#app .dice-game__player {\n  margin-top: 0;\n}\n\n#app .dice-game__content {\n  \n}\n\n#app .dice-game__result-roll .roll:hover {\n  background: #7d7c7d;\n}\n\n#app .dice-game__player-status {\n  margin-left: -6.5vh;\n}\n#app .dice-game__player-status--text {\n  background: none;\n  filter: grayscale(1);\n}\n\n#app .dice-game__result-data .dice {\n  transform: scale(0.8);\n}\n\n#app .dice-game__result-data .dice:last-child {\n  right: 2.78vh;\n  bottom: 4.93vh;\n}\n\n#app .dice-game__result-data .dice:first-child {\n  top: -15.39vh;\n  left: 2.5vh;\n}\n\n#app .dice-game__result-data .number {\n  line-height: normal;\n  width: 28vh;\n  height: 3vh;\n  background: #7d7c7d;\n  display: flex;\n  flex-direction: row;\n  font-size: 1.7vh;\n  font-weight: 400;\n  margin: 0;\n  margin-right: -0.2vh;\n  justify-content: center;\n  align-items: center;\n}\n\n#app .dice-game__result-data .number:before {\n  content: \"у вас выпало\";\n}\n\n#app .dice-sa.dice-window {\n  border-radius: 0;\n  background: #121112;\n  padding: 0.5vh;\n}\n\n#app .dice-sa .dice__title {\n  top: -3.4vh;\n  transform: none;\n  left: 0;\n  background: #121112;\n  width: 38.24vh;\n  text-align: center;\n  margin: 0 !important;\n  font-size: 1.5vh;\n  padding: 0.5vh 0;\n}\n\n#app .dice-sa__list {\n  margin: 0;\n}\n\n#app .dice-sa__item {\n  border-radius: 0;\n  background: none;\n  justify-content: center;\n  align-items: center;\n  gap: 1vh;\n  border: 0.1852vh solid transparent;\n}\n\n#app .dice-sa__item:hover {\n  border: 0.1852vh solid #ffffff9c;\n}\n\n#app .dice-sa__item:hover .dice-sa__item-text {\n  color: white;\n}\n\n#app .dice-sa__item-name {\n  color: #ffffff99;\n}\n\n#app .dice-sa__item:hover .dice-sa__item-name,\n#app .dice-sa__item:hover .dice-sa__item-price {\n  color: white;\n}\n\n#app .dice-sa__item-price,\n#app .dice-sa__item-text {\n  font-weight: 400;\n  display: flex;\n  gap: 0.5vh;\n  color: #ffffff99;\n}\n\n#app .dice-sa__item-price:before,\n.dice-sa__item-text:before {\n  content: \"[\";\n}\n\n#app .dice-sa__item-price:after,\n#app .dice-sa__item-text:after {\n  content: \"]\";\n}\n\n#app .dice-sa__item-price img {\n  margin-bottom: 0.1vh;\n}\n\n#app .dice-sa__item-price .ruble {\n  display: none;\n}\n\n#app .dice-sa.dice-window {\n  border-radius: 0;\n  background: #121112;\n  padding: 0.5vh;\n}\n\n#app .dice-sa__list {\n  margin: 0;\n}\n\n#app .dice-sa__item {\n  border-radius: 0;\n  background: none;\n  justify-content: center;\n  align-items: center;\n  gap: 1vh;\n  border: 0.1852vh solid transparent;\n}\n\n#app .dice-sa__item:hover {\n  border: 0.1852vh solid #ffffff9c;\n}\n\n#app .dice-sa__item:hover .dice-sa__item-text {\n  color: white;\n}\n\n#app .dice-sa__item-name {\n  color: #ffffff99;\n}\n\n#app .dice-sa__item:hover .dice-sa__item-name,\n#app .dice-sa__item:hover .dice-sa__item-price {\n  color: white;\n}\n\n#app .dice-sa__item-price,\n#app .dice-sa__item-text {\n  font-weight: 400;\n  display: flex;\n  gap: 0.5vh;\n  color: #ffffff99;\n}\n\n#app .dice-sa__item-price:before,\n.dice-sa__item-text:before {\n  content: \"[\";\n}\n\n#app .dice-sa__item-price:after,\n#app .dice-sa__item-text:after {\n  content: \"]\";\n}\n\n#app .dice-sa__item-price img {\n  margin-bottom: 0.1vh;\n}\n\n#app .dice-sa__item-price .ruble {\n  display: none;\n}\n\n#app .dice-queries.dice-window {\n  border-radius: 0;\n  background: #121112;\n  \n  padding: 1vh;\n  width: 70vh;\n}\n\n#app .dice-queries.dice-window .dice__title,\n#app .dice-modal__title {\n  top: -3.4vh;\n  transform: none;\n  left: 0;\n  background: #121112;\n  width: 70vh;\n  text-align: center;\n  margin: 0 !important;\n  font-size: 1.5vh;\n  padding: 0.2vh 0;\n  transform: scale(1, 1.5);\n}\n#app .dice-queries.dice-window .dice__content {\n  justify-content: center;\n  flex-direction: column;\n  align-items: center;\n  display: flex;\n}\n#app .dice-queries__list-wrapper {  \n  width: 68vh;\n  margin-left: 0px;\n  padding-right: 1vh;\n}\n\n#app .dice-queries.dice-window .dice__close {\n  top: -3.5vh;\n  z-index: 2;\n  right: 0.2vh;\n}\n\n#app .dice-queries__list {\n  margin: 0;\n  padding: 0 !important;\n}\n\n#app .dice-queries__list .simplebar-content {\n  padding: 0 !important;\n}\n\n#app .dice-queries__item {\n  border-radius: 0;\n  background: none;\n  border: 0.3vh solid #ffffff2b;\n  border-left-color: rgb(13 153 204);\n  width: 100%;\n  min-height: 18vh;\n  padding: 1vh 1.85vh;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: flex-start;\n}\n\n#app .dice-queries__item-title .icon {\n  display: none;\n}\n\n#app .dice-queries__item-title .name {\n  margin: 0;\n}\n\n#app .dice-queries__item-title .name span {\n  display: none;\n}\n\n#app .dice-queries__item-bet {\n  display: flex;\n  justify-content: flex-start;\n  margin: 0.5vh 0;\n}\n\n#app .dice-queries__item-title .name,\n#app .dice-queries__item-bet .text,\n#app .dice-queries__item-bet .value,\n#app .dice-queries__item-player .name,\n#app .dice-queries__item-players:before,\n#app .dice-queries__item-players--connect .text,\n#app .dice__button .text {\n  font-size: 1.5vh;\n  font-weight: 400;\n  transform: scale(1, 1.5);\n  \n}\n\n#app .dice-queries__item-bet .value img {\n  \n  height: 1.2vh;\n  width: 1.5vh;\n}\n\n#app .dice-queries__item-bet .text:after {\n  content: \":\";\n}\n\n#app .dice-queries__item-title .name:after {\n  \n}\n\n#app .dice-queries__item-bet .value {\n  color: #30851a;\n  margin-top: 0.1vh;\n  font-size: 2.5vh;\n}\n\n#app .dice-queries__item-bet .text {\n  color: #fff;\n  display: flex;\n}\n\n#app .dice-queries__item-players > div:first-child {\n  position: absolute;\n  display: block;\n  top: 5.3vh;\n  left: -100%;\n}\n\n#app .dice-queries__item-players > div:first-child .name:before {\n  content: \"предложил:\";\n  margin-right: 1vh;\n}\n\n#app .dice-queries__item-players:before {\n  content: \"Подключились:\";\n  color: white;\n  margin-bottom: 0.5vh;\n}\n\n#app .dice-queries__item-player {\n  \n  background: none;\n  border-radius: 0;\n  padding: 0;\n  height: auto;\n}\n\n#app .dice-queries__item-player:after {\n  content: \"/\";\n}\n\n#app .dice-queries__item-player img:first-child,\n#app .dice-queries__item-player img.type,\n#app .dice-queries__item-players--connect img,\n#app .dice__button img {\n  display: none;\n}\n\n#app .dice-queries__item-player .name {\n  margin: 0;\n  display: flex;\n  gap: 0.5vh;\n  color: #e2bd63;\n}\n\n#app .dice-queries__item-players > div:first-child .name {\n  color: white;\n}\n\n#app .dice-queries__item-players {\n  margin-top: 2.6vh;\n  display: flex;\n  align-items: flex-start;\n  flex-direction: column;\n  position: relative;\n  left: 50%;\n  top: -8.12vh;\n  width: 50%;\n}\n\n#app .dice-queries__item-players--connect {\n  position: absolute;\n  top: 8vh;\n  left: -31.4vh;\n  border-radius: 0;\n  background: none;\n  border: 0.3vh solid #ffffff2b;\n\n  box-shadow: none;\n  width: 77%;\n}\n\n#app .dice-queries__item-players--connect .text {\n  color: white;\n}\n\n#app .dice-queries__item-players--connect:hover .text {\n  \n}\n\n#app .dice-queries__item-players--connect:hover {\n  background: green;\n  border: 0.3vh solid green;\n}\n\n#app .dice__button {\n  border-radius: 0;\n  background: none;\n  border: 0.3vh solid #ffffff2b;\n  box-shadow: none;\n  padding: 1vh;\n  width: 40%;\n  \n  position: relative;\n  \n}\n\n#app .dice-modal .dice__button {\n  bottom: -6vh;\n}\n\n#app .dice__button:hover {\n  border: 0.3vh solid #ffffff;\n}\n\n#app .dice-game__result-data {\n  margin: 0;\n}\n#app .dice-modal__container {  \n  width: 70vh;\n  height: 105%;\n  top: 0;\n  left: 0;\n}\n#app .dice-modal {\n  border-radius: 0;\n  background: #121112;\n  padding: 3vh;\n  width: 100%;\n  height: 100%;\n}\n\n#app .dice-modal__title {\n  position: absolute;\n  line-height: 1.94vh;\n}\n\n#app .dice-modal__content {\n\n  align-items: center;\n  padding: 2vh 0 0;\n}\n\n#app .dice-modal__content > div {\n  margin: 0;\n}\n\n#app .dice-modal__content > div:nth-child(3) {\n  padding: 3vh 0 0;\n}\n#app .dice-modal__content > div:nth-child(5) {\n  padding: 4vh 0 0;\n}\n\n#app .dice-modal__title2:before,\n#app .dice-modal__content > div:nth-child(1):after {\n  content: \"\";\n  width: 100%;\n  background: #ffffff26;\n  position: absolute;\n  top: 13.5vh;\n  left: 2.5vh;\n  height: 0.25vh;\n}\n\n#app .dice-modal__content > div:nth-child(1):after {\n  top: 3.5vh;\n  height: 0.2vh;\n}\n\n#app .dice-modal__content > div:nth-child(3):before {\n  top: 23.5vh;\n}\n\n#app .dice-modal__content > div:nth-child(5):before {\n  top: 31.5vh;\n}\n\n#app .dice-types__item,\n#app .dice-players__item {\n  border-radius: 0;\n  background: #262626;\n  justify-content: center;\n  align-items: center;\n}\n\n#app .dice-types__item.selected,\n#app .dice-players__item.selected {\n  background: green;\n}\n\n#app .dice-players__item:hover,\n#app .dice-types__item:hover {\n  background: #646464;\n}\n\n#app .dice-types__item .icon,\n#app .dice-types__item .icon-hover,\n#app .dice-types__item .ok,\n#app .dice-players__item .ok {\n  display: none;\n}\n\n#app .dice-types__item .name,\n#app .dice-players__item {\n  color: white;\n  font-size: 1.5vh;\n}\n\n#app .dice-types__item .name {\n  margin: 0;\n}\n\n#app .dice__input {\n  height: 4vh;\n  padding: 1vh 1.39vh 0;\n  justify-content: space-between;\n  transition-duration: 0.25s;\n\n  border-radius: 0.8vh;\n  background: #000000;\n  border: 0.1852vh solid #ffffffb0;\n  margin: 0.5vh 0 0;\n}\n#app .dice__input--placeholder {  \n  font-family: \"GothamPro\";\n  height: 4vh;\n  padding-top: 1.39vh;\n  padding-left: 1.6vh;\n  left: 0;\n  top: 0.5vh;\n}\n\n#app .casino-rullet-confirm-bet {\n  background-color: var(--bg-60);\n  padding: 2vh;\n  border-radius: 1vh;\n}\n#app .casino-rullet-confirm-bet__button {  \n  border-radius: 1vh;\n}\n\n#app .roll-prizes__item--icon {\n  filter: grayscale(1) contrast(2);\n}\n#app .roll-lever__lever {  \n  background: none;\n  background-color: var(--bg-80);\n}\n#app .roll-lever__lever--main,\n#app .roll-result__bg {\n  filter: grayscale(1);\n}\n\n#app .music,\n#app .music-modal--container {\n  background: none;\n  background-color: var(--bg-80);\n}\n#app .music-modal--container {\n  box-shadow: 0 0 20vh var(--color-30);\n}\n#app .music-modal__button {\n  background-color: var(--color) !important;\n  color: var(--bg) !important;\n}\n#app .music_with-hover .music-modal__button:hover {\n  box-shadow: 0 1.11vh 2.04vh var(--color-30);\n}\n\n#app .report__content {\n  background: none;\n  background-color: var(--add-bg);\n  border-radius: 0;\n  border: 0.3704vh solid #797778;\n  padding: 0;\n }\n .report-main {\n  grid-gap: 0 !important;\n  grid-template-columns: 31.6vh 52vh !important;\n }\n .report-title {\n  background: #797778;\n  font-size: 1.5741vh !important;\n  font-weight: 700 !important;\n  padding: 0.8333vh 0 0.8333vh 0.8333vh !important;\n }\n .report-button {\n  background-color: var(--color-buttom-active) !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  border-bottom: 0.4630vh solid rgb(255 255 255 / 10%) !important;\n  bottom: 1vh !important;\n  left: 1vh;\n  font-weight: 700;\n  font-size: 1.5vh !important;\n  width: 93% !important;\n }\n #app .report-button--overlay {\n  display: none;\n }\n .report-button:hover .repot-button-title {\n  color: #ffb200;\n }\n .report-side,\n .report-side__content {\n  padding: 0 !important;\n }\n .report-popularity {\n  margin-top: 0 !important;\n }\n .report-popularity__search {\n  border-radius: 0 !important;\n  border: 0.3704vh solid #797778 !important;\n  width: 107%;\n }\n .report-side__control .button.close {\n  background: #797778 !important;\n  border-radius: 0 !important;\n  height: 3.5vh !important;\n  top: 0 !important;\n }\n .report-appeal__list {\n  margin-right: 1vh;\n  margin-left: 1vh;\n }\n #app .report-chat__messages {  \n  height: 50.9vh;\n }\n #app .report-appeal__item {\n  border-radius: 0 !important;\n  border: 0 !important;\n  padding: 1vh !important;\n  border-left: 0.4630vh solid rgb(255 255 255 / 10%) !important;\n }\n #app .report-appeal__item:hover {\n  border-radius: 0 !important;\n  box-shadow: none !important;\n }\n .report-appeal__item:hover .data-meta .name,\n .report-appeal__item:hover .text,\n .report-appeal__item:hover .data-time,\n .report-appeal__item:hover .data-meta .online {\n  color: #000 !important;\n }\n .report-chat__title {\n  border-bottom: 0.3704vh solid #797778 !important;\n }\n .report-chat__input {\n  border-top: 0.3704vh solid #797778 !important;\n }\n .report-popularity__item {\n  border-radius: 0 !important;\n  border: 0 !important;\n  padding: 1vh !important;\n  border-right: 0.4630vh solid rgb(255 255 255 / 10%) !important;\n }\n .report-popularity__item.active:hover {\n  box-shadow: none !important;\n }\n #app .report-popularity__item.active {\n  background: #000 !important;\n }\n .report-popularity__item.active .hint,\n .report-popularity__item.active .title {\n  color: #fff !important;\n }\n .report-popularity__item.active .text {\n  color: #ffffff73 !important;\n }\n .report-popularity__item.active .title svg {\n  fill: #fff !important;\n }\n .report-popularity__list {\n  margin-left: 1vh;\n  margin-right: 1vh;\n }\n #app .report-right {\n  border-radius: 0;\n  border: 0;\n  border-right: 0.3704vh solid #797778;\n  border-left: 0.3704vh solid #797778;\n  background: none;\n  margin-left: 0;\n }\n .report-modal__button:hover,\n .report-modal__button.disable:hover {\n  box-shadow: 0 0 0 transparent !important;\n }\n .report-modal--title {\n  border-bottom: 0.3704vh solid #797778 !important;\n }\n .report-modal__categories .button {\n  border-radius: 0 !important;\n  border: 0 !important;\n  border-bottom: 0.4630vh solid rgb(255 255 255 / 10%) !important;\n }\n .report-modal__categories .button.active,\n .report-modal__categories .button:hover {\n  border-radius: 0 !important;\n }\n .report-modal__categories .button.active {\n  background-color: var(--color-buttom-active) !important;\n  border-bottom: 0.4630vh solid rgb(255 255 255 / 10%) !important;\n }\n .report-modal__categories .button:hover {\n  border-bottom: 0.4630vh solid rgb(0 128 0 / 40%) !important;\n }\n .report-modal textarea {\n  border-radius: 0 !important;\n  border: 0.3704vh solid #797778 !important;\n }\n .report-modal__button {\n  background-color: var(--color-buttom-active) !important;\n  color: var(--add-text) !important;\n  border-radius: 0 !important;\n  border-bottom: 0.4630vh solid rgb(255 255 255 / 10%) !important;\n  font-weight: 700;\n  font-size: 1.5vh !important;\n }\n .report-modal__button:hover {\n  color: #ffb200 !important;\n }\n\n#app .admin-panel {\n  background: none;\n  background-color: var(--bg-80);\n  border-radius: 0;\n}\n#app .admin-menu__item--overlay,\n#app .admin-bottom__tabs .tab:hover {\n  background-color: var(--color-30) !important;\n  color: var(--color) !important;\n}\n#app .admin-menu__item.active, \n#app .admin-menu__item.active:hover,\n#app .admin-bottom__data .data-name .id,\n#app .admin-bottom__tabs .tab.active,\n#app .admin-bottom__data .button:hover {\n  background-color: var(--color) !important;\n}\n#app .admin-menu__item.active .text, \n#app .admin-menu__item.active:hover .text,\n#app .admin-bottom__data .data-name .id,\n#app .admin-bottom__tabs .tab.active {\n  color: var(--bg) !important;\n}\n#app .admin-menu__item.active svg, \n#app .admin-menu__item.active:hover svg, \n#app .admin-menu__item.active img, \n#app .admin-menu__item.active:hover img,\n#app .admin-bottom__data .button:hover svg {\n  fill: var(--bg);\n}\n#app .admin-menu__item,\n#app .admin-bottom__tabs .tab {\n  border-radius: 0;\n}\n\n#app .auction--container {\n  width: 120vh;   \n  background: none;\n  background-color: var(--bg-80);\n}\n#app .auction-content {\n  width: calc(100% - 7%);\n}\n#app .auction-lots__card {\n  width: 46.35%;\n  flex: none;\n}\n#app .auction-lots__card:nth-child(n+3) {  \n  margin-top: 1.48vh;\n}\n\n#app .black-market {\n  background: none;\n}\n#app .black-market__container {\n  background-color: var(--bg-60);\n  padding: 2vh;\n  border-radius: 1vh;\n  right: 3vh;\n}\n#app .black-market__button {\n  border-radius: 1vh;\n}\n\n#app .game-text--data .title,\n#app .connect__content {\n  font-family: \"BankGothic\";\n  font-weight: 500;\n  text-shadow: 0 -0.3704vh 0 rgb(0 0 0 / 50%), 0 -0.3704vh 0 rgb(0 0 0 / 50%),\n    0 0.3704vh 0 rgb(0 0 0 / 50%), 0 0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh 0 0 rgb(0 0 0 / 50%), 0.3704vh 0 0 rgb(0 0 0 / 50%),\n    -0.3704vh 0 0 rgb(0 0 0 / 50%), 0.3704vh 0 0 rgb(0 0 0 / 50%),\n    -0.0926vh -0.3704vh 0 rgb(0 0 0 / 50%), 0.0926vh -0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.0926vh 0.3704vh 0 rgb(0 0 0 / 50%), 0.0926vh 0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh -0.0926vh 0 rgb(0 0 0 / 50%), 0.3704vh -0.0926vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh 0.0926vh 0 rgb(0 0 0 / 50%), 0.3704vh 0.0926vh 0 rgb(0 0 0 / 50%),\n    -0.1852vh -0.3704vh 0 rgb(0 0 0 / 50%), 0.1852vh -0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.1852vh 0.3704vh 0 rgb(0 0 0 / 50%), 0.1852vh 0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh -0.1852vh 0 rgb(0 0 0 / 50%), 0.3704vh -0.1852vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh 0.1852vh 0 rgb(0 0 0 / 50%), 0.3704vh 0.1852vh 0 rgb(0 0 0 / 50%),\n    -0.2778vh -0.3704vh 0 rgb(0 0 0 / 50%), 0.2778vh -0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.2778vh 0.3704vh 0 rgb(0 0 0 / 50%), 0.2778vh 0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh -0.2778vh 0 rgb(0 0 0 / 50%), 0.3704vh -0.2778vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh 0.2778vh 0 rgb(0 0 0 / 50%), 0.3704vh 0.2778vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh -0.3704vh 0 rgb(0 0 0 / 50%), 0.3704vh -0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh 0.3704vh 0 rgb(0 0 0 / 50%), 0.3704vh 0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh -0.3704vh 0 rgb(0 0 0 / 50%), 0.3704vh -0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh 0.3704vh 0 rgb(0 0 0 / 50%), 0.3704vh 0.3704vh 0 rgb(0 0 0 / 50%);\n}\n\n#app .game-text--background,\n#app .connect__background {\n  display: none;\n}\n\n#app .game-text--content.bottom {\n  bottom: 7.15vh;\n}\n\n#app .game-text--data .title > div {\n  font-size: 5vh !important;\n}\n\n#app .right-type .game-text--data .title > div {\n  font-size: 12vh !important;\n}\n\n#app .right-type .game-text--data .title {\n  font-family: \"PricedownRus\" !important;\n  text-transform: lowercase;\n  text-align: right;\n  letter-spacing: 0.03em;\n  transform: scale(1, 0.65);\n  text-shadow: -0 -0.5556vh 0 rgba(0, 0, 0, 0.3), 0 -0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0 0.5556vh 0 rgba(0, 0, 0, 0.3), 0 0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh -0 0 rgba(0, 0, 0, 0.3), 0.5556vh -0 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh 0 0 rgba(0, 0, 0, 0.3), 0.5556vh 0 0 rgba(0, 0, 0, 0.3),\n    -0.0926vh -0.5556vh 0 rgba(0, 0, 0, 0.3), 0.0926vh -0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.0926vh 0.5556vh 0 rgba(0, 0, 0, 0.3), 0.0926vh 0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh -0.0926vh 0 rgba(0, 0, 0, 0.3), 0.5556vh -0.0926vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh 0.0926vh 0 rgba(0, 0, 0, 0.3), 0.5556vh 0.0926vh 0 rgba(0, 0, 0, 0.3),\n    -0.1852vh -0.5556vh 0 rgba(0, 0, 0, 0.3), 0.1852vh -0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.1852vh 0.5556vh 0 rgba(0, 0, 0, 0.3), 0.1852vh 0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh -0.1852vh 0 rgba(0, 0, 0, 0.3), 0.5556vh -0.1852vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh 0.1852vh 0 rgba(0, 0, 0, 0.3), 0.5556vh 0.1852vh 0 rgba(0, 0, 0, 0.3),\n    -0.2778vh -0.5556vh 0 rgba(0, 0, 0, 0.3), 0.2778vh -0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.2778vh 0.5556vh 0 rgba(0, 0, 0, 0.3), 0.2778vh 0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh -0.2778vh 0 rgba(0, 0, 0, 0.3), 0.5556vh -0.2778vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh 0.2778vh 0 rgba(0, 0, 0, 0.3), 0.5556vh 0.2778vh 0 rgba(0, 0, 0, 0.3),\n    -0.3704vh -0.5556vh 0 rgba(0, 0, 0, 0.3), 0.3704vh -0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.3704vh 0.5556vh 0 rgba(0, 0, 0, 0.3), 0.3704vh 0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh -0.3704vh 0 rgba(0, 0, 0, 0.3), 0.5556vh -0.3704vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh 0.3704vh 0 rgba(0, 0, 0, 0.3), 0.5556vh 0.3704vh 0 rgba(0, 0, 0, 0.3),\n    -0.4630vh -0.5556vh 0 rgba(0, 0, 0, 0.3), 0.4630vh -0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.4630vh 0.5556vh 0 rgba(0, 0, 0, 0.3), 0.4630vh 0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh -0.4630vh 0 rgba(0, 0, 0, 0.3), 0.5556vh -0.4630vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh 0.4630vh 0 rgba(0, 0, 0, 0.3), 0.5556vh 0.4630vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh -0.5556vh 0 rgba(0, 0, 0, 0.3), 0.5556vh -0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh 0.5556vh 0 rgba(0, 0, 0, 0.3), 0.5556vh 0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh -0.5556vh 0 rgba(0, 0, 0, 0.3), 0.5556vh -0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh 0.5556vh 0 rgba(0, 0, 0, 0.3), 0.5556vh 0.5556vh 0 rgba(0, 0, 0, 0.3) !important;\n}\n\n#app .game-text--data .r {\n  color: #b4191d;\n}\n#app .game-text--data .y {\n  color: #e2bd63;\n}\n#app .game-text--data .w {\n  color: #e8e6fa;\n}\n#app .game-text--content.right .game-text--data .title .w,\n#app .game-text--data .b {\n  color: #4b59be;\n}\n#app .game-text--data .g {\n  color: #36662c;\n}\n\n#app .player-interaction__container {\n  background: none;\n  background-color: var(--bg-60);\n}\n#app .player-interaction__inner {\n  background-color: var(--bg);\n}\n#app .player-interaction__container:before,\n#app .player-interaction__container:after {\n  background: none !important;\n}\n#app .player-interaction-layer {\n  background-color: var(--bg-60);\n}\n#app .player-interaction-favorite {\n  background-color: var(--bg-60);\n}\n#app .player-interaction-favorite:hover {\n  background-color: var(--bg);\n}\n#app .player-interaction__title {\n  font-weight: 500;\n}\n\n#app .death {\n  background: none;\n}\n#app .death-container {\n  position: absolute;\n  bottom: 16vh;\n}\n#app .death-desc {\n  font-size: 0;\n}\n#app .death-waves {\n  display: none;\n}\n\n#app .authorization,\n#app .authorization__gradient {\n  background: none;\n}\n#app .login-auth:before {\n  content: \"\";\n  background: url(nelacoste-mods/img/interfaces/auth.png);\n  background-repeat: no-repeat;\n  background-size: 100%;\n  position: absolute;\n  bottom: 5.4vh;\n  right: -11.65vh;\n  z-index: -2;\n  \n  width: 47.4074vh;\n  height: 47.4074vh;\n}\n#app .registration-form:before {\n  content: \"\";\n  background: url(nelacoste-mods/img/interfaces/reg-1.png);\n  background-repeat: no-repeat;\n  background-size: 100%;\n  position: absolute;\n  top: 29vh;\n  left: -8vh;\n  z-index: -2;\n  width: 37.6vh;\n  height: 58.6vh;\n  \n}\n#app .registration-personalization:before {\n  content: \"\";\n  background: url(nelacoste-mods/img/interfaces/reg-2.png);\n  background-repeat: no-repeat;\n  background-size: 100%;\n  position: absolute;\n  top: -8vh;\n  left: -5vh;\n  z-index: -2;\n  width: 75vh;\n  height: 77vh;\n  \n}\n#app .registration-bonuses:before {\n  content: \"\";\n  background: url(nelacoste-mods/img/interfaces/reg-3.png);\n  background-repeat: no-repeat;\n  background-size: 100%;\n  position: absolute;\n  top: -22.2vh;\n  left: -13vh;\n  z-index: -2;\n  width: 47.4074vh;\n  height: 47.4074vh;\n}\n#app .login-code:before {\n  content: \"\";\n  background: url(nelacoste-mods/img/interfaces/login-code.png);\n  background-repeat: no-repeat;\n  background-size: 100%;\n  position: absolute;\n  top: -5.8vh;\n  left: 0.5vh;\n  z-index: -2;\n  width: 47.2vh;\n  height: 37vh;\n}\n#app .login-code {\n  position: absolute;\n  bottom: 27vh;\n  left: 10vh;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n#app .login-auth {\n  position: absolute;\n  bottom: 17.1vh;\n  left: 22.8vh;\n}\n#app .registration-personalization {  \n  width: 64.5vh;\n  position: absolute;\n  bottom: 5vh;\n}\n#app .registration-bonuses {  \n  width: 23.4vh;\n  position: absolute;\n  bottom: 21vh;\n  display: flex;\n  align-items: center;\n}\n#app .login-head__subtitle,\n#app .login-head__username:before,\n#app .registration__title {\n  display: none;\n}\n\n#app .login-head__username,\n#app .authorization-field {\n  height: 5vh;\n  box-sizing: border-box;\n  border: 0.19vh solid rgba(24, 25, 35, 1);\n  border-radius: 1.5vh;\n\n  color: #ffffff;\n  width: 23.4vh;\n  position: relative;\n  \n  font-family: var(--font-famaly-all);\n}\n#app .login-head__title,\n#app .login-head__username,\n#app .authorization-field__input,\n#app .authorization-field__lang {\n  font-size: 1.8vh;\n  font-weight: 400;\n}\n#app .login-head__title {\n  width: 50vh;\n  display: flex;\n  justify-content: center;\n}\n#app .login-head__username {\n  padding-left: 4.5vh;\n}\n#app .login-head {  \n  margin: 0;\n}\n#app .login-auth .authorization-field {\n  margin-top: 4.5vh;\n}\n#app .login-form,\n#app .registration-form {\n  width: 23.4vh;\n  display: flex;\n  align-items: center;\n}\n#app .login-form__input {\n  display: flex;\n  align-items: center;\n}\n#app .login-form__suggestion {\n  margin-top: 0;\n  margin-bottom: 0.6vh;\n  width: 13vh;\n  opacity: 0;\n}\n#app .authorization-field__icon {\n  right: 1.5vh;\n}\n#app .authorization-field__box {\n  border: none;  \n  border-radius: 1.5vh;\n  padding-top: 0.6vh;\n}\n#app .login-head-icon {\n  display: none;\n}\n#app .login-code .login-head-icon {\n  display: flex;\n  position: absolute;\n  top: 8.75vh;\n  left: 14.2vh;\n  width: 2.5vh;\n  height: 2.5vh;\n}\n#app .login-form__code {\n  width: 50vh;\n  bottom: -3vh;\n}\n#app .authorization-field__lang {\n  line-height: 5vh;\n  margin-bottom: 0;\n  top: -0.2vh;\n  right: -0.2vh;\n\n  width: 4.98vh;\n  height: 4.98vh;\n  text-align: center;\n  background: #181923;\n  border-radius: 1.5vh;\n}\n#app .authorization-field__input {\n  padding-left: 4.5vh;\n  padding-right: 5vh;\n  color: #ffffffd6 !important;\n  font-size: 1.3vh;\n  border: none !important;\n  font-family: var(--font-famaly-all);\n}\n#app .authorization-field__input-placeholder {\n  opacity: 0;\n}\n#app .authorization-field__error {\n  bottom: -3.5vh;\n  text-align: center;\n  font-style: normal;\n  width: 100%;\n}\n#app .registration-form__input .authorization-field__error {\n  bottom: -2vh;\n}\n#app .registration-bonuses__input .authorization-field__input {\n  padding-left: 1.2vh;\n}\n#app .login-form__button,\n#app .registration-form__button,\n#app .registration-personalization__button,\n#app .registration-bonuses__button {\n  width: 13.5vh;\n  margin-bottom: 1.3vh;\n  border-radius: 1.5vh;\n  background: linear-gradient(300deg, #ffc539, #ff7318) !important;\n  color: white !important;\n  text-transform: capitalize;\n\n  height: 5vh;\n  font-family:  var(--font-famaly-all);\n  font-size: 2.04vh;\n  font-weight: 500;\n  line-height: 1.5vh;\n  opacity: 1;\n  transition: all .35s ease;\n}\n#app .registration-personalization__button {\n  width: 20vh;\n}\n#app .registration-bonuses__button {\n  width: 20vh;\n  margin-top: 2vh;\n  height: 6vh;\n  padding-top: 1.3vh;\n  text-transform: inherit;\n}\n\n#app .login-form__button,\n#app .registration-form__button-text,\n#app .registration-bonuses__button-text {    \n  color: white !important;\n  opacity: 1;\n}\n\n#app .registration-form__button-background,\n#app .registration-bonuses__button-background {  \n  display: none;\n}\n#app .login-form__button:hover,\n#app .registration-form__button:hover,\n#app .registration-personalization__button:hover,\n#app .registration-bonuses__button:hover {\n  opacity: 1;\n  background: linear-gradient(0deg, rgba(0, 0, 0, 0.25), rgba(0, 0, 0, 0.25)),\n    linear-gradient(30.58deg, #e9651b 10.45%, #f5be09 100%) !important;\n}\n#app .login-form__button:hover,\n#app .registration-form__button:hover .registration-form__button-text,\n#app .registration-personalization__button:hover,\n#app .registration-bonuses__button:hover .registration-bonuses__button-text {    \n  color: hsla(51, 46%, 92%, 0.251) !important;\n  opacity: 1;\n}\n#app .login-form__button_active,\n#app .registration-form__button_active,\n#app .registration-personalization__button_active,\n#app .registration-bonuses__button_active {\n  box-shadow: 0 1.11vh 2.04vh rgb(255 146 36 / 70%) !important;\n}\n#app .registration__title {\n  color: #ffffff;\n}\n#app .registration__title-icon {\n  display: none;\n}\n#app .registration .authorization-field {\n  margin-top: 4.8vh;\n  height: auto;\n}\n#app .registration-form__check {\n  margin-top: 3.2vh;\n}\n#app .registration-form__button {\n  margin-top: 2vh;\n}\n#app .registration {\n  margin-top: -10vh;\n  margin-left: 10vh;\n}\n#app .registration-form__input {\n  margin-top: 0;\n}\n#app .registration-form__confirm {\n  align-items: flex-start;\n  flex-direction: column;\n  line-height: 1.5vh;\n}\n#app .registration-form__term {\n  line-height: 1.5vh;\n}\n\n.login-form__suggestion-wrapper .login-form-push {\n  background-color: var(--bg-60);\n  border-radius: 1vh;\n}\n.login-form__suggestion-wrapper .login-form-push:before {\n  border-right-width: 1.11vh;\n  border-right-style: solid;\n  border-right-color:  var(--bg-60);\n  left: 0.05vh;\n  top: 0;\n  opacity: 1;\n}\n#app .registration-personalization-switcher__button {\n  \n  box-sizing: border-box;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  border-radius: 1.5vh;\n  cursor: pointer;\n  margin-left: 1.11vh;\n  transition-duration: .25s;\n  padding-top: 0px;\n  padding-bottom: 0px;\n  height: 5vh;\n  width: 31.6vh;\n  \n}\n#app .registration-personalization-switcher__text {\n  display: none;\n}\n#app .registration-personalization-switcher__icon {\n  width: 2vh;\n  height: 2vh;\n  margin: 0;\n}\n#app\n  .registration-personalization-switcher\n  > div.registration-personalization-switcher__button:first-child {\n  border: 0.19vh solid #527ff1;\n  background: none;\n  margin: 0;\n}\n#app\n  .registration-personalization-switcher\n  > div.registration-personalization-switcher__button_active:first-child {\n  background-color: #527ff1 !important;\n}\n#app\n  .registration-personalization-switcher\n  > div.registration-personalization-switcher__button:last-child {\n  border: 0.19vh solid #d152f1;\n  background: none;\n}\n#app\n  .registration-personalization-switcher\n  > div.registration-personalization-switcher__button_active:last-child {\n  background-color: #d152f1 !important;\n}\n#app .registration-personalization-switcher__icon {\n  fill: white;\n}\n#app .registration-personalization-item {\n  width: 15vh;\n  height: 16.85vh;\n  border-radius: 1.5vh;\n  border: 0.19vh solid #ffffff69;\n  background: none;\n  margin-right: 1.48vh;\n}\n#app .registration-personalization-item:nth-child(4n) {\n  margin-right: 0px;\n}\n#app .registration-personalization-item:hover {\n  border: 0.19vh solid #ffffff;\n  background: none !important;\n}\n#app .registration-personalization-item_active {\n  border: 0.19vh solid #ffb200 !important;\n  background: none !important;\n}\n#app .registration-personalization-item__skin {\n  \n  max-width: unset;\n  max-height: unset;\n}\n#app .registration-personalization-container {\n  width: 100%;\n  margin-top: 2vh;\n}\n#app .registration-personalization-switcher {\n  margin-top: 2vh;\n}\n\n#app .scrollable-container-thumb_type_2.scrollable-container-thumb_horizontal,\n#app .scrollable-container-thumb_type_3.scrollable-container-thumb_horizontal, \n#app .scrollable-container-thumb_type_4.scrollable-container-thumb_horizontal, \n#app .scrollable-container-thumb_type_5.scrollable-container-thumb_horizontal, \n#app .scrollable-container-thumb_type_6.scrollable-container-thumb_horizontal, \n#app .scrollable-container-thumb_type_7.scrollable-container-thumb_horizontal, \n#app .scrollable-container-thumb_type_8.scrollable-container-thumb_horizontal,\n#app .scrollable-container-thumb_type_2.scrollable-container-thumb_vertical, \n#app .scrollable-container-thumb_type_3.scrollable-container-thumb_vertical, \n#app .scrollable-container-thumb_type_4.scrollable-container-thumb_vertical, \n#app .scrollable-container-thumb_type_5.scrollable-container-thumb_vertical, \n#app .scrollable-container-thumb_type_6.scrollable-container-thumb_vertical, \n#app .scrollable-container-thumb_type_7.scrollable-container-thumb_vertical, \n#app .scrollable-container-thumb_type_8.scrollable-container-thumb_vertical  {\n  background-color: #feb900;\n}\n#app .scrollable-container_type_3 .scrollable-container__rail .scrollable-container__rail-background {\n  background-color: #260d16;\n\n}\n\n";

  // ---- стиль ----
  function injectCss() {
    if (document.getElementById("nelacoste-mods-css")) return;
    const st = document.createElement("style");
    st.id = "nelacoste-mods-css";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  // ---- картинки: подмена nelacoste-mods/img/... на встроенные data-uri (для img, созданных из JS/innerHTML) ----
  function fixImg(el) {
    if (!el || el.nodeType !== 1) return;
    const imgs = el.tagName === "IMG" ? [el] : el.querySelectorAll ? el.querySelectorAll("img") : [];
    for (const im of imgs) {
      const s = im.getAttribute("src");
      if (s && ASSETS[s] && s !== ASSETS[s]) im.setAttribute("src", ASSETS[s]);
    }
  }
  function startAssetObserver() {
    if (!Object.keys(ASSETS).length) return;
    new MutationObserver((list) => {
      for (const m of list) {
        if (m.type === "attributes") fixImg(m.target);
        else m.addedNodes.forEach(fixImg);
      }
    }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["src"] });
    fixImg(document.documentElement);
  }
  window.__nelacosteAsset = (p) => ASSETS[p] || p;

  // ---- сам HUD ----
  function hudFactory() {
    return (function(){
const vol = "1.3.1",
    lvl = "Maximum",
    nameMod = "nelacoste-mods";

let jsLoader = window.__hassleTemplate.loader();

const defaultAdditionalScripts = [
    {
        name: "Old Info Card",
        id: "oldInfoCard",
        filePath: "additional-scripts/oldInfoCard.js",
        enabled: true,
        is_hidden: false,
    },

    {
        name: "PageSize",
        id: "pageSize",
        filePath: "additional-scripts/pageSize.js",
        enabled: true,
        is_hidden: true,
    },
];

const nelacosteMods = {

    wantedAlwaysShowClass: "",
    paramsPercentage: {
        data: {
            isValuesShow: false,
        },
        _addInMenu() {
            jsLoader.mainMenu.addNewOption(1, "Числовое значение индикаторов хп / брони / еды", {
                initialVar: () => this.data.isValuesShow,
                callback: () => {
                    this.setPercentageStatus(!this.data.isValuesShow);
                },
            });
        },
        _saveData() {
            jsLoader.localStorage.setItem("nelacoste-mods-HUD-percentage", +this.data.isValuesShow);

            jsLoader.log.makeLog("nelacoste-mods", `[savedata percentage] Saved data, percentage -> ${this.data.isValuesShow}`);
        },
        _loadData() {
            if (jsLoader.localStorage.getItem("nelacoste-mods-HUD-percentage") == null) {
                jsLoader.log.makeLog(
                    "nelacoste-mods",
                    `[loaddata percentage] First time load data, percentage -> ${this.data.isValuesShow}`
                );

                this.data.isValuesShow = false;

                this._saveData();
                return;
            }

            this.data.isValuesShow = +jsLoader.localStorage.getItem("nelacoste-mods-HUD-percentage");

            jsLoader.log.makeLog("nelacoste-mods", `[loaddata percentage] Data loaded, percentage -> ${this.data.isValuesShow}`);
        },
        getPercentageStatus() {
            return +this.data.isValuesShow;
        },
        setPercentageStatus(newStatus) {
            this.data.isValuesShow = +newStatus;

            this._saveData();
        },
        init() {
            this._loadData();
            this._addInMenu();
        },
    },
    hud: {
        data: {
            hudEl: null,
            hud_baseEl: null,
            radarBorderEl: null,
            moneyEl: null,
            hpEl: {
                value: null,
                progress: null,
            },
            armourEl: {
                wrapper: null,
                value: null,
                progress: null,
            },
            hungerEl: {
                value: null,
                progress: null,
            },
            breathEl: {
                wrapper: null,
                value: null,
                progress: null,
            },
            freezeEl: {
                wrapper: null,
                value: null,
                progress: null,
            },
            wanted: {
                wrapper: null,
                els: [],
            },
            weaponEl: {
                ammoEl: null,
                icon: null,
            },
            server: {
                wrapper: null,
                image: null,
            },
            bonusEl: null,
            greenZoneEl: null,
        },
        createHud(hudEl) {
            this.data.hudEl = hudEl;
            this.data.hud_baseEl = hudEl.querySelector(".nelacoste-mods-hud-base");
            this.data.radarBorderEl = hudEl.querySelector(".nelacoste-mods-hud__radar-border");
            this.data.moneyEl = hudEl.querySelector("#nelacoste-mods-cash__value");
            [this.data.hpEl.progress, this.data.hpEl.value] = [
                hudEl.querySelector(".nelacoste-mods-param__health .nelacoste-mods-progress__value"),
                hudEl.querySelector(".nelacoste-mods-param__health .nelacoste-mods-param__amount"),
            ];
            [this.data.armourEl.wrapper, this.data.armourEl.progress, this.data.armourEl.value] = [
                hudEl.querySelector(".nelacoste-mods-param__armour"),
                hudEl.querySelector(".nelacoste-mods-param__armour .nelacoste-mods-progress__value"),
                hudEl.querySelector(".nelacoste-mods-param__armour .nelacoste-mods-param__amount"),
            ];
            [this.data.hungerEl.progress, this.data.hungerEl.value] = [
                hudEl.querySelector(".nelacoste-mods-param__hunger .nelacoste-mods-progress__value"),
                hudEl.querySelector(".nelacoste-mods-param__hunger .nelacoste-mods-param__amount"),
            ];
            [this.data.breathEl.wrapper, this.data.breathEl.progress, this.data.breathEl.value] = [
                hudEl.querySelector(".nelacoste-mods-param__breath"),
                hudEl.querySelector(".nelacoste-mods-param__breath .nelacoste-mods-progress__value"),
                hudEl.querySelector(".nelacoste-mods-param__breath .nelacoste-mods-param__amount"),
            ];
            [this.data.wanted.wrapper, this.data.wanted.els] = [
                hudEl.querySelector(".nelacoste-mods-hud__wanted"),
                hudEl.querySelector(".nelacoste-mods-wanted__row").children,
            ];
            this.data.weaponEl.ammoEl = hudEl.querySelector(".nelacoste-mods-weapon__ammo").children;
            this.data.server.wrapper = hudEl.querySelector(".nelacoste-mods-hud__logo");
            this.data.server.image = this.data.server.wrapper.children[0];
            this.data.bonusEl = hudEl.querySelector(".nelacoste-mods-logo__bonus");
            this.data.greenZoneEl = hudEl.querySelector(".nelacoste-mods-hud__green-zone");
            this.data.weaponEl.icon = hudEl.querySelector(".nelacoste-mods-weapon__icon");
            [this.data.freezeEl.wrapper, this.data.freezeEl.progress, this.data.freezeEl.value] = [
                hudEl.querySelector(".nelacoste-mods-param__freeze"),
                hudEl.querySelector(".nelacoste-mods-param__freeze .nelacoste-mods-progress__value"),
                hudEl.querySelector(".nelacoste-mods-param__freeze .nelacoste-mods-param__amount"),
            ];

        },
        onInfoChange(prop, value) {
            if ((prop == "show" || prop == "showBars") && +value >= 1) {
                this.data.hudEl.style.display = "";

                this.data.hudEl.classList.toggle("show-values", nelacosteMods.paramsPercentage.getPercentageStatus());
            }

            if ((prop == "show" || prop == "showBars") && +value === 0) {
                this.data.hudEl.style.display = "none";
            }

            if (prop == "weapon") {
                this.data.weaponEl.icon.src = `nelacoste-mods/img/weapon/${value}.png`;
            }

            if (prop === "weapon" && value >= 16) {
                this.data.weaponEl.ammoEl[0].style.display = "";
                this.data.weaponEl.ammoEl[1].style.display = "";
            }

            if (prop === "weapon" && value < 16) {
                this.data.weaponEl.ammoEl[0].style.display = "none";
                this.data.weaponEl.ammoEl[1].style.display = "none";
            }

            if (prop == "showGreenZoneTab") {
                this.data.greenZoneEl.style.display = "";
            }

            if (prop == "hideGreenZoneTab") {
                this.data.greenZoneEl.style.display = "none";
            }

            if (prop == "health") {
                this.data.hpEl.progress.style.width = `${value}%`;
                this.data.hpEl.value.textContent = value;
            }

            if (prop == "armour") {
                if (value > 0) this.data.armourEl.wrapper.style.display = "";
                else this.data.armourEl.wrapper.style.display = "none";

                this.data.armourEl.progress.style.width = `${value}%`;
                this.data.armourEl.value.textContent = value;
            }

            if (prop == "hunger") {
                this.data.hungerEl.progress.style.width = `${value}%`;
                this.data.hungerEl.value.textContent = value;
            }

            if (prop == "breath") {
                if (value < 100) this.data.breathEl.wrapper.style.display = "";
                else this.data.breathEl.wrapper.style.display = "none";

                this.data.breathEl.value.textContent = value;
                this.data.breathEl.progress.style.width = `${value}%`;
            }

            if (prop == "money") {
                const moneyLength = 8;
                const money = value;
                const moneyStr = money.toString();
                const paddingLength = moneyLength - moneyStr.length;

                const zero = paddingLength > 0 ? "0".repeat(paddingLength) : "";

                if (moneyStr.length > moneyLength) {
                    this.data.moneyEl.innerHTML = `${money}`;
                } else {
                    this.data.moneyEl.innerHTML = `${zero}${money}`;
                }
            }

            if (prop == "wanted") {
                if (value === 0 && nelacosteMods.wantedAlwaysShowClass.length === 0) {
                    this.data.wanted.wrapper.style.display = "none";
                    return;
                }

                this.data.wanted.wrapper.style.display = "";

                for (let i = 0; i < 6; i += 1) {
                    if ((5 - i) / value >= 1 || (5 - i == 0 && value == 0)) {
                        this.data.wanted.els[i].src = "nelacoste-mods/img/hud/wanted_inactive.png";
                        this.data.wanted.els[i].className = "nelacoste-mods-wanted__inactive";
                    } else {
                        this.data.wanted.els[i].src = "nelacoste-mods/img/hud/wanted_active.png";
                        this.data.wanted.els[i].className = "nelacoste-mods-wanted__active";
                    }
                }
            }

            if (prop == "ammoInClip") {
                this.data.weaponEl.ammoEl[0].textContent = value;
            }

            if (prop == "totalAmmo") {
                this.data.weaponEl.ammoEl[1].textContent = value;
            }

            if (prop == "setServer") {
                document.querySelector(".nelacoste-mods-logo__image").dataset.server = value;

                if (value > 0 && this.data.server.wrapper.style.display == "none")
                    this.data.server.wrapper.style.display = "";

                if (value <= 0) this.data.server.wrapper.style.display = "none";
            }

            if (prop == "setBonus") {
                if (value <= 1) this.data.bonusEl.style.display = "none";
                else this.data.bonusEl.style.display = "";

                this.data.bonusEl.textContent = `x${value}`;
            }

            if (prop === "isShowFreeze" && value) {
                this.data.freezeEl.wrapper.style.display = "";
            }

            if (prop === "isShowFreeze" && !value) {
                this.data.freezeEl.wrapper.style.display = "none";
            }
            if (prop == "freeze") {
                this.data.freezeEl.value.textContent = value;
                this.data.freezeEl.progress.style.width = `${value}%`;
            }
        },
        init() {
            const hudHtml = `
                    <div class="nelacoste-mods-hud-base">
  <div class="nelacoste-mods-hud__logo">
          <div class="nelacoste-mods-logo__image" data-server="3"></div>  
    <div class="nelacoste-mods-logo__bonus">x2</div>
  </div>
  <div class="nelacoste-mods-hud__weapon"><img src="nelacoste-mods/img/weapon/24.png" alt="" class="nelacoste-mods-weapon__icon">
    <div class="nelacoste-mods-weapon__ammo"><span id="nelacoste-mods-ammo__in-clip">15</span><span id="nelacoste-mods-ammo__total">100</span></div>
  </div>
  <div class="nelacoste-mods-hud__params">
    <div style="display: none" class="nelacoste-mods-param__freeze nelacoste-mods-param">
      <div class="nelacoste-mods-param__progress">
        <div class="nelacoste-mods-progress__value"></div>
      </div>
      <span class="nelacoste-mods-param__amount">100</span> 
    </div>
    <div style="display: none" class="nelacoste-mods-param__breath nelacoste-mods-param">
      <div class="nelacoste-mods-param__progress">
        <div class="nelacoste-mods-progress__value"></div>
      </div><span class="nelacoste-mods-param__amount">50</span>
    </div>    
    <div class="nelacoste-mods-param__hunger nelacoste-mods-param">
      <div class="nelacoste-mods-param__progress">
        <div class="nelacoste-mods-progress__value"></div>
      </div><span class="nelacoste-mods-param__amount">100</span>
    </div>
    <div class="nelacoste-mods-param__armour nelacoste-mods-param">
      <div class="nelacoste-mods-param__progress">
        <div class="nelacoste-mods-progress__value"></div>
      </div><span class="nelacoste-mods-param__amount">25</span></div>
    <div class="nelacoste-mods-param__health nelacoste-mods-param">
      <div class="nelacoste-mods-param__progress">
        <div class="nelacoste-mods-progress__value"></div>
      </div><span class="nelacoste-mods-param__amount">50</span></div>
  </div>
  <div class="nelacoste-mods-hud__cash">
    <div id="nelacoste-mods-cash__value">10000</div>
  </div>
  <div class="nelacoste-mods-hud__wanted ${nelacosteMods.wantedAlwaysShowClass}">
    <div class="nelacoste-mods-wanted__row"><img src="nelacoste-mods/img/hud/wanted_inactive.png" alt="" class="nelacoste-mods-wanted__inactive"> <img src="nelacoste-mods/img/hud/wanted_inactive.png" alt="" class="nelacoste-mods-wanted__inactive"> <img src="nelacoste-mods/img/hud/wanted_inactive.png" alt="" class="nelacoste-mods-wanted__inactive"> <img src="nelacoste-mods/img/hud/wanted_active.png" alt="" class="nelacoste-mods-wanted__active"> <img src="nelacoste-mods/img/hud/wanted_active.png" alt="" class="nelacoste-mods-wanted__active"> <img src="nelacoste-mods/img/hud/wanted_active.png" alt="" class="nelacoste-mods-wanted__active"></div>
  </div>
</div>
<div class="nelacoste-mods-hud__green-zone">
  <svg class="nelacoste-mods-green-zone__image" width="123" height="52" viewBox="0 0 123 52" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M33.2759 12.7871H24.0138V21.3556H33.2759V17.888H28.4883V16.3778H35.2447V20.2035C35.2447 21.2923 35.0471 22.0305 34.6518 22.4183C34.264 22.8061 33.5369 23 32.4705 23H24.8192C23.7528 23 23.022 22.8061 22.6268 22.4183C22.239 22.0305 22.0451 21.2923 22.0451 20.2035V13.9728C22.0451 12.8841 22.239 12.1458 22.6268 11.758C23.022 11.3702 23.7528 11.1763 24.8192 11.1763H32.4705C33.5071 11.1763 34.2267 11.3665 34.6294 11.7468C35.0396 12.1197 35.2447 12.8169 35.2447 13.8386V14.1294L33.2759 14.521V12.7871ZM38.1781 23V11.1763H47.7087C48.5812 11.1763 49.215 11.3553 49.6103 11.7132C50.013 12.0712 50.2143 12.6566 50.2143 13.4695V16.1094C50.2143 16.9222 50.013 17.5076 49.6103 17.8656C49.215 18.2161 48.5812 18.3913 47.7087 18.3913H45.9748L51.3777 23H48.4469L43.6369 18.3913H40.158V23H38.1781ZM46.9368 12.7088H40.158V16.8588H46.9368C47.3992 16.8588 47.7273 16.7768 47.9212 16.6127C48.1151 16.4487 48.212 16.128 48.212 15.6507V13.9281C48.212 13.4583 48.1114 13.1376 47.91 12.9661C47.7161 12.7946 47.3917 12.7088 46.9368 12.7088ZM52.8793 23V11.1763H64.2667V12.7647H54.8592V16.0534H60.6089V17.6195H54.8592V21.378H64.3562V23H52.8793ZM66.3053 23V11.1763H77.6927V12.7647H68.2852V16.0534H74.0349V17.6195H68.2852V21.378H77.7822V23H66.3053ZM79.7313 23V11.1763H80.9729L89.8211 19.0849C90.2164 19.4354 90.6638 19.9313 91.1634 20.5726C91.0441 19.8418 90.9845 18.8723 90.9845 17.6642V11.1763H92.7966V23H91.6892L82.5949 14.7782C82.5651 14.7484 82.4942 14.685 82.3824 14.5881C82.2705 14.4911 82.1847 14.4128 82.1251 14.3532C82.0729 14.2935 81.9983 14.2152 81.9014 14.1183C81.8119 14.0138 81.7261 13.9094 81.6441 13.805C81.5621 13.6932 81.4838 13.5739 81.4092 13.4471C81.4987 14.1481 81.5434 15.0094 81.5434 16.0311V23H79.7313Z" fill="white" fill-opacity="0.6" />
    <path d="M33.2759 12.7871H33.4759V12.5871H33.2759V12.7871ZM24.0138 12.7871V12.5871H23.8138V12.7871H24.0138ZM24.0138 21.3556H23.8138V21.5556H24.0138V21.3556ZM33.2759 21.3556V21.5556H33.4759V21.3556H33.2759ZM33.2759 17.888H33.4759V17.688H33.2759V17.888ZM28.4883 17.888H28.2883V18.088H28.4883V17.888ZM28.4883 16.3778V16.1778H28.2883V16.3778H28.4883ZM35.2447 16.3778H35.4447V16.1778H35.2447V16.3778ZM34.6518 22.4183L34.5117 22.2756L34.5104 22.2769L34.6518 22.4183ZM22.6268 22.4183L22.4853 22.5598L22.4867 22.5611L22.6268 22.4183ZM22.6268 11.758L22.4867 11.6152L22.4854 11.6166L22.6268 11.758ZM34.6294 11.7468L34.4921 11.8922L34.4949 11.8948L34.6294 11.7468ZM35.2447 14.1294L35.2837 14.3256L35.4447 14.2936V14.1294H35.2447ZM33.2759 14.521H33.0759V14.7646L33.3149 14.7171L33.2759 14.521ZM33.2759 12.5871H24.0138V12.9871H33.2759V12.5871ZM23.8138 12.7871V21.3556H24.2138V12.7871H23.8138ZM24.0138 21.5556H33.2759V21.1556H24.0138V21.5556ZM33.4759 21.3556V17.888H33.0759V21.3556H33.4759ZM33.2759 17.688H28.4883V18.088H33.2759V17.688ZM28.6883 17.888V16.3778H28.2883V17.888H28.6883ZM28.4883 16.5778H35.2447V16.1778H28.4883V16.5778ZM35.0447 16.3778V20.2035H35.4447V16.3778H35.0447ZM35.0447 20.2035C35.0447 21.2841 34.8452 21.9484 34.5117 22.2756L34.7919 22.5611C35.2489 22.1127 35.4447 21.3004 35.4447 20.2035H35.0447ZM34.5104 22.2769C34.1827 22.6046 33.528 22.8 32.4705 22.8V23.2C33.5459 23.2 34.3454 23.0076 34.7932 22.5597L34.5104 22.2769ZM32.4705 22.8H24.8192V23.2H32.4705V22.8ZM24.8192 22.8C23.7625 22.8 23.1025 22.6049 22.7668 22.2756L22.4867 22.5611C22.9416 23.0074 23.7432 23.2 24.8192 23.2V22.8ZM22.7682 22.2769C22.441 21.9497 22.2451 21.2847 22.2451 20.2035H21.8451C21.8451 21.2998 22.037 22.1113 22.4854 22.5597L22.7682 22.2769ZM22.2451 20.2035V13.9728H21.8451V20.2035H22.2451ZM22.2451 13.9728C22.2451 12.8916 22.441 12.2266 22.7682 11.8994L22.4854 11.6166C22.037 12.065 21.8451 12.8765 21.8451 13.9728H22.2451ZM22.7668 11.9008C23.1025 11.5715 23.7625 11.3763 24.8192 11.3763V10.9763C23.7432 10.9763 22.9416 11.169 22.4867 11.6152L22.7668 11.9008ZM24.8192 11.3763H32.4705V10.9763H24.8192V11.3763ZM32.4705 11.3763C33.4956 11.3763 34.1478 11.567 34.4921 11.8922L34.7668 11.6014C34.3057 11.166 33.5186 10.9763 32.4705 10.9763V11.3763ZM34.4949 11.8948C34.8394 12.208 35.0447 12.8298 35.0447 13.8386H35.4447C35.4447 12.8041 35.2397 12.0313 34.764 11.5988L34.4949 11.8948ZM35.0447 13.8386V14.1294H35.4447V13.8386H35.0447ZM35.2057 13.9333L33.2369 14.3248L33.3149 14.7171L35.2837 14.3256L35.2057 13.9333ZM33.4759 14.521V12.7871H33.0759V14.521H33.4759ZM38.1781 23H37.9781V23.2H38.1781V23ZM38.1781 11.1763V10.9763H37.9781V11.1763H38.1781ZM49.6103 11.7132L49.476 11.8615L49.4774 11.8627L49.6103 11.7132ZM49.6103 17.8656L49.743 18.0152L49.7432 18.0151L49.6103 17.8656ZM45.9748 18.3913V18.1913H45.4322L45.845 18.5435L45.9748 18.3913ZM51.3777 23V23.2H51.9203L51.5075 22.8478L51.3777 23ZM48.4469 23L48.3086 23.1444L48.3666 23.2H48.4469V23ZM43.6369 18.3913L43.7753 18.2469L43.7173 18.1913H43.6369V18.3913ZM40.158 18.3913V18.1913H39.958V18.3913H40.158ZM40.158 23V23.2H40.358V23H40.158ZM40.158 12.7088V12.5088H39.958V12.7088H40.158ZM40.158 16.8588H39.958V17.0588H40.158V16.8588ZM47.91 12.9661L47.7775 13.1159L47.7803 13.1183L47.91 12.9661ZM38.3781 23V11.1763H37.9781V23H38.3781ZM38.1781 11.3763H47.7087V10.9763H38.1781V11.3763ZM47.7087 11.3763C48.5612 11.3763 49.1348 11.5525 49.476 11.8615L49.7445 11.565C49.2953 11.1581 48.6011 10.9763 47.7087 10.9763V11.3763ZM49.4774 11.8627C49.8196 12.1669 50.0143 12.6845 50.0143 13.4695H50.4143C50.4143 12.6287 50.2064 11.9755 49.7432 11.5638L49.4774 11.8627ZM50.0143 13.4695V16.1094H50.4143V13.4695H50.0143ZM50.0143 16.1094C50.0143 16.8943 49.8196 17.4119 49.4774 17.7161L49.7432 18.0151C50.2064 17.6033 50.4143 16.9502 50.4143 16.1094H50.0143ZM49.4776 17.716C49.1363 18.0186 48.562 18.1913 47.7087 18.1913V18.5913C48.6003 18.5913 49.2938 18.4136 49.743 18.0152L49.4776 17.716ZM47.7087 18.1913H45.9748V18.5913H47.7087V18.1913ZM45.845 18.5435L51.2479 23.1522L51.5075 22.8478L46.1046 18.2392L45.845 18.5435ZM51.3777 22.8H48.4469V23.2H51.3777V22.8ZM48.5853 22.8556L43.7753 18.2469L43.4986 18.5357L48.3086 23.1444L48.5853 22.8556ZM43.6369 18.1913H40.158V18.5913H43.6369V18.1913ZM39.958 18.3913V23H40.358V18.3913H39.958ZM40.158 22.8H38.1781V23.2H40.158V22.8ZM46.9368 12.5088H40.158V12.9088H46.9368V12.5088ZM39.958 12.7088V16.8588H40.358V12.7088H39.958ZM40.158 17.0588H46.9368V16.6588H40.158V17.0588ZM46.9368 17.0588C47.412 17.0588 47.8007 16.9767 48.0504 16.7654L47.792 16.4601C47.6539 16.577 47.3863 16.6588 46.9368 16.6588V17.0588ZM48.0504 16.7654C48.3159 16.5408 48.412 16.1394 48.412 15.6507H48.012C48.012 16.1167 47.9143 16.3566 47.792 16.4601L48.0504 16.7654ZM48.412 15.6507V13.9281H48.012V15.6507H48.412ZM48.412 13.9281C48.412 13.4425 48.3103 13.0444 48.0397 12.8138L47.7803 13.1183C47.9124 13.2309 48.012 13.474 48.012 13.9281H48.412ZM48.0425 12.8163C47.793 12.5955 47.407 12.5088 46.9368 12.5088V12.9088C47.3764 12.9088 47.6392 12.9936 47.7775 13.1159L48.0425 12.8163ZM52.8793 23H52.6793V23.2H52.8793V23ZM52.8793 11.1763V10.9763H52.6793V11.1763H52.8793ZM64.2667 11.1763H64.4667V10.9763H64.2667V11.1763ZM64.2667 12.7647V12.9647H64.4667V12.7647H64.2667ZM54.8592 12.7647V12.5647H54.6592V12.7647H54.8592ZM54.8592 16.0534H54.6592V16.2534H54.8592V16.0534ZM60.6089 16.0534H60.8089V15.8534H60.6089V16.0534ZM60.6089 17.6195V17.8195H60.8089V17.6195H60.6089ZM54.8592 17.6195V17.4195H54.6592V17.6195H54.8592ZM54.8592 21.378H54.6592V21.578H54.8592V21.378ZM64.3562 21.378H64.5562V21.178H64.3562V21.378ZM64.3562 23V23.2H64.5562V23H64.3562ZM53.0793 23V11.1763H52.6793V23H53.0793ZM52.8793 11.3763H64.2667V10.9763H52.8793V11.3763ZM64.0667 11.1763V12.7647H64.4667V11.1763H64.0667ZM64.2667 12.5647H54.8592V12.9647H64.2667V12.5647ZM54.6592 12.7647V16.0534H55.0592V12.7647H54.6592ZM54.8592 16.2534H60.6089V15.8534H54.8592V16.2534ZM60.4089 16.0534V17.6195H60.8089V16.0534H60.4089ZM60.6089 17.4195H54.8592V17.8195H60.6089V17.4195ZM54.6592 17.6195V21.378H55.0592V17.6195H54.6592ZM54.8592 21.578H64.3562V21.178H54.8592V21.578ZM64.1562 21.378V23H64.5562V21.378H64.1562ZM64.3562 22.8H52.8793V23.2H64.3562V22.8ZM66.3053 23H66.1053V23.2H66.3053V23ZM66.3053 11.1763V10.9763H66.1053V11.1763H66.3053ZM77.6927 11.1763H77.8927V10.9763H77.6927V11.1763ZM77.6927 12.7647V12.9647H77.8927V12.7647H77.6927ZM68.2852 12.7647V12.5647H68.0852V12.7647H68.2852ZM68.2852 16.0534H68.0852V16.2534H68.2852V16.0534ZM74.0349 16.0534H74.2349V15.8534H74.0349V16.0534ZM74.0349 17.6195V17.8195H74.2349V17.6195H74.0349ZM68.2852 17.6195V17.4195H68.0852V17.6195H68.2852ZM68.2852 21.378H68.0852V21.578H68.2852V21.378ZM77.7822 21.378H77.9822V21.178H77.7822V21.378ZM77.7822 23V23.2H77.9822V23H77.7822ZM66.5053 23V11.1763H66.1053V23H66.5053ZM66.3053 11.3763H77.6927V10.9763H66.3053V11.3763ZM77.4927 11.1763V12.7647H77.8927V11.1763H77.4927ZM77.6927 12.5647H68.2852V12.9647H77.6927V12.5647ZM68.0852 12.7647V16.0534H68.4852V12.7647H68.0852ZM68.2852 16.2534H74.0349V15.8534H68.2852V16.2534ZM73.8349 16.0534V17.6195H74.2349V16.0534H73.8349ZM74.0349 17.4195H68.2852V17.8195H74.0349V17.4195ZM68.0852 17.6195V21.378H68.4852V17.6195H68.0852ZM68.2852 21.578H77.7822V21.178H68.2852V21.578ZM77.5822 21.378V23H77.9822V21.378H77.5822ZM77.7822 22.8H66.3053V23.2H77.7822V22.8ZM79.7313 23H79.5313V23.2H79.7313V23ZM79.7313 11.1763V10.9763H79.5313V11.1763H79.7313ZM80.9729 11.1763L81.1062 11.0272L81.0493 10.9763H80.9729V11.1763ZM89.8211 19.0849L89.6878 19.234L89.6884 19.2345L89.8211 19.0849ZM91.1634 20.5726L91.0057 20.6955L91.3608 20.5404L91.1634 20.5726ZM90.9845 11.1763V10.9763H90.7845V11.1763H90.9845ZM92.7966 11.1763H92.9966V10.9763H92.7966V11.1763ZM92.7966 23V23.2H92.9966V23H92.7966ZM91.6892 23L91.5551 23.1484L91.6122 23.2H91.6892V23ZM82.5949 14.7782L82.4533 14.9198L82.4608 14.9266L82.5949 14.7782ZM82.1251 14.3532L81.9742 14.4852L81.9837 14.4946L82.1251 14.3532ZM81.9014 14.1183L81.7495 14.2484L81.7545 14.2542L81.7599 14.2597L81.9014 14.1183ZM81.6441 13.805L81.4827 13.9234L81.4868 13.9286L81.6441 13.805ZM81.4092 13.4471L81.5816 13.3457L81.2108 13.4724L81.4092 13.4471ZM81.5434 23V23.2H81.7434V23H81.5434ZM79.9313 23V11.1763H79.5313V23H79.9313ZM79.7313 11.3763H80.9729V10.9763H79.7313V11.3763ZM80.8396 11.3254L89.6878 19.234L89.9544 18.9358L81.1062 11.0272L80.8396 11.3254ZM89.6884 19.2345C90.071 19.5738 90.51 20.0593 91.0057 20.6955L91.3212 20.4497C90.8176 19.8033 90.3617 19.297 89.9538 18.9352L89.6884 19.2345ZM91.3608 20.5404C91.244 19.8247 91.1845 18.8674 91.1845 17.6642H90.7845C90.7845 18.8773 90.8443 19.8588 90.9661 20.6048L91.3608 20.5404ZM91.1845 17.6642V11.1763H90.7845V17.6642H91.1845ZM90.9845 11.3763H92.7966V10.9763H90.9845V11.3763ZM92.5966 11.1763V23H92.9966V11.1763H92.5966ZM92.7966 22.8H91.6892V23.2H92.7966V22.8ZM91.8233 22.8516L82.729 14.6299L82.4608 14.9266L91.5551 23.1484L91.8233 22.8516ZM82.7363 14.6368C82.7004 14.6009 82.6237 14.5326 82.5134 14.4369L82.2514 14.7392C82.3648 14.8375 82.4297 14.8959 82.4535 14.9197L82.7363 14.6368ZM82.5134 14.4369C82.4028 14.3412 82.3212 14.2664 82.2665 14.2117L81.9837 14.4946C82.0483 14.5592 82.1382 14.6411 82.2514 14.7392L82.5134 14.4369ZM82.2756 14.2215C82.2191 14.1569 82.141 14.075 82.0428 13.9768L81.7599 14.2597C81.8557 14.3554 81.9266 14.4301 81.9746 14.4849L82.2756 14.2215ZM82.0532 13.9881C81.9655 13.8858 81.8816 13.7836 81.8014 13.6815L81.4868 13.9286C81.5707 14.0353 81.6582 14.1419 81.7495 14.2484L82.0532 13.9881ZM81.8054 13.6868C81.7276 13.5807 81.6529 13.467 81.5816 13.3457L81.2368 13.5485C81.3146 13.6807 81.3966 13.8057 81.4828 13.9233L81.8054 13.6868ZM81.2108 13.4724C81.2989 14.1622 81.3434 15.0145 81.3434 16.0311H81.7434C81.7434 15.0043 81.6985 14.1339 81.6076 13.4218L81.2108 13.4724ZM81.3434 16.0311V23H81.7434V16.0311H81.3434ZM81.5434 22.8H79.7313V23.2H81.5434V22.8Z" fill="white" fill-opacity="0.5" />
    <path d="M31.5101 45V44.1946L40.2688 34.7871H32.2708V33.1763H43.4233V33.8475L34.508 43.3556H43.4233V45H31.5101ZM45.5236 35.9728C45.5236 34.8841 45.7175 34.1458 46.1053 33.758C46.5005 33.3702 47.2313 33.1763 48.2977 33.1763H56.4748C57.5412 33.1763 58.2645 33.3702 58.6449 33.758C59.0327 34.1458 59.2265 34.8841 59.2265 35.9728V42.2035C59.2265 43.2923 59.0327 44.0305 58.6449 44.4183C58.2645 44.8061 57.5412 45 56.4748 45H48.2977C47.2313 45 46.5005 44.8061 46.1053 44.4183C45.7175 44.0305 45.5236 43.2923 45.5236 42.2035V35.9728ZM47.4923 43.3556H57.2802V34.7871H47.4923V43.3556ZM62.2329 45V33.1763H63.4746L72.3228 41.0849C72.718 41.4354 73.1654 41.9313 73.6651 42.5726C73.5458 41.8418 73.4861 40.8723 73.4861 39.6642V33.1763H75.2983V45H74.1908L65.0965 36.7782C65.0667 36.7484 64.9959 36.685 64.884 36.5881C64.7722 36.4911 64.6864 36.4128 64.6267 36.3532C64.5745 36.2935 64.5 36.2152 64.403 36.1183C64.3135 36.0138 64.2278 35.9094 64.1457 35.805C64.0637 35.6932 63.9854 35.5739 63.9108 35.4471C64.0003 36.1481 64.0451 37.0094 64.0451 38.0311V45H62.2329ZM78.45 45V33.1763H89.8375V34.7647H80.43V38.0534H86.1796V39.6195H80.43V43.378H89.927V45H78.45Z" fill="white" fill-opacity="0.6" />
    <path d="M31.5101 45H31.3101V45.2H31.5101V45ZM31.5101 44.1946L31.3637 44.0583L31.3101 44.1159V44.1946H31.5101ZM40.2688 34.7871L40.4152 34.9234L40.7283 34.5871H40.2688V34.7871ZM32.2708 34.7871H32.0708V34.9871H32.2708V34.7871ZM32.2708 33.1763V32.9763H32.0708V33.1763H32.2708ZM43.4233 33.1763H43.6233V32.9763H43.4233V33.1763ZM43.4233 33.8475L43.5692 33.9843L43.6233 33.9266V33.8475H43.4233ZM34.508 43.3556L34.3621 43.2188L34.0463 43.5556H34.508V43.3556ZM43.4233 43.3556H43.6233V43.1556H43.4233V43.3556ZM43.4233 45V45.2H43.6233V45H43.4233ZM31.7101 45V44.1946H31.3101V45H31.7101ZM31.6565 44.3309L40.4152 34.9234L40.1224 34.6508L31.3637 44.0583L31.6565 44.3309ZM40.2688 34.5871H32.2708V34.9871H40.2688V34.5871ZM32.4708 34.7871V33.1763H32.0708V34.7871H32.4708ZM32.2708 33.3763H43.4233V32.9763H32.2708V33.3763ZM43.2233 33.1763V33.8475H43.6233V33.1763H43.2233ZM43.2774 33.7107L34.3621 43.2188L34.6539 43.4924L43.5692 33.9843L43.2774 33.7107ZM34.508 43.5556H43.4233V43.1556H34.508V43.5556ZM43.2233 43.3556V45H43.6233V43.3556H43.2233ZM43.4233 44.8H31.5101V45.2H43.4233V44.8ZM46.1053 33.758L45.9652 33.6152L45.9638 33.6166L46.1053 33.758ZM58.6449 33.758L58.5021 33.898L58.5034 33.8994L58.6449 33.758ZM58.6449 44.4183L58.5034 44.2769L58.5021 44.2783L58.6449 44.4183ZM46.1053 44.4183L45.9638 44.5598L45.9652 44.5611L46.1053 44.4183ZM47.4923 43.3556H47.2923V43.5556H47.4923V43.3556ZM57.2802 43.3556V43.5556H57.4802V43.3556H57.2802ZM57.2802 34.7871H57.4802V34.5871H57.2802V34.7871ZM47.4923 34.7871V34.5871H47.2923V34.7871H47.4923ZM45.7236 35.9728C45.7236 34.8916 45.9195 34.2266 46.2467 33.8994L45.9638 33.6166C45.5155 34.065 45.3236 34.8765 45.3236 35.9728H45.7236ZM46.2453 33.9008C46.581 33.5715 47.241 33.3763 48.2977 33.3763V32.9763C47.2217 32.9763 46.4201 33.169 45.9652 33.6152L46.2453 33.9008ZM48.2977 33.3763H56.4748V32.9763H48.2977V33.3763ZM56.4748 33.3763C57.5329 33.3763 58.1823 33.572 58.5021 33.898L58.7877 33.6179C58.3468 33.1684 57.5494 32.9763 56.4748 32.9763V33.3763ZM58.5034 33.8994C58.8306 34.2266 59.0265 34.8916 59.0265 35.9728H59.4265C59.4265 34.8765 59.2347 34.065 58.7863 33.6166L58.5034 33.8994ZM59.0265 35.9728V42.2035H59.4265V35.9728H59.0265ZM59.0265 42.2035C59.0265 43.2847 58.8306 43.9497 58.5034 44.2769L58.7863 44.5597C59.2347 44.1113 59.4265 43.2998 59.4265 42.2035H59.0265ZM58.5021 44.2783C58.1823 44.6043 57.5329 44.8 56.4748 44.8V45.2C57.5494 45.2 58.3468 45.0079 58.7877 44.5584L58.5021 44.2783ZM56.4748 44.8H48.2977V45.2H56.4748V44.8ZM48.2977 44.8C47.241 44.8 46.581 44.6049 46.2453 44.2756L45.9652 44.5611C46.4201 45.0074 47.2217 45.2 48.2977 45.2V44.8ZM46.2467 44.2769C45.9195 43.9497 45.7236 43.2847 45.7236 42.2035H45.3236C45.3236 43.2998 45.5155 44.1113 45.9638 44.5597L46.2467 44.2769ZM45.7236 42.2035V35.9728H45.3236V42.2035H45.7236ZM47.4923 43.5556H57.2802V43.1556H47.4923V43.5556ZM57.4802 43.3556V34.7871H57.0802V43.3556H57.4802ZM57.2802 34.5871H47.4923V34.9871H57.2802V34.5871ZM47.2923 34.7871V43.3556H47.6923V34.7871H47.2923ZM62.2329 45H62.0329V45.2H62.2329V45ZM62.2329 33.1763V32.9763H62.0329V33.1763H62.2329ZM63.4746 33.1763L63.6078 33.0272L63.5509 32.9763H63.4746V33.1763ZM72.3228 41.0849L72.1895 41.234L72.1901 41.2345L72.3228 41.0849ZM73.6651 42.5726L73.5073 42.6955L73.8625 42.5404L73.6651 42.5726ZM73.4861 33.1763V32.9763H73.2861V33.1763H73.4861ZM75.2983 33.1763H75.4983V32.9763H75.2983V33.1763ZM75.2983 45V45.2H75.4983V45H75.2983ZM74.1908 45L74.0567 45.1484L74.1138 45.2H74.1908V45ZM65.0965 36.7782L64.9549 36.9198L64.9624 36.9266L65.0965 36.7782ZM64.6267 36.3532L64.4759 36.4852L64.4853 36.4946L64.6267 36.3532ZM64.403 36.1183L64.2512 36.2484L64.2562 36.2542L64.2616 36.2597L64.403 36.1183ZM64.1457 35.805L63.9844 35.9234L63.9885 35.9286L64.1457 35.805ZM63.9108 35.4471L64.0832 35.3457L63.7124 35.4724L63.9108 35.4471ZM64.0451 45V45.2H64.2451V45H64.0451ZM62.4329 45V33.1763H62.0329V45H62.4329ZM62.2329 33.3763H63.4746V32.9763H62.2329V33.3763ZM63.3413 33.3254L72.1895 41.234L72.456 40.9358L63.6078 33.0272L63.3413 33.3254ZM72.1901 41.2345C72.5726 41.5738 73.0116 42.0593 73.5073 42.6955L73.8229 42.4497C73.3192 41.8033 72.8634 41.297 72.4555 40.9352L72.1901 41.2345ZM73.8625 42.5404C73.7456 41.8247 73.6861 40.8674 73.6861 39.6642H73.2861C73.2861 40.8773 73.3459 41.8588 73.4677 42.6048L73.8625 42.5404ZM73.6861 39.6642V33.1763H73.2861V39.6642H73.6861ZM73.4861 33.3763H75.2983V32.9763H73.4861V33.3763ZM75.0983 33.1763V45H75.4983V33.1763H75.0983ZM75.2983 44.8H74.1908V45.2H75.2983V44.8ZM74.325 44.8516L65.2307 36.6299L64.9624 36.9266L74.0567 45.1484L74.325 44.8516ZM65.238 36.6368C65.2021 36.6009 65.1253 36.5326 65.015 36.4369L64.753 36.7392C64.8664 36.8375 64.9314 36.8959 64.9551 36.9197L65.238 36.6368ZM65.015 36.4369C64.9045 36.3412 64.8229 36.2664 64.7682 36.2117L64.4853 36.4946C64.5499 36.5592 64.6398 36.6411 64.753 36.7392L65.015 36.4369ZM64.7772 36.2215C64.7208 36.1569 64.6426 36.075 64.5444 35.9768L64.2616 36.2597C64.3573 36.3554 64.4283 36.4301 64.4762 36.4849L64.7772 36.2215ZM64.5549 35.9881C64.4672 35.8858 64.3832 35.7836 64.303 35.6815L63.9885 35.9286C64.0723 36.0353 64.1599 36.1419 64.2512 36.2484L64.5549 35.9881ZM64.307 35.6868C64.2292 35.5807 64.1546 35.467 64.0832 35.3457L63.7384 35.5485C63.8162 35.6807 63.8982 35.8057 63.9845 35.9233L64.307 35.6868ZM63.7124 35.4724C63.8005 36.1622 63.8451 37.0145 63.8451 38.0311H64.2451C64.2451 37.0043 64.2001 36.1339 64.1092 35.4218L63.7124 35.4724ZM63.8451 38.0311V45H64.2451V38.0311H63.8451ZM64.0451 44.8H62.2329V45.2H64.0451V44.8ZM78.45 45H78.25V45.2H78.45V45ZM78.45 33.1763V32.9763H78.25V33.1763H78.45ZM89.8375 33.1763H90.0375V32.9763H89.8375V33.1763ZM89.8375 34.7647V34.9647H90.0375V34.7647H89.8375ZM80.43 34.7647V34.5647H80.23V34.7647H80.43ZM80.43 38.0534H80.23V38.2534H80.43V38.0534ZM86.1796 38.0534H86.3796V37.8534H86.1796V38.0534ZM86.1796 39.6195V39.8195H86.3796V39.6195H86.1796ZM80.43 39.6195V39.4195H80.23V39.6195H80.43ZM80.43 43.378H80.23V43.578H80.43V43.378ZM89.927 43.378H90.127V43.178H89.927V43.378ZM89.927 45V45.2H90.127V45H89.927ZM78.65 45V33.1763H78.25V45H78.65ZM78.45 33.3763H89.8375V32.9763H78.45V33.3763ZM89.6375 33.1763V34.7647H90.0375V33.1763H89.6375ZM89.8375 34.5647H80.43V34.9647H89.8375V34.5647ZM80.23 34.7647V38.0534H80.63V34.7647H80.23ZM80.43 38.2534H86.1796V37.8534H80.43V38.2534ZM85.9796 38.0534V39.6195H86.3796V38.0534H85.9796ZM86.1796 39.4195H80.43V39.8195H86.1796V39.4195ZM80.23 39.6195V43.378H80.63V39.6195H80.23ZM80.43 43.578H89.927V43.178H80.43V43.578ZM89.727 43.378V45H90.127V43.378H89.727ZM89.927 44.8H78.45V45.2H89.927V44.8Z" fill="white" fill-opacity="0.5" />
    <rect width="123" height="52" fill="black" fill-opacity="0.2" />
  </svg>
</div>
<div class="nelacoste-mods-hud__radar-border"><img src="nelacoste-mods/img/hud/border.png" class="nelacoste-mods-radar__images"></div>`;
            const hudEl = jsLoader._x1040123.xasd12512(
                hudHtml,
                "nelacoste-mods-hud",
                (prop, value) => void this.onInfoChange(prop, value)
            );

            this.createHud(hudEl);

            window.__hassleTemplate.interface("Hud").setBonus(window.__hassleTemplate.interface("Hud").bonus);
            window.__hassleTemplate.interface("Hud").setServer(window.__hassleTemplate.interface("Hud").server);
            window.__hassleTemplate.interface("Hud").info.health = window.__hassleTemplate.interface("Hud").info.health;
            window.__hassleTemplate.interface("Hud").info.armour = window.__hassleTemplate.interface("Hud").info.armour;
            window.__hassleTemplate.interface("Hud").info.hunger = window.__hassleTemplate.interface("Hud").info.hunger;
            window.__hassleTemplate.interface("Hud").info.ammoInClip = window.__hassleTemplate.interface("Hud").info.ammoInClip;
            window.__hassleTemplate.interface("Hud").info.totalAmmo = window.__hassleTemplate.interface("Hud").info.totalAmmo;
            window.__hassleTemplate.interface("Hud").info.money = window.__hassleTemplate.interface("Hud").info.money;
            window.__hassleTemplate.interface("Hud").info.wanted = 0;
            window.__hassleTemplate.interface("Hud").info.weapon = window.__hassleTemplate.interface("Hud").info.weapon;
            window.__hassleTemplate.interface("Hud").info.show = 0;
            window.__hassleTemplate.interface("Hud").info.isShowFreeze = window.__hassleTemplate.interface("Hud").info.isShowFreeze;
            window.__hassleTemplate.interface("Hud").hideGreenZoneTab();
        },
    },
    speedometer: {
        barsValues: {
            speed: {
                dashArray: 360,
                dashOffset: 180,
            },
            fuel: {
                dashArray: 171,
                dashOffset: 0,
            },
            wash: {
                dashArray: 103,
                dashOffset: 103,
            },
            damage: {
                dashArray: 103,
                dashOffset: 103,
            },
        },
        data: {
            speedometerEl: null,
            speed: {
                valueEl: null,
                barEl: null,
            },
            fuel: {
                progress: null,
                valueEl: null,
                barEl: null,
            },
            wash: {
                progress: null,
                valueEl: null,
                barEl: null,
                wrapperEl: null,
            },
            damage: {
                progress: null,
                valueEl: null,
                barEl: null,
            },
            tachometer: {
                wrapper: null,
                 
                gearEl: null,
                barEl: null,
            },
            mileageEl: null,
            turnsEls: [],
            paramsEls: [],
        },
        onChangeInfo(prop, value) {
            try {
                if (prop === "damage") {
                    isNaN(value * 100) ? (value = 0) : value;

                    this.setDamage(+value);
                }

                if (prop === "wash") {
                    isNaN(value * 100) ? (value = 0) : value;

                    this.setWash(+value);
                }

                if (prop === "show" && +value == 1) {
                    this.show();
                }

                if (prop === "show" && +value == 0) {
                    this.hide();
                }

                if (prop === "speed") {
                    this.setSpeed(value);
                }

                if (prop === "mileage") {
                    this.setMileage(value);
                }

                if (prop === "fuel") {
                    this.setFuel(value);
                }

                if (prop == "left") {
                    this.data.turnsEls[0].classList.toggle("nelacoste-mods-speedometer-turn--active", +value);
                }

                if (prop == "right") {
                    this.data.turnsEls[1].classList.toggle("nelacoste-mods-speedometer-turn--active", +value);
                }

                if (prop == "rem") {
                    this.data.paramsEls[2].classList.toggle("nelacoste-mods-spedometer-param--active", +value);
                }
                if (prop == "doors") {
                    this.data.paramsEls[3].classList.toggle("nelacoste-mods-spedometer-param--active", +value);
                }
                if (prop == "temperature") {
                    this.data.paramsEls[1].classList.toggle("nelacoste-mods-spedometer-param--active", +value);
                }
                if (prop == "lights") {
                    this.data.paramsEls[0].classList.toggle("nelacoste-mods-spedometer-param--active", +value);
                }
                if (prop === "tachometer-show") {
                    const display = +value >= 1 ? "" : "none";

                    this.data.tachometer.wrapper.style.display = display;
                }
                if (prop === "tachometer") {
                    this.setGear(value.gear);
                    this.setTachometer(value.rpm, value.maxRpm);
                }
            } catch (error) {
                console.error(error);
            }
        },
        show() {
             
            this.data.speedometerEl.style.right = "0vh";
            this.data.speedometerEl.style.opacity = "1";
            document.querySelector(".nelacoste-mods-hud__green-zone").style.bottom = "25vh";

        },
        hide() {
             
            this.data.speedometerEl.style.right = "-70vh";
            this.data.speedometerEl.style.opacity = "0";
            document.querySelector(".nelacoste-mods-hud__green-zone").style.bottom = "5vh";

        },
        setGear(value) {
            const htmlValues = this.getBigSizeValue(value);
            this.data.tachometer.gearEl.innerHTML = htmlValues;
        },
        setTachometer(rpm, maxRpm) {
             
            if (window.__hassleTemplate.interface("Hud").speedometer.tachometer.show && rpm / maxRpm > 0.5) {
                this.data.tachometer.barEl.src = `nelacoste-mods/img/speed/arrow-glow.png`;
            } else {
                this.data.tachometer.barEl.src = `nelacoste-mods/img/speed/arrow.png`;
            }

            if (rpm > maxRpm) rpm = maxRpm;

            this.data.tachometer.barEl.style.transform = `rotate(${(rpm / maxRpm) * (507 - 180) + 180}deg)`;
        },
        setMileage(km) {
            const htmlValues = this.getBigSizeValue(km);
            this.data.mileageEl.innerHTML = htmlValues;
        },
        setSpeed(speed) {
            const htmlValues = this.getBigSizeValue(speed);
            const maxSpeed = 360;
            this.data.speed.valueEl.innerHTML = htmlValues;

            if (speed > maxSpeed) speed = maxSpeed;

            const deg = (speed / maxSpeed) * this.barsValues.speed.dashArray;

            this.data.speed.barEl.style.transform = `rotate(${deg}deg) scale(-1)`;
        },
        setDamage(floatDamage) {
             
            this.data.damage.progress.style.width = `${Math.floor(floatDamage * 100)}%`;
        },
        setWash(floatWash) {
            this.data.wash.progress.style.width = `${Math.floor(floatWash * 100)}%`;
        },
        setFuel(fuel) {
            const htmlValues = this.getSmallSizeValue(fuel);
            const maxFuel = window.__hassleTemplate.interface("Hud").speedometer.maxFuel;
            const valueBar = (fuel / maxFuel) * 100;
            const valueColor =
                valueBar <= 5
                    ? "#DB2C22"
                    : valueBar <= 25
                    ? "#DB4222"
                    : valueBar <= 35
                    ? "#DB7122"
                    : valueBar <= 50
                    ? "#DB9C22"
                    : valueBar <= 65
                    ? "#CFC023"
                    : valueBar <= 80
                    ? "#9FC42B"
                    : valueBar <= 90
                    ? "#6CC733"
                    : "#3ACB3B";

            this.data.fuel.valueEl.innerHTML = htmlValues;
            this.data.fuel.progress.style.width = `${valueBar}%`;
            this.data.fuel.progress.style.backgroundColor = valueColor;
        },
        getSmallSizeValue(value) {
            const stringValue = value.toString().split("");
            let resHTML = "";

            for (let i = 0; i < stringValue.length; i += 1) {
                resHTML += `<img class="nelacoste-mods-digit nelacoste-mods-digit-${stringValue[i]} nelacoste-mods-digit-small" src="nelacoste-mods/img/speed/${stringValue[i]}.png" alt="" srcset="">`;
            }

            return resHTML;
        },
        getBigSizeValue(value) {
            const stringValue = value.toString().split("");
            let resHTML = "";

            for (let i = 0; i < stringValue.length; i += 1) {
                resHTML += `<img class="nelacoste-mods-digit nelacoste-mods-digit-${stringValue[i]} nelacoste-mods-digit-big" src="nelacoste-mods/img/speed/${stringValue[i]}.png" alt="" srcset="">`;
            }

            return resHTML;
        },
        create(speedometerEl) {
            this.data.speedometerEl = speedometerEl;

            this.data.speed.valueEl = speedometerEl.querySelector(".nelacoste-mods-speedometer-speed__value");
            this.data.speed.barEl = speedometerEl.querySelector(".nelacoste-mods-speedometer-speed__arrow");

            this.data.fuel.valueEl = speedometerEl.querySelector(".nelacoste-mods-speedometer-fuel__value");
            this.data.fuel.progress = speedometerEl.querySelector(".nelacoste-mods-fuel-bar__value");

            this.data.wash.progress = speedometerEl.querySelector(".nelacoste-mods-wash-bar__value");
            this.data.wash.valueEl = speedometerEl.querySelector(".nelacoste-mods-speedometer-wash__value");

            this.data.damage.progress = speedometerEl.querySelector(".nelacoste-mods-damage-bar__value");
            this.data.damage.valueEl = speedometerEl.querySelector(".nelacoste-mods-speedometer-damage__value");

            this.data.mileageEl = speedometerEl.querySelector(".nelacoste-mods-speedometer-mileage__value");

            this.data.paramsEls = speedometerEl.querySelector(".nelacoste-mods-speedometer__params").children;

            this.data.turnsEls = speedometerEl.querySelector(".nelacoste-mods-speedometer__turns").children;

            this.data.tachometer.barEl = speedometerEl.querySelector(".nelacoste-mods-tachometer__arrow");
            this.data.tachometer.wrapper = speedometerEl.querySelector(".nelacoste-mods-speedometer__tachometer");
            this.data.tachometer.gearEl = this.data.tachometer.wrapper.querySelector("#nelacoste-mods-tachometer-gear");

        },
        init() {
            const text = `
            <div style="display: none" class="nelacoste-mods-speedometer__tachometer">
    <img class="nelacoste-mods-tachometer__arrow" src="nelacoste-mods/img/speed/arrow.png" alt="">
    <div class="nelacoste-mods-tachometer__data">
        <div id="nelacoste-mods-tachometer-gear">        
            <img class="nelacoste-mods-digit nelacoste-mods-digit-0 nelacoste-mods-digit-big" src="nelacoste-mods/img/speed/0.png" alt="">
        </div>
    </div>
</div>
<img class="nelacoste-mods-speedometer-bg" src="nelacoste-mods/img/speed/back.png" alt="" srcset="">
<div class="nelacoste-mods-speedometer__speed"><img class="nelacoste-mods-speedometer-speed__arrow" src="nelacoste-mods/img/speed/arrow.png" alt="" srcset="">
  <div class="nelacoste-mods-speedometer-speed__data"><span class="nelacoste-mods-speedometer-speed__value"><img class="nelacoste-mods-digit nelacoste-mods-digit-0 nelacoste-mods-digit-big" src="nelacoste-mods/img/speed/0.png" alt="" srcset=""></span></div>
</div>
<div class="nelacoste-mods-speedometer__mileage"><span class="nelacoste-mods-speedometer-mileage__value"><img class="nelacoste-mods-digit nelacoste-mods-digit-0 nelacoste-mods-digit-big" src="nelacoste-mods/img/speed/0.png" alt="" srcset=""> <img class="nelacoste-mods-digit nelacoste-mods-digit-0 nelacoste-mods-digit-big" src="nelacoste-mods/img/speed/0.png" alt="" srcset=""> <img class="nelacoste-mods-digit nelacoste-mods-digit-0 nelacoste-mods-digit-big" src="nelacoste-mods/img/speed/0.png" alt="" srcset=""> <img class="nelacoste-mods-digit nelacoste-mods-digit-0 nelacoste-mods-digit-big" src="nelacoste-mods/img/speed/0.png" alt="" srcset=""> <img class="nelacoste-mods-digit nelacoste-mods-digit-0 nelacoste-mods-digit-big" src="nelacoste-mods/img/speed/0.png" alt="" srcset=""> <img class="nelacoste-mods-digit nelacoste-mods-digit-0 nelacoste-mods-digit-big" src="nelacoste-mods/img/speed/0.png" alt="" srcset=""></span><img class="nelacoste-mods-speedometer-mileage__icon" src="nelacoste-mods/img/speed/km.png" alt="" srcset=""></div>
<div class="nelacoste-mods-speedometer__turns">
  <div class="nelacoste-mods-speedometer-turn__left"></div>
  <div class="nelacoste-mods-speedometer-turn__right"></div>
</div>
<div class="nelacoste-mods-speedometer__params">
  <div class="nelacoste-mods-spedometer-param__lights nelacoste-mods-spedometer-param--active"></div>
  <div class="nelacoste-mods-spedometer-param__key nelacoste-mods-spedometer-param--active"></div>
  <div class="nelacoste-mods-spedometer-param__rem nelacoste-mods-spedometer-param--active"></div>
  <div class="nelacoste-mods-spedometer-param__doors nelacoste-mods-spedometer-param--active"></div>
</div>
<div class="nelacoste-mods-speedometer__fuel">
  <div class="nelacoste-mods-speedometer-fuel__data nelacoste-mods-speedometer-data">
    <div class="nelacoste-mods-speedometer-fuel__icon"></div>
    <div class="nelacoste-mods-speedometer-fuel__value"><img class="nelacoste-mods-digit nelacoste-mods-digit-5 nelacoste-mods-digit-small" src="nelacoste-mods/img/speed/5.png" alt="" srcset=""> <img class="nelacoste-mods-digit nelacoste-mods-digit-4 nelacoste-mods-digit-small" src="nelacoste-mods/img/speed/4.png" alt="" srcset=""></div>
    <div class="nelacoste-mods-speedometer-fuel__bar">
      <div class="nelacoste-mods-fuel-bar__value"></div>
    </div>
  </div>
</div>
<div class="nelacoste-mods-speedometer__progress-bar">
  <div class="nelacoste-mods-speedometer__damage">
    <div class="nelacoste-mods-speedometer-damage__data">
      <div class="nelacoste-mods-speedometer-damage__icon"><img class="nelacoste-mods-damage__icon" src="nelacoste-mods/img/speed/damage.png" alt="" srcset=""></div>
      <div class="nelacoste-mods-speedometer-damage__bar">
        <div class="nelacoste-mods-damage-bar__value"></div>
      </div>
    </div>
  </div>
  <div class="nelacoste-mods-speedometer__wash">
    <div class="nelacoste-mods-speedometer-wash__data">
      <div class="nelacoste-mods-speedometer-wash__icon"><img class="nelacoste-mods-wash__icon" src="nelacoste-mods/img/speed/wash.png" alt="" srcset=""></div>
      <div class="nelacoste-mods-speedometer-wash__bar">
        <div class="nelacoste-mods-wash-bar__value"></div>
      </div>
    </div>
  </div>
</div>`;
            const speedometerEl = jsLoader._x1040123.ljfkles(text, "nelacoste-mods-speedometer", (prop, value) =>
                this.onChangeInfo(prop, value)
            );

            this.create(speedometerEl);

            window.__hassleTemplate.interface("Hud").speedometer.show = 0;
        },
    },
    logoChanger: {
        data: {
            defaultLogo: "nelacoste-mods-logo-1",
            logo: "",
            prevLogo: "",
        },

        loadConfig() {
            const logo = jsLoader.localStorage.getItem("nelacoste-mods-hud-logo");

            if (logo === null) {
                this.data.logo = this.data.defaultLogo;
                this.saveConfig(this.data.defaultLogo);
                return;
            }

            this.data.logo = logo;
        },

        saveConfig(logo) {
            jsLoader.localStorage.setItem("nelacoste-mods-hud-logo", logo);
        },

        applyHudLogo(logo) {
            document.body.classList.add(logo);
        },

        removeHudLogo(logo) {
            document.body.classList.remove(logo);
        },

        changeHudLogo(logo) {
            if (this.data.prevLogo) this.removeHudLogo(this.data.prevLogo);

            this.applyHudLogo(logo);

            this.data.prevLogo = logo;

            if (logo === this.data.logo) return;

            this.data.logo = logo;
            this.saveConfig(logo);
        },

        addMenuOption() {
            jsLoader.mainMenu.addNewOption(3, "Вариант лого", {
                data: [
                    {
                        id: "nelacoste-mods-logo-1",
                        value: `1`,
                        img: `<img src="nelacoste-mods/img/logo-1/1.png" class="nelacoste-mods-prev-mn">`,
                    },
                    {
                        id: "nelacoste-mods-logo-2",
                        value: `2`,
                        img: `<img src="nelacoste-mods/img/logo-2/1.png" class="nelacoste-mods-prev-mn">`,
                    },
                    {
                        id: "nelacoste-mods-logo-3",
                        value: `3`,
                        img: `<img src="nelacoste-mods/img/logo-3/1.png" class="nelacoste-mods-prev-mn">`,
                    },
                ],
                selectedId: this.data.logo,
                callback: ({ id }) => {
                    this.changeHudLogo(id);
                },
            });
        },

        init() {
            this.loadConfig();

            this.changeHudLogo(this.data.logo);

            this.addMenuOption();
        },
    },
    init(jslInjected) {
        jsLoader = jslInjected;

        this.paramsPercentage.init();

        this.hud.init();
        this.speedometer.init();
        this.logoChanger.init();
        jsLoader.showAddedScript(`HUD ${nameMod} v${vol}`, "info");
    },
};

window.openInterface = new Proxy(window.openInterface, {
    apply: (target, thisArgs, args) => {
        Reflect.apply(target, thisArgs, args);

        if (args[0] === "Trade") {
            jsLoader.runtime.executeFunctionWhen(() => {
                const paths1 = window.__hassleTemplate.interface('Trade').firstPlayerImages
                paths1['/src/assets/images/trade/player1/business.svg'] = 'nelacoste-mods/img/interfaces/trade/business.png'
                paths1['/src/assets/images/trade/player1/car.svg'] = 'nelacoste-mods/img/interfaces/trade/car.png'
                paths1['/src/assets/images/trade/player1/family.svg'] = 'nelacoste-mods/img/interfaces/trade/family.png'
                paths1['/src/assets/images/trade/player1/football.svg'] = 'nelacoste-mods/img/interfaces/trade/football.png'
                paths1['/src/assets/images/trade/player1/garage.svg'] = 'nelacoste-mods/img/interfaces/trade/garage.png'
                paths1['/src/assets/images/trade/player1/home.svg'] = 'nelacoste-mods/img/interfaces/trade/home.png'              
                paths1['/src/assets/images/trade/player1/kiosk.svg'] = 'nelacoste-mods/img/interfaces/trade/kiosk.png'
                paths1['/src/assets/images/trade/player1/kitchen-garden.svg'] = 'nelacoste-mods/img/interfaces/trade/kitchen-garden.png'      
                paths1['/src/assets/images/trade/player1/money.svg'] = 'nelacoste-mods/img/interfaces/trade/money.png'
                paths1['/src/assets/images/trade/player1/none.svg'] = 'nelacoste-mods/img/interfaces/trade/none.png'      
                paths1['/src/assets/images/trade/player1/sim.svg'] = 'nelacoste-mods/img/interfaces/trade/sim.png'
                
                const paths2 = window.__hassleTemplate.interface('Trade').secondPlayerImages
                paths2['/src/assets/images/trade/player2/business.svg'] = 'nelacoste-mods/img/interfaces/trade/business.png'
                paths2['/src/assets/images/trade/player2/car.svg'] = 'nelacoste-mods/img/interfaces/trade/car.png'
                paths2['/src/assets/images/trade/player2/family.svg'] = 'nelacoste-mods/img/interfaces/trade/family.png'
                paths2['/src/assets/images/trade/player2/football.svg'] = 'nelacoste-mods/img/interfaces/trade/football.png'
                paths2['/src/assets/images/trade/player2/garage.svg'] = 'nelacoste-mods/img/interfaces/trade/garage.png'
                paths2['/src/assets/images/trade/player2/home.svg'] = 'nelacoste-mods/img/interfaces/trade/home.png'              
                paths2['/src/assets/images/trade/player2/kiosk.svg'] = 'nelacoste-mods/img/interfaces/trade/kiosk.png'
                paths2['/src/assets/images/trade/player2/kitchen-garden.svg'] = 'nelacoste-mods/img/interfaces/trade/kitchen-garden.png'      
                paths2['/src/assets/images/trade/player2/money.svg'] = 'nelacoste-mods/img/interfaces/trade/money.png'
                paths2['/src/assets/images/trade/player2/none.svg'] = 'nelacoste-mods/img/interfaces/trade/none.png'      
                paths2['/src/assets/images/trade/player2/sim.svg'] = 'nelacoste-mods/img/interfaces/trade/sim.png'
                
                if (window.__hassleTemplate.interface("Trade").player1.item == -1) {
                    document.querySelector('.trade__card-image.player1 img').src = 'nelacoste-mods/img/interfaces/trade/none.png'
                }
                if (window.__hassleTemplate.interface("Trade").player2.item == -1) {
                    document.querySelector('.trade__card_player .trade__card-image img').src = 'nelacoste-mods/img/interfaces/trade/none.png'
                }
            }, () => window.__hassleTemplate.interface('Trade') !== false);
        };
    }
});

window.openInterface = new Proxy(window.openInterface, {
    apply: (target, thisArgs, args) => {
        Reflect.apply(target, thisArgs, args);

        if (args[0] === "CasinoDice") {
            jsLoader.runtime.executeFunctionWhen(() => {
                const paths = window.__hassleTemplate.interface('CasinoDice').imagesDice
                paths['/src/assets/images/casino/dice/dices/1.svg'] = 'nelacoste-mods/img/interfaces/dice/1.svg'
                paths['/src/assets/images/casino/dice/dices/2.svg'] = 'nelacoste-mods/img/interfaces/dice/2.svg'
                paths['/src/assets/images/casino/dice/dices/3.svg'] = 'nelacoste-mods/img/interfaces/dice/3.svg'
                paths['/src/assets/images/casino/dice/dices/4.svg'] = 'nelacoste-mods/img/interfaces/dice/4.svg'
                paths['/src/assets/images/casino/dice/dices/5.svg'] = 'nelacoste-mods/img/interfaces/dice/5.svg'
                paths['/src/assets/images/casino/dice/dices/6.svg'] = 'nelacoste-mods/img/interfaces/dice/6.svg'              
            }, () => window.__hassleTemplate.interface('CasinoDice') !== false)
        }
    }
})

window.openInterface = new Proxy(window.openInterface, {
    apply: (target, thisArg, args) => {
        Reflect.apply(target, thisArg, args)
        if (args[0] === "Fuel") {
            jsLoader.runtime.executeFunctionWhen(() => {
                window.__hassleTemplate.interface('Fuel')._.components.FuelTank.methods.calcFill = function(s) {
                    const l = s.x;
                    const  t = this.$refs.container.getBoundingClientRect().left;
                    let v = l - t;

                    if (s.touches) {
                      let u = s.touches[s.touches.length - 1];
                      const r = u.target.getBoundingClientRect().left;
                      u && (v = u.clientX - r);
                    }

                    const i = this.$el.offsetHeight;
                    const e = Math.ceil((v / i) * 100);

                    return e > 100 ? 100 : e < 0 ? 0 : e;
                };
            }, () => window.__hassleTemplate.interface('Fuel') !== false)
        }
    }
})

const conditionsOfWindowType = [2, 4, 5];

window.addDialogInQueue = new Proxy(window.addDialogInQueue, {
    apply: (target, thisArg, args) => {
        let params = typeof args === 'string' ? JSON.parse(args) : args;
        let windowType = typeof params[0] === 'string' ? JSON.parse(params[0]) : params[0];

        if (conditionsOfWindowType.includes(windowType[1])) {
            if (!!document.querySelector('.window__content-container')) document.querySelector('.window').remove();
            
            Reflect.apply(target, thisArg, args);
            
            const interval = setInterval(() => {
                if (document.querySelector('.window__content-container') ) {
                    clearInterval(interval);
                    document.querySelector('.window').setAttribute('data-dialog-type', '2');
                }
            }, 50);

            return;
        };

        return Reflect.apply(target, thisArg, args);
    },
})

return nelacosteMods;
})();
  }

  function ready() {
    try {
      const t = window.__hassleTemplate;
      if (!t || typeof t.loader !== "function") return false;
      const l = t.loader();
      return !!(l && l.mainMenu && l.runtime && l.log && l.localStorage &&
                typeof window.openInterface === "function" && typeof window.addDialogInQueue === "function");
    } catch (e) { return false; }
  }

  function start() {
    injectCss();
    startAssetObserver();
    const mod = hudFactory();
    mod.init(window.__hassleTemplate.loader());
  }

  if (ready()) start();
  else {
    let tries = 0;
    const iv = setInterval(() => {
      if (ready()) { clearInterval(iv); start(); }
      else if (++tries > 600) clearInterval(iv);
    }, 100);
  }
})();

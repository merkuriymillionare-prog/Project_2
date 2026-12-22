/* nelacoste-mods - HUD in one file (js + css). Images/fonts: uiresources/Nelacoste-mods/{img,font}/. Settings: /nmods in chat.
   The file is pure ASCII (all non-ASCII chars are \\u escapes) so the game cannot garble it. */
(function () {
  if (window.__nelacosteModsLoaded) return;
  window.__nelacosteModsLoaded = true;

  // true - old window/interface style for all game windows (interface.txt: modals, inventory ...)
  const USE_OLD_INTERFACE_STYLE = true;
  const INTERFACE_CSS = "/* ==================== \u0414\u0438\u0430\u043b\u043e\u0433\u0438 \u0432 \u0441\u0442\u0438\u043b\u0435 SA-MP ==================== */\n/* \u0412\u0438\u0434 \u2014 \u0434\u0438\u0430\u043b\u043e\u0433\u0438 SA-MP 0.3.7: \u0448\u0430\u043f\u043a\u0430, \u0442\u0451\u043c\u043d\u0430\u044f \u043f\u0440\u043e\u0437\u0440\u0430\u0447\u043d\u0430\u044f \u043f\u043e\u0434\u043b\u043e\u0436\u043a\u0430 (\u0431\u0435\u0437 \u0441\u0438\u043d\u0435\u0433\u043e \u0444\u043e\u043d\u0430), \u0441\u043f\u0438\u0441\u043e\u043a \u0432 \u0440\u0430\u043c\u043a\u0435 \u0441\u043e \u0441\u043a\u043e\u0441\u043e\u043c,\n   \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u0430\u044f \u0441\u0442\u0440\u043e\u043a\u0430 #81181C, \u0448\u0430\u043f\u043a\u0430 \u0442\u0430\u0431\u043b\u0438\u0446\u044b \u0438 \u043f\u043e\u044f\u0441\u043d\u0435\u043d\u0438\u044f #A9C4E4, \u043f\u043e\u043b\u043e\u0441\u0430 \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438 \u0441 \u043a\u0440\u0443\u0433\u043b\u044b\u043c\u0438 \u0441\u0442\u0440\u0435\u043b\u043a\u0430\u043c\u0438, \u043a\u043d\u043e\u043f\u043a\u0438-\u00ab\u0442\u0430\u0431\u043b\u0435\u0442\u043a\u0438\u00bb.\n   \u0428\u0440\u0438\u0444\u0442 \u2014 Arimo Bold (\u0441\u0432\u043e\u0431\u043e\u0434\u043d\u044b\u0439 \u043a\u043b\u043e\u043d Arial, \u0431\u0435\u0437 \u043f\u0435\u0440\u0435\u043a\u0440\u044b\u0442\u0438\u0439 \u043a\u043e\u043d\u0442\u0443\u0440\u043e\u0432), \u00abSAMP Arimo\u00bb, \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0430\u0435\u0442 index.js.\n   \u0422\u0438\u043f \u043e\u043a\u043d\u0430 \u0441\u0442\u0430\u0432\u0438\u0442 index.js (dialogs): \u0430\u0442\u0440\u0438\u0431\u0443\u0442 data-samp = msgbox | input | list | tablist | image \u043d\u0430 .window.\n\n   \u0420\u0430\u0437\u043c\u0435\u0440\u044b \u043e\u043a\u043d\u0430 \u2014 \u0438\u0433\u0440\u043e\u0432\u044b\u0435, \u043a\u0430\u043a \u0432 \u0441\u0442\u0430\u043d\u0434\u0430\u0440\u0442\u0435 \u0438 \u0434\u0440\u0443\u0433\u0438\u0445 \u0441\u0431\u043e\u0440\u043a\u0430\u0445: \u0448\u0438\u0440\u0438\u043d\u0443 \u0438 \u0432\u044b\u0441\u043e\u0442\u0443 \u0438\u0433\u0440\u0430 \u0441\u0447\u0438\u0442\u0430\u0435\u0442 \u0441\u0430\u043c\u0430 (\u0437\u0430\u043c\u0435\u0440 \u0442\u0435\u043a\u0441\u0442\u0430,\n   \u0438\u043d\u043b\u0430\u0439\u043d\u043e\u0432\u044b\u0435 width / min-width, \u0443 \u0441\u043f\u0438\u0441\u043a\u0430 \u043d\u0430\u0438\u043c\u0435\u043d\u044c\u0448\u0438\u0435 40vh \u00d7 43.89vh, \u0443 \u0442\u0435\u043a\u0441\u0442\u0430 40vh, \u043f\u043e\u043b\u043e\u0441\u044b 1.6vh \u0441\u043f\u0440\u0430\u0432\u0430 \u0438 \u0441\u043d\u0438\u0437\u0443\n   \u043f\u043e\u0434 \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0443 \u0441 \u043e\u0442\u0440\u0438\u0446\u0430\u0442\u0435\u043b\u044c\u043d\u044b\u043c \u043f\u043e\u043b\u0435\u043c). \u0417\u0434\u0435\u0441\u044c \u043d\u0435 \u043c\u0435\u043d\u044f\u0435\u043c \u043d\u0438 \u043e\u0434\u043d\u043e\u0433\u043e \u0438\u0437 \u044d\u0442\u0438\u0445 \u0440\u0430\u0437\u043c\u0435\u0440\u043e\u0432 \u0438 \u043f\u043e\u043b\u0435\u0439 \u043a\u043e\u043b\u043e\u043d\u043e\u043a, \u043e\u0442 \u043a\u043e\u0442\u043e\u0440\u044b\u0445\n   \u0438\u0433\u0440\u0430 \u0441\u0447\u0438\u0442\u0430\u0435\u0442 \u0448\u0438\u0440\u0438\u043d\u0443, \u2014 \u0442\u043e\u043b\u044c\u043a\u043e \u0432\u0438\u0434. \u0420\u0430\u043c\u043a\u0443 \u0441\u043f\u0438\u0441\u043a\u0430 \u0438 \u043a\u043e\u043b\u043e\u043d\u043a\u0443 \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438 \u0440\u0438\u0441\u0443\u044e\u0442 \u043f\u0441\u0435\u0432\u0434\u043e\u044d\u043b\u0435\u043c\u0435\u043d\u0442\u044b, \u043c\u0435\u0441\u0442\u0430 \u043e\u043d\u0438 \u043d\u0435 \u0437\u0430\u043d\u0438\u043c\u0430\u044e\u0442.\n   cohtml: \u0442\u043e\u043b\u044c\u043a\u043e \u044f\u0432\u043d\u044b\u0439 flex, \u0431\u0435\u0437 gap / :not(), \u0443 \u0430\u0431\u0441\u043e\u043b\u044e\u0442\u043d\u044b\u0445 \u0431\u043b\u043e\u043a\u043e\u0432 \u2014 \u0447\u0438\u0441\u043b\u0430 \u0438\u043b\u0438 left/right/top/bottom \u043e\u0442 \u043f\u0440\u044f\u043c\u043e\u0433\u043e \u0440\u043e\u0434\u0438\u0442\u0435\u043b\u044f. */\n\nbody #app .window {\n  --wd-font-size: 1.667vh !important;\n  --wd-margin: 0vh !important;\n  font-family: \"SAMP Arimo\", \"Open Sans\";\n}\n\n/* cohtml \u0441\u0447\u0438\u0442\u0430\u0435\u0442 \u0440\u0430\u0437\u043c\u0435\u0440\u044b \u043f\u043e border-box, Chrome \u2014 \u043f\u043e content-box: \u0432\u044b\u0440\u0430\u0432\u043d\u0438\u0432\u0430\u0435\u043c, \u0447\u0442\u043e\u0431\u044b \u0441\u0442\u0435\u043d\u0434 \u0441\u043e\u0432\u043f\u0430\u0434\u0430\u043b \u0441 \u0438\u0433\u0440\u043e\u0439 */\nbody #app .window * {\n  box-sizing: border-box;\n}\n\n/* ----- \u041e\u043a\u043d\u043e \u0438 \u0448\u0430\u043f\u043a\u0430 ----- */\nbody #app .window .modal-container-wrapper,\nbody #app .window.dialog-surface {\n  padding: 0;\n  border: none;\n  border-radius: 0;\n  background: rgba(0, 0, 0, 0.85);\n  box-shadow: none;\n}\n\nbody #app .window .modal-container {\n  padding: 0;\n  border: 0 !important;\n  border-radius: 0;\n}\n\nbody #app .window .modal__pattern-wrapper,\nbody #app .window .modal-container-wrapper > .dialog-surface__decor {\n  display: none;\n}\n\n/* \u0428\u0430\u043f\u043a\u0430 \u0432 \u043f\u043e\u0442\u043e\u043a\u0435, \u043a\u0430\u043a \u0443 \u0438\u0433\u0440\u044b: \u0434\u043b\u0438\u043d\u043d\u044b\u0439 \u0437\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u0441\u0430\u043c \u0440\u0430\u0441\u0448\u0438\u0440\u044f\u0435\u0442 \u043e\u043a\u043d\u043e */\nbody #app .window[data-samp-notitle] .modal__title {\n  display: none;\n}\n\nbody #app .window .modal__title,\nbody #app .window .dialog-title__text {\n  height: 3vh;\n  margin: 0;\n  padding: 0 0.7vh;\n  background: rgba(0, 0, 0, 0.6);\n  font-family: \"SAMP Arimo\", \"Open Sans\";\n  font-size: 1.667vh;\n  font-weight: 700;\n  font-style: normal;\n  line-height: 3vh;\n  letter-spacing: 0;\n  text-transform: none;\n  text-align: left;\n  white-space: nowrap;\n  color: #d2d2d2;\n  text-shadow: 0.093vh 0.093vh 0 #000;\n}\n\n/* \u0422\u0435\u043b\u043e \u043e\u043a\u043d\u0430. \u041a\u043e\u043d\u0442\u0435\u0439\u043d\u0435\u0440 \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438 \u0438\u0433\u0440\u044b \u0437\u0430\u0445\u043e\u0434\u0438\u0442 \u043d\u0430 1.6vh \u0432 \u043f\u0440\u0430\u0432\u043e\u0435 \u043f\u043e\u043b\u0435 (\u0442\u0430\u043c \u0435\u0433\u043e \u043f\u043e\u043b\u043e\u0441\u0430 \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438), \u043f\u043e\u044d\u0442\u043e\u043c\u0443 \u0441\u043f\u0440\u0430\u0432\u0430\n   \u043f\u043e\u043b\u0435 \u0431\u043e\u043b\u044c\u0448\u0435 \u043d\u0430 \u044d\u0442\u0438 1.6vh: \u0443 \u0442\u0435\u043a\u0441\u0442\u0430 \u043f\u043e\u043b\u044f 1.6vh \u0441 \u043e\u0431\u0435\u0438\u0445 \u0441\u0442\u043e\u0440\u043e\u043d, \u0440\u0430\u043c\u043a\u0430 \u0441\u043f\u0438\u0441\u043a\u0430 (\u0432\u043c\u0435\u0441\u0442\u0435 \u0441 \u043a\u043e\u043b\u043e\u043d\u043a\u043e\u0439 \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438)\n   \u0441\u0442\u043e\u0438\u0442 \u0432 0.6vh \u043e\u0442 \u043a\u0440\u0430\u0451\u0432 \u043e\u043a\u043d\u0430 */\nbody #app .window .window__container {\n  display: flex;\n  flex-direction: column;\n  margin: 0;\n  padding: 0.6vh 1.6vh 0.8vh;\n}\n\nbody #app .window[data-samp=\"list\"] .window__container,\nbody #app .window[data-samp=\"tablist\"] .window__container {\n  padding: 0.6vh 2.2vh 0.8vh 0.6vh;\n}\n\nbody #app .window .window__subtitle {\n  margin: 0 0 0.5vh;\n  font-family: \"SAMP Arimo\", \"Open Sans\";\n  font-size: 1.667vh;\n  font-weight: 700;\n  line-height: 2.13vh;\n  color: #a9c4e4;\n  text-shadow: 0.093vh 0.093vh 0 #000;\n}\n\n/* \u0412\u0435\u0441\u044c \u0442\u0435\u043a\u0441\u0442 \u043e\u043a\u043d\u0430 \u2014 Arimo Bold \u0441 \u0442\u0435\u043d\u044c\u044e SA-MP. \u0426\u0432\u0435\u0442 \u0431\u0435\u0437 \u043a\u043e\u0434\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u2014 \u0433\u043e\u043b\u0443\u0431\u043e\u0439, \u043a\u0430\u043a \u0442\u0435\u043a\u0441\u0442 \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0439 SA-MP;\n   \u0441\u0442\u0440\u043e\u043a\u0438 \u0441\u043f\u0438\u0441\u043a\u043e\u0432 \u043d\u0438\u0436\u0435 \u2014 \u0431\u0435\u043b\u044b\u0435. \u0426\u0432\u0435\u0442\u0430 \u0438\u0437 \u043a\u043e\u0434\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u0441\u0442\u043e\u044f\u0442 \u0438\u043d\u043b\u0430\u0439\u043d\u043e\u043c \u0438 \u043e\u0441\u0442\u0430\u044e\u0442\u0441\u044f */\nbody #app .window p,\nbody #app .window .window-text__item,\nbody #app .window .window-input__text,\nbody #app .window .window__description {\n  font-family: \"SAMP Arimo\", \"Open Sans\";\n  font-size: 1.667vh;\n  font-weight: 700;\n  color: #a9c4e4;\n  text-shadow: 0.093vh 0.093vh 0 #000;\n}\n\n/* ----- \u041a\u043e\u043d\u0442\u0435\u0439\u043d\u0435\u0440\u044b \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438 ----- */\nbody #app .window .scrollable-container__container {\n  mask-image: none !important;\n}\n\nbody #app .window .window-text__item {\n  line-height: 2.13vh;\n}\n\nbody #app .window .window-input__text-wrapper,\nbody #app .window .window-input__text,\nbody #app .window .window-input__text p {\n  line-height: 2.13vh;\n}\n\n/* \u041e\u043a\u043d\u043e \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438 \u0442\u0435\u043a\u0441\u0442\u0430 \u2014 \u043d\u0435 \u0432\u044b\u0448\u0435 \u043a\u043e\u043d\u0442\u0435\u0439\u043d\u0435\u0440\u0430 \u0438\u0433\u0440\u044b (65vh \u0443 \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u044f, 60vh \u0443 \u043f\u043e\u043b\u044f \u0432\u0432\u043e\u0434\u0430, \u0431\u0435\u0437 \u043d\u0438\u0436\u043d\u0435\u0439 \u043f\u043e\u043b\u043e\u0441\u044b 1.6vh) */\nbody #app .window[data-samp=\"msgbox\"] .scrollable-container__container {\n  max-height: 63.4vh;\n}\n\nbody #app .window[data-samp=\"input\"] .scrollable-container__container {\n  max-height: 58.4vh;\n}\n\n/* \u041f\u043e\u043b\u043e\u0441\u0430 \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438 \u0434\u043b\u0438\u043d\u043d\u043e\u0433\u043e \u0442\u0435\u043a\u0441\u0442\u0430 \u2014 \u0432 \u043f\u043e\u043b\u043e\u0441\u0435 1.6vh \u0441\u043f\u0440\u0430\u0432\u0430, \u043a\u043e\u0442\u043e\u0440\u0443\u044e \u0438\u0433\u0440\u0430 \u0434\u043b\u044f \u043d\u0435\u0451 \u043e\u0441\u0442\u0430\u0432\u043b\u044f\u0435\u0442; SA-MP \u2014 \u0431\u0435\u0437 \u0441\u0442\u0440\u0435\u043b\u043e\u043a */\nbody #app .window[data-samp=\"msgbox\"] .scrollable-container__rail_y,\nbody #app .window[data-samp=\"input\"] .scrollable-container__rail_y {\n  right: 0.3vh;\n  width: 1vh;\n}\n\n/* ----- \u0421\u043f\u0438\u0441\u043e\u043a: \u0440\u0430\u043c\u043a\u0430 \u0441\u043e \u0441\u043a\u043e\u0441\u043e\u043c \u0438 \u0441\u0442\u0440\u043e\u043a\u0438 ----- */\n/* \u041a\u043e\u043d\u0442\u0435\u0439\u043d\u0435\u0440 \u0441\u043f\u0438\u0441\u043a\u0430 \u2014 \u0438\u0433\u0440\u043e\u0432\u043e\u0439 (\u0448\u0438\u0440\u0438\u043d\u0430, \u043d\u0430\u0438\u043c\u0435\u043d\u044c\u0448\u0438\u0435 40vh \u00d7 43.89vh, \u043d\u0430\u0438\u0431\u043e\u043b\u044c\u0448\u0430\u044f \u0432\u044b\u0441\u043e\u0442\u0430 65vh, \u043f\u043e\u043b\u043e\u0441\u044b 1.6vh \u0441\u043f\u0440\u0430\u0432\u0430\n   \u0438 \u0441\u043d\u0438\u0437\u0443). \u0412\u0438\u0434\u0438\u043c\u0430\u044f \u0440\u0430\u043c\u043a\u0430 \u2014 \u043e\u0442 \u0432\u0435\u0440\u0445\u0430 \u043a\u043e\u043d\u0442\u0435\u0439\u043d\u0435\u0440\u0430 \u0434\u043e \u0435\u0433\u043e \u043d\u0438\u0436\u043d\u0435\u0439 \u043f\u043e\u043b\u043e\u0441\u044b (bottom 1.6vh), \u0432\u043e \u0432\u0441\u044e \u0448\u0438\u0440\u0438\u043d\u0443 \u0432\u043c\u0435\u0441\u0442\u0435 \u0441 \u043f\u0440\u0430\u0432\u043e\u0439\n   \u043f\u043e\u043b\u043e\u0441\u043e\u0439 \u2014 \u0442\u0430\u043c \u043a\u043e\u043b\u043e\u043d\u043a\u0430 \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438. ::before \u2014 \u0447\u0451\u0440\u043d\u044b\u0439 \u0444\u043e\u043d \u0438 \u043b\u0435\u0432\u0430\u044f \u043b\u0438\u043d\u0438\u044f \u043a\u043e\u043b\u043e\u043d\u043a\u0438 \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438 (\u043f\u043e\u0434 \u0441\u0442\u0440\u043e\u043a\u0430\u043c\u0438),\n   ::after \u2014 \u0441\u0432\u0435\u0442\u043b\u0430\u044f \u0440\u0430\u043c\u043a\u0430 \u0441 \u0442\u0451\u043c\u043d\u043e\u0439 \u043b\u0438\u043d\u0438\u0435\u0439 \u0432\u043d\u0443\u0442\u0440\u0438 (\u043d\u0430\u0434 \u0441\u0442\u0440\u043e\u043a\u0430\u043c\u0438, \u0449\u0435\u043b\u0447\u043a\u0438 \u0441\u043a\u0432\u043e\u0437\u044c \u043d\u0435\u0451). \u041e\u043a\u043d\u043e \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438 \u043f\u043e\u0434\u043d\u044f\u0442\u043e \u043d\u0430\u0434\n   ::before (position: relative) \u2014 \u0442\u0430\u043a \u0441\u0442\u0440\u043e\u043a\u0438 \u0440\u0438\u0441\u0443\u044e\u0442\u0441\u044f \u043f\u043e\u0432\u0435\u0440\u0445 \u0444\u043e\u043d\u0430. \u041a\u043e\u043b\u043e\u043d\u043a\u0430 \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438 \u2014 SAMP_LIST.lane */\nbody #app .window[data-samp=\"list\"] .window__content-container,\nbody #app .window[data-samp=\"tablist\"] .window__content-container {\n  position: relative;\n  background: none;\n}\n\nbody #app .window[data-samp=\"list\"] .window__content-container::before,\nbody #app .window[data-samp=\"tablist\"] .window__content-container::before,\nbody #app .window[data-samp=\"list\"] .window__content-container::after,\nbody #app .window[data-samp=\"tablist\"] .window__content-container::after {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 0;\n  bottom: 1.6vh;\n  box-sizing: border-box;\n  pointer-events: none;\n}\n\nbody #app .window[data-samp=\"list\"] .window__content-container::before,\nbody #app .window[data-samp=\"tablist\"] .window__content-container::before {\n  background: #000;\n  box-shadow: inset -1.6vh 0 0 0 #000, inset -1.693vh 0 0 0 #a5a6a6, inset -1.786vh 0 0 0 #575857;\n}\n\nbody #app .window[data-samp=\"list\"] .window__content-container::after,\nbody #app .window[data-samp=\"tablist\"] .window__content-container::after {\n  border: 0.093vh solid #c5c5c4;\n  border-radius: 0.185vh;\n  box-shadow: inset 0 0 0 0.093vh #575857;\n}\n\n/* \u041e\u043a\u043d\u043e \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438 \u2014 \u043d\u0435 \u0432\u044b\u0448\u0435 \u043a\u043e\u043d\u0442\u0435\u0439\u043d\u0435\u0440\u0430 \u0438\u0433\u0440\u044b (\u043d\u0430\u0438\u0431\u043e\u043b\u044c\u0448\u0438\u0435 65vh \u0431\u0435\u0437 \u043d\u0438\u0436\u043d\u0435\u0439 \u043f\u043e\u043b\u043e\u0441\u044b 1.6vh): \u0438\u043d\u0430\u0447\u0435 \u0441\u0442\u0440\u043e\u043a\u0438 \u0434\u043b\u0438\u043d\u043d\u043e\u0433\u043e \u0441\u043f\u0438\u0441\u043a\u0430\n   \u0437\u0430\u0445\u043e\u0434\u044f\u0442 \u043f\u043e\u0434 \u0440\u0430\u043c\u043a\u0443, \u0430 \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0435 (\u0435\u0451 \u0432\u0435\u0434\u0451\u0442 \u0438\u0433\u0440\u0430 \u0447\u0435\u0440\u0435\u0437 scrollTop) \u043d\u0435\u0447\u0435\u0433\u043e \u043f\u0440\u043e\u043a\u0440\u0443\u0447\u0438\u0432\u0430\u0442\u044c */\nbody #app .window[data-samp=\"list\"] .scrollable-container__container,\nbody #app .window[data-samp=\"tablist\"] .scrollable-container__container {\n  position: relative;\n  max-height: 63.4vh;\n}\n\n/* \u041d\u0435\u0431\u043e\u043b\u044c\u0448\u043e\u0439 \u0437\u0430\u0437\u043e\u0440 \u0441\u0432\u0435\u0440\u0445\u0443 \u0438 \u0441\u043d\u0438\u0437\u0443 \u0432\u043d\u0443\u0442\u0440\u0438 \u0440\u0430\u043c\u043a\u0438 (\u043f\u043e \u0432\u044b\u0441\u043e\u0442\u0435 \u2014 \u043d\u0430 \u0448\u0438\u0440\u0438\u043d\u0443 \u043e\u043a\u043d\u0430 \u043d\u0435 \u0432\u043b\u0438\u044f\u0435\u0442) */\nbody #app .window[data-samp=\"list\"] .window__content,\nbody #app .window[data-samp=\"tablist\"] .window__content {\n  padding: 0.28vh 0;\n}\n\nbody #app .window .window-table__item {\n  height: 2.13vh;\n  margin: 0;\n  border: 0 !important;\n  border-radius: 0;\n  background: transparent;\n  box-shadow: none;\n  transition: none;\n}\n\nbody #app .window .window-table__item.selected,\nbody #app .window .window-table__item_selected {\n  background: #81181c !important;\n  border: 0 !important;\n  box-shadow: none;\n}\n\n/* \u041a\u043e\u043b\u043e\u043d\u043a\u0438 \u2014 \u0441 \u0438\u0433\u0440\u043e\u0432\u044b\u043c\u0438 \u043f\u043e\u043b\u044f\u043c\u0438 (\u043f\u043e \u043d\u0438\u043c \u0438\u0433\u0440\u0430 \u0441\u0447\u0438\u0442\u0430\u0435\u0442 \u0448\u0438\u0440\u0438\u043d\u0443), \u0442\u043e\u043b\u044c\u043a\u043e \u0442\u0435\u043a\u0441\u0442 \u0441\u043b\u0435\u0432\u0430, \u043a\u0430\u043a \u0432 SA-MP */\nbody #app .window .window-table__col {\n  height: 2.13vh;\n  justify-content: flex-start;\n  text-align: left;\n  font-family: \"SAMP Arimo\", \"Open Sans\";\n  font-size: 1.667vh;\n  font-weight: 700;\n  color: #fff;\n}\n\n/* \u041a\u0443\u0441\u043a\u0438 \u0441\u0442\u0440\u043e\u043a\u0438 \u0440\u0430\u0437\u043d\u043e\u0433\u043e \u0446\u0432\u0435\u0442\u0430 \u2014 \u043e\u0442\u0434\u0435\u043b\u044c\u043d\u044b\u0435 <p>: pre \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u0435\u0442 \u043f\u0440\u043e\u0431\u0435\u043b\u044b \u043d\u0430 \u0438\u0445 \u0441\u0442\u044b\u043a\u0430\u0445 (\u00ab\u0423\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u0430 (\u041d\u0435 \u0441\u043b\u043e\u043c\u0430\u043d\u0430)\u00bb) */\nbody #app .window .window-table__col p {\n  white-space: pre;\n  color: #fff;\n}\n\nbody #app .window .window-table__head {\n  height: 2.13vh;\n}\n\nbody #app .window .window-table__head .window-table__col,\nbody #app .window .window-table__head p {\n  color: #a9c4e4;\n}\n\n/* \u041e\u0442\u043c\u0435\u0442\u043a\u0430 \u0437\u0430\u043f\u0440\u0435\u0442\u0430 \u043f\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u0432 \u0441\u0442\u0440\u043e\u043a\u0435 \u2014 \u043f\u043e \u0432\u044b\u0441\u043e\u0442\u0435 \u0441\u0442\u0440\u043e\u043a\u0438 */\nbody #app .window .window-trade-ban {\n  height: 1.7vh;\n  padding: 0 0.37vh 0 0.185vh;\n  border-radius: 0.37vh;\n  font-size: 1.204vh;\n  line-height: 1.7vh;\n}\n\nbody #app .window .window-trade-ban__icon {\n  width: 1.204vh;\n  height: 1.204vh;\n}\n\n/* \u0421\u043f\u0438\u0441\u043e\u043a-\u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438 (\u0437\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a + \u043e\u043f\u0438\u0441\u0430\u043d\u0438\u0435): \u043f\u043e\u043b\u044f \u0438\u0433\u0440\u044b, \u0442\u043e\u043b\u044c\u043a\u043e \u0432\u0438\u0434 */\nbody #app .window .window-list__item {\n  border: 0;\n  background: transparent;\n  color: #fff;\n  transition: none;\n}\n\nbody #app .window .window-list__item.selected {\n  background: #81181c;\n  border: 0;\n  color: #fff;\n}\n\nbody #app .window .window-list__item--title,\nbody #app .window .window-list__item.selected p {\n  font-size: 1.667vh;\n  font-weight: 700;\n  color: #fff !important;\n}\n\nbody #app .window .window-list__item--text,\nbody #app .window .window-list__item.selected .window-list__item--text {\n  font-size: 1.481vh;\n  font-weight: 700;\n  color: #a9c4e4;\n}\n\n/* ----- \u041f\u043e\u043b\u043e\u0441\u0430 \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438 \u0441\u043f\u0438\u0441\u043a\u0430 ----- */\n/* \u0414\u043e\u0440\u043e\u0436\u043a\u0430 \u0438\u0433\u0440\u044b (\u0430\u0431\u0441\u043e\u043b\u044e\u0442\u043d\u0430\u044f, \u0443 \u043f\u0440\u0430\u0432\u043e\u0433\u043e \u043a\u0440\u0430\u044f \u043a\u043e\u043d\u0442\u0435\u0439\u043d\u0435\u0440\u0430) \u2014 \u043c\u0435\u0436\u0434\u0443 \u043a\u0440\u0443\u0433\u043b\u044b\u043c\u0438 \u0441\u0442\u0440\u0435\u043b\u043a\u0430\u043c\u0438 \u043a\u043e\u043b\u043e\u043d\u043a\u0438 \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0438:\n   \u043e\u0442 1.6vh \u0441\u0432\u0435\u0440\u0445\u0443 \u0434\u043e 1.6vh \u043d\u0430\u0434 \u043d\u0438\u0437\u043e\u043c \u0440\u0430\u043c\u043a\u0438 (SAMP_LIST.arrowZone; \u043d\u0438\u0437 \u0440\u0430\u043c\u043a\u0438 \u2014 \u043d\u0430 1.6vh \u0432\u044b\u0448\u0435 \u043d\u0438\u0437\u0430 \u043a\u043e\u043d\u0442\u0435\u0439\u043d\u0435\u0440\u0430).\n   \u0412\u0438\u0434\u043d\u0430 \u0432\u0441\u0435\u0433\u0434\u0430, \u043a\u0430\u043a \u0432 SA-MP. \u0421\u043c\u0435\u0449\u0435\u043d\u0438\u044f \u2014 \u043e\u0442 \u043a\u043e\u043d\u0442\u0435\u0439\u043d\u0435\u0440\u0430, \u043e\u043d \u0436\u0435 \u043f\u0440\u044f\u043c\u043e\u0439 \u0440\u043e\u0434\u0438\u0442\u0435\u043b\u044c \u0434\u043e\u0440\u043e\u0436\u043a\u0438 */\nbody #app .window[data-samp=\"list\"] .scrollable-container__rail_y,\nbody #app .window[data-samp=\"tablist\"] .scrollable-container__rail_y {\n  opacity: 1 !important;\n  top: 1.6vh !important;\n  bottom: 3.2vh !important;\n  right: 0.27vh;\n  width: 1.05vh;\n  border-radius: 0;\n  transition: none;\n}\n\nbody #app .window[data-samp=\"list\"] .scrollable-container__rail_y::before,\nbody #app .window[data-samp=\"tablist\"] .scrollable-container__rail_y::before,\nbody #app .window[data-samp=\"list\"] .scrollable-container__rail_y::after,\nbody #app .window[data-samp=\"tablist\"] .scrollable-container__rail_y::after {\n  content: \"\";\n  position: absolute;\n  left: -0.175vh;\n  width: 1.4vh;\n  height: 1.4vh;\n  background-size: 1.4vh 1.4vh;\n  background-repeat: no-repeat;\n}\n\nbody #app .window[data-samp=\"list\"] .scrollable-container__rail_y::before,\nbody #app .window[data-samp=\"tablist\"] .scrollable-container__rail_y::before {\n  top: -1.5vh;\n  background-image: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMyIgaGVpZ2h0PSIxMyIgdmlld0JveD0iMCAwIDEzIDEzIj48Y2lyY2xlIGN4PSI2LjUiIGN5PSI2LjUiIHI9IjUuNyIgZmlsbD0iIzAwMCIgc3Ryb2tlPSIjQzlDQkNDIiBzdHJva2Utd2lkdGg9IjEuMyIvPjxwb2x5Z29uIHBvaW50cz0iNi41LDMuNiA5LjQsOC4yIDMuNiw4LjIiIGZpbGw9IiNFNEU0RTQiLz48L3N2Zz4=\");\n}\n\nbody #app .window[data-samp=\"list\"] .scrollable-container__rail_y::after,\nbody #app .window[data-samp=\"tablist\"] .scrollable-container__rail_y::after {\n  bottom: -1.5vh;\n  background-image: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMyIgaGVpZ2h0PSIxMyIgdmlld0JveD0iMCAwIDEzIDEzIj48Y2lyY2xlIGN4PSI2LjUiIGN5PSI2LjUiIHI9IjUuNyIgZmlsbD0iIzAwMCIgc3Ryb2tlPSIjQzlDQkNDIiBzdHJva2Utd2lkdGg9IjEuMyIvPjxwb2x5Z29uIHBvaW50cz0iNi41LDkuNCA5LjQsNC44IDMuNiw0LjgiIGZpbGw9IiNFNEU0RTQiLz48L3N2Zz4=\");\n}\n\nbody #app .window .scrollable-container__rail-background,\nbody #app .window .scrollable-container-thumb-shadow,\nbody #app .window .scrollable-container-thumb-decoration {\n  display: none;\n}\n\n/* \u041f\u0440\u043e\u043a\u0440\u0443\u0447\u0438\u0432\u0430\u0442\u044c \u043d\u0435\u0447\u0435\u0433\u043e (\u0438\u0433\u0440\u0430 \u0441\u0442\u0430\u0432\u0438\u0442 \u0434\u043e\u0440\u043e\u0436\u043a\u0435 rail_hidden) \u2014 \u0441\u0442\u0440\u0435\u043b\u043a\u0438 \u043e\u0441\u0442\u0430\u044e\u0442\u0441\u044f, \u043f\u043e\u043b\u0437\u0443\u043d\u043a\u0430 \u043d\u0435\u0442 */\nbody #app .window .scrollable-container__rail_hidden .scrollable-container-thumb {\n  display: none;\n}\n\nbody #app .window .scrollable-container-thumb {\n  left: 0;\n  width: 100%;\n  border: 0.093vh solid #c5c5c4;\n  border-radius: 0.324vh;\n  background: #000;\n  box-shadow: inset 0 0 0 0.093vh #575857;\n}\n\n/* ----- \u041f\u043e\u043b\u0435 \u0432\u0432\u043e\u0434\u0430 ----- */\n/* \u0412\u044b\u0441\u043e\u0442\u0443, \u043e\u0442\u0441\u0442\u0443\u043f\u044b \u0438 \u0448\u0440\u0438\u0444\u0442 \u043f\u043e\u043b\u044f \u043e\u0441\u0442\u0430\u0432\u043b\u044f\u0435\u043c \u0438\u0433\u0440\u043e\u0432\u044b\u043c\u0438: \u0432 cohtml \u0442\u0435\u043a\u0441\u0442 input \u0441\u0442\u043e\u0438\u0442 \u0443 \u0432\u0435\u0440\u0445\u0430 \u0441\u0432\u043e\u0435\u0439 \u0441\u0442\u0440\u043e\u043a\u0438, \u0438 \u0438\u0433\u0440\u0430\n   \u0432\u044b\u0441\u0442\u0430\u0432\u043b\u044f\u0435\u0442 \u0435\u0433\u043e \u0441\u0432\u043e\u0438\u043c\u0438 \u043e\u0442\u0441\u0442\u0443\u043f\u0430\u043c\u0438 \u043f\u043e\u0434 Open Sans. \u041c\u0435\u043d\u044f\u0435\u043c \u0442\u043e\u043b\u044c\u043a\u043e \u0432\u0438\u0434: \u0447\u0451\u0440\u043d\u043e\u0435 \u043f\u043e\u043b\u0435 \u0432 \u0441\u0432\u0435\u0442\u043b\u043e\u0439 \u0440\u0430\u043c\u043a\u0435 */\nbody #app .window .window-input {\n  margin: 0.6vh 0 0;\n  padding: 0;\n  border: none !important;\n}\n\nbody #app .window .input-field,\nbody #app .window .input-field.hoverable:hover,\nbody #app .window .input-field.focused,\nbody #app .window .input-field.hoverable:hover.focused {\n  background: #000 !important;\n  border: none !important;\n  border-radius: 0.648vh;\n  box-shadow: inset 0 0 0 0.185vh #c5c5c4;\n}\n\nbody #app .window .input-field input {\n  font-weight: 700;\n  color: #fff;\n}\n\nbody #app .window .input-field__placeholder {\n  font-weight: 700;\n  color: rgba(255, 255, 255, 0.3);\n}\n\n/* ----- \u041e\u043a\u043d\u043e \u0441 \u043a\u0430\u0440\u0442\u0438\u043d\u043a\u043e\u0439 ----- */\nbody #app .window .window__image {\n  border: 0.093vh solid #c5c5c4;\n  border-radius: 0.185vh;\n  background: #000;\n  box-shadow: inset 0 0 0 0.093vh #575857;\n}\n\nbody #app .window .window__description {\n  margin-top: 0.6vh;\n  padding: 0 0.7vh;\n}\n\n/* ----- \u041a\u043d\u043e\u043f\u043a\u0438 ----- */\n/* \u0412\u0438\u0434\u0438\u043c\u0430\u044f \u043a\u043d\u043e\u043f\u043a\u0430 \u2014 \u043d\u0430\u0434\u043f\u0438\u0441\u044c-\u00ab\u0442\u0430\u0431\u043b\u0435\u0442\u043a\u0430\u00bb, \u0441\u0430\u043c\u0430 \u043a\u043b\u0430\u0432\u0438\u0448\u0430 \u0438\u0433\u0440\u044b (\u043f\u043e \u043d\u0435\u0439 \u0438\u0434\u0451\u0442 \u043d\u0430\u0436\u0430\u0442\u0438\u0435) \u2014 \u043f\u0440\u043e\u0437\u0440\u0430\u0447\u043d\u044b\u0439 \u0441\u043b\u043e\u0439 \u043f\u043e\u0432\u0435\u0440\u0445 \u043d\u0435\u0451.\n   \u0420\u044f\u0434 \u043f\u043e \u0448\u0438\u0440\u0438\u043d\u0435 \u043a\u043d\u043e\u043f\u043e\u043a \u0438 \u043f\u043e \u0446\u0435\u043d\u0442\u0440\u0443. \u041f\u043e\u0434 \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0435\u043c \u0438 \u043f\u043e\u043b\u0435\u043c \u0432\u0432\u043e\u0434\u0430 \u043e\u0442\u0441\u0442\u0443\u043f \u0431\u043e\u043b\u044c\u0448\u0435, \u0447\u0435\u043c \u043f\u043e\u0434 \u0440\u0430\u043c\u043a\u043e\u0439 \u0441\u043f\u0438\u0441\u043a\u0430:\n   \u0442\u0435\u043a\u0441\u0442 \u0431\u0435\u0437 \u0440\u0430\u043c\u043a\u0438 \u0438\u043d\u0430\u0447\u0435 \u00ab\u043f\u0440\u0438\u043b\u0438\u043f\u0430\u0435\u0442\u00bb \u043a \u043a\u043d\u043e\u043f\u043a\u0430\u043c */\nbody #app .window .window__buttons {\n  display: flex;\n  flex-direction: row;\n  justify-content: center;\n  align-self: center;\n  height: 3vh;\n  margin: 1vh 0 0;\n  padding: 0;\n  transform: none;\n}\n\nbody #app .window[data-samp=\"msgbox\"] .window__buttons,\nbody #app .window[data-samp=\"input\"] .window__buttons,\nbody #app .window[data-samp=\"image\"] .window__buttons {\n  margin-top: 1.6vh;\n}\n\nbody #app .window .window__paginate {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;\n  height: 2.6vh;\n  margin: 0.6vh 0 0;\n  padding: 0;\n}\n\nbody #app .window .window__buttons .controls-button__container,\nbody #app .window .window__paginate .controls-button__container {\n  position: relative;\n  display: flex;\n  flex-direction: row;\n  height: 3vh;\n  margin: 0 1.7vh;\n}\n\nbody #app .window .window__paginate .controls-button__container {\n  height: 2.6vh;\n  margin: 0;\n}\n\nbody #app .window .window__buttons .controls-button,\nbody #app .window .window__paginate .controls-button {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 100%;\n  height: 100%;\n  z-index: 1;\n  background: none !important;\n}\n\nbody #app .window .window__buttons .widget-wrapper__borders,\nbody #app .window .window__buttons .widget-wrapper__light,\nbody #app .window .window__buttons .hover-wrapper__lignt-container,\nbody #app .window .window__buttons .controls-button-shadow,\nbody #app .window .window__buttons .controls-button__container-extra-text,\nbody #app .window .window__paginate .widget-wrapper__borders,\nbody #app .window .window__paginate .widget-wrapper__light,\nbody #app .window .window__paginate .hover-wrapper__lignt-container,\nbody #app .window .window__paginate .controls-button-shadow,\nbody #app .window .window__paginate .controls-button__container-extra-text {\n  display: none;\n}\n\nbody #app .window .window__buttons .controls-button-content,\nbody #app .window .window__paginate .controls-button-content {\n  border: none !important;\n  background: none !important;\n  box-shadow: none !important;\n}\n\nbody #app .window .window__buttons .controls-button--text,\nbody #app .window .window__buttons .controls-button-background,\nbody #app .window .window__buttons .controls-button-icon,\nbody #app .window .window__paginate .controls-button--text,\nbody #app .window .window__paginate .controls-button-background,\nbody #app .window .window__paginate .controls-button-icon {\n  opacity: 0 !important;\n}\n\nbody #app .window .window__buttons .controls-button__container-text,\nbody #app .window .window__paginate .controls-button__container-text,\nbody #app .window .dialog-actions__button .main-button__component,\nbody #app .window .pagination__button-text {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 3vh;\n  min-width: 11vh;\n  margin: 0;\n  padding: 0 1.6vh;\n  border: 0.185vh solid #b9bcbd;\n  border-radius: 1.5vh;\n  background: #000 !important;\n  box-shadow: inset 0 0 0 0.093vh #4a4d4e;\n  font-family: \"SAMP Arimo\", \"Open Sans\" !important;\n  font-size: 1.667vh;\n  font-weight: 700;\n  font-style: normal;\n  line-height: 1;\n  letter-spacing: 0;\n  white-space: nowrap;\n  text-transform: none;\n  text-shadow: 0.093vh 0.093vh 0 #000;\n  color: #c8c8c8;\n}\n\nbody #app .window .window__paginate .controls-button__container-text,\nbody #app .window .pagination__button-text {\n  height: 2.6vh;\n  min-width: 9vh;\n  border-radius: 1.3vh;\n  font-size: 1.481vh;\n}\n\nbody #app .window .window__buttons .controls-button__container:hover .controls-button__container-text,\nbody #app .window .window__paginate .controls-button__container:hover .controls-button__container-text,\nbody #app .window .dialog-actions__button:hover .main-button__component {\n  border-color: #e6e8e9;\n  color: #fff;\n}\n\nbody #app .window .window__buttons .controls-button__container:active .controls-button__container-text,\nbody #app .window .window__paginate .controls-button__container:active .controls-button__container-text,\nbody #app .window .dialog-actions__button:active .main-button__component {\n  background: #1c1c1c !important;\n}\n\nbody #app .window .controls-button__container_disabled {\n  pointer-events: none;\n}\n\nbody #app .window .controls-button__container_disabled .controls-button__container-text {\n  opacity: 0.35;\n}\n\n/* \u043a\u0430\u043f\u0442 \u0442\u0430\u0431\u043b\u043e */\n/* Capture */\nbody #app .capture-scoreboard {\n  background: #000000cc;\n  border-radius: .5vh;\n  bottom: 28vh;\n  display: block !important;\n  flex-direction: column;\n  align-items: flex-start !important;\n  justify-content: flex-start !important;\n  left: 2.5vh;\n  transform: none;\n  padding: 3vh 2vh 1vh;\n}\n\nbody #app .capture-scoreboard__left-side,\nbody #app .capture-scoreboard__right-side {\n  flex-direction: row-reverse;\n  justify-content: space-between;\n  height: 2.5vh;\n  width: 30vh;\n  margin: 0;\n}\n\nbody #app .capture-scoreboard__right-side_name,\nbody #app .capture-scoreboard__right-side_score,\nbody #app .capture-scoreboard__left-side_name,\nbody #app .capture-scoreboard__left-side_score {\n  position: static !important;\n  right: 0;\n  left: 0;\n}\n\nbody #app .capture-scoreboard__left-side_bg,\nbody #app .capture-scoreboard__left-side-gang-image,\nbody #app .capture-scoreboard__right-side_bg,\nbody #app .capture-scoreboard__right-side-gang-image,\nbody #app .capture-scoreboard__timer-bg,\nbody #app .capture-scoreboard__timer-bg-wrapper,\nbody #app .capture-scoreboard__timer-icon {\n  display: none;\n}\n\nbody #app .capture-scoreboard__left-side_name,\nbody #app .capture-scoreboard__right-side_name {\n  color: #fff;\n  font-weight: 700;\n  font-size: 1.8vh;\n}\n\nbody #app .capture-scoreboard__timer {\n  height: auto;\n  position: absolute;\n  top: 0;\n  left: 2vh;\n}\n\nbody #app .capture-scoreboard__timer-time {\n  color: #26a62b !important;\n  font-style: normal;\n  font-size: 2.5vh !important;\n  text-shadow: none;\n  margin: 0 !important;\n  background: none !important;\n  border-radius: 0 !important;\n  display: block !important;\n  font-family: Open Sans !important;\n  font-weight: 700;\n}\n\nbody #app .capture-scoreboard__left-side_score,\nbody #app .capture-scoreboard__right-side_score {\n  color: #b8303a !important;\n  font-size: 2.5vh !important;\n  margin: 0 !important;\n  background: none !important;\n  border-radius: 0 !important;\n  display: block !important;\n  font-family: Open Sans !important;\n  font-weight: 700;\n  font-style: normal\n}\n\n/* \u0442\u0435\u043a\u0441\u0442 \u0432 \u0438\u0433\u0440\u0435 */\n#app .game-text--content.right {\n  right: 4.52vh;\n}\n\n#app .game-text--data .title,\n#app .connect__content {\n  font-family: \"BankGothic\";\n  font-weight: 500;\n  text-shadow: 0 -0.37vh 0 #00000080, 0 -0.37vh 0 #00000080,\n    0 0.37vh 0 #00000080, 0 0.37vh 0 #00000080,\n    -0.37vh 0 0 #00000080, 0.37vh 0 0 #00000080,\n    -0.37vh 0 0 #00000080, 0.37vh 0 0 #00000080,\n    -0.09vh -0.37vh 0 #00000080, 0.09vh -0.37vh 0 #00000080,\n    -0.09vh 0.37vh 0 #00000080, 0.09vh 0.37vh 0 #00000080,\n    -0.37vh -0.09vh 0 #00000080, 0.37vh -0.09vh 0 #00000080,\n    -0.37vh 0.09vh 0 #00000080, 0.37vh 0.09vh 0 #00000080,\n    -0.18vh -0.37vh 0 #00000080, 0.18vh -0.37vh 0 #00000080,\n    -0.18vh 0.37vh 0 #00000080, 0.18vh 0.37vh 0 #00000080,\n    -0.37vh -0.18vh 0 #00000080, 0.37vh -0.18vh 0 #00000080,\n    -0.37vh 0.18vh 0 #00000080, 0.37vh 0.18vh 0 #00000080,\n    -0.28vh -0.37vh 0 #00000080, 0.28vh -0.37vh 0 #00000080,\n    -0.28vh 0.37vh 0 #00000080, 0.28vh 0.37vh 0 #00000080,\n    -0.37vh -0.28vh 0 #00000080, 0.37vh -0.28vh 0 #00000080,\n    -0.37vh 0.28vh 0 #00000080, 0.37vh 0.28vh 0 #00000080,\n    -0.37vh -0.37vh 0 #00000080, 0.37vh -0.37vh 0 #00000080,\n    -0.37vh 0.37vh 0 #00000080, 0.37vh 0.37vh 0 #00000080,\n    -0.37vh -0.37vh 0 #00000080, 0.37vh -0.37vh 0 #00000080,\n    -0.37vh 0.37vh 0 #00000080, 0.37vh 0.37vh 0 #00000080;\n}\n\n#app .game-text--background,\n#app .connect__background {\n  display: none;\n}\n\n#app .game-text--content.bottom {\n  bottom: 6.15vh;\n}\n\n#app .game-text--data .title>div {\n  font-size: 3vh !important;\n}\n\n#app .right .game-text--data .title>div {\n  font-size: 10vh !important;\n}\n\n#app .right .game-text--data .title {\n  font-family: \"PricedownRus\" !important;\n  text-transform: lowercase;\n  text-align: right;\n  letter-spacing: 0.03em;\n  transform: scale(1, 0.65);\n  text-shadow: -0 -0.56vh 0 #0000004d, 0 -0.56vh 0 #0000004d,\n    -0 0.56vh 0 #0000004d, 0 0.56vh 0 #0000004d,\n    -0.56vh -0 0 #0000004d, 0.56vh -0 0 #0000004d,\n    -0.56vh 0 0 #0000004d, 0.56vh 0 0 #0000004d,\n    -0.09vh -0.56vh 0 #0000004d, 0.09vh -0.56vh 0 #0000004d,\n    -0.09vh 0.56vh 0 #0000004d, 0.09vh 0.56vh 0 #0000004d,\n    -0.56vh -0.09vh 0 #0000004d, 0.56vh -0.09vh 0 #0000004d,\n    -0.56vh 0.09vh 0 #0000004d, 0.56vh 0.09vh 0 #0000004d,\n    -0.18vh -0.56vh 0 #0000004d, 0.18vh -0.56vh 0 #0000004d,\n    -0.18vh 0.56vh 0 #0000004d, 0.18vh 0.56vh 0 #0000004d,\n    -0.56vh -0.18vh 0 #0000004d, 0.56vh -0.18vh 0 #0000004d,\n    -0.56vh 0.18vh 0 #0000004d, 0.56vh 0.18vh 0 #0000004d,\n    -0.28vh -0.56vh 0 #0000004d, 0.28vh -0.56vh 0 #0000004d,\n    -0.28vh 0.56vh 0 #0000004d, 0.28vh 0.56vh 0 #0000004d,\n    -0.56vh -0.28vh 0 #0000004d, 0.56vh -0.28vh 0 #0000004d,\n    -0.56vh 0.28vh 0 #0000004d, 0.56vh 0.28vh 0 #0000004d,\n    -0.37vh -0.56vh 0 #0000004d, 0.37vh -0.56vh 0 #0000004d,\n    -0.37vh 0.56vh 0 #0000004d, 0.37vh 0.56vh 0 #0000004d,\n    -0.56vh -0.37vh 0 #0000004d, 0.56vh -0.37vh 0 #0000004d,\n    -0.56vh 0.37vh 0 #0000004d, 0.56vh 0.37vh 0 #0000004d,\n    -0.46vh -0.56vh 0 #0000004d, 0.46vh -0.56vh 0 #0000004d,\n    -0.46vh 0.56vh 0 #0000004d, 0.46vh 0.56vh 0 #0000004d,\n    -0.56vh -0.46vh 0 #0000004d, 0.56vh -0.46vh 0 #0000004d,\n    -0.56vh 0.46vh 0 #0000004d, 0.56vh 0.46vh 0 #0000004d,\n    -0.56vh -0.56vh 0 #0000004d, 0.56vh -0.56vh 0 #0000004d,\n    -0.56vh 0.56vh 0 #0000004d, 0.56vh 0.56vh 0 #0000004d,\n    -0.56vh -0.56vh 0 #0000004d, 0.56vh -0.56vh 0 #0000004d,\n    -0.56vh 0.56vh 0 #0000004d, 0.56vh 0.56vh 0 #0000004d !important;\n}\n\n#app .game-text--data .r {\n  color: #b4191d;\n}\n\n#app .game-text--data .y {\n  color: #e2bd63;\n}\n\n#app .game-text--data .w {\n  color: #e8e6fa;\n}\n\n#app .game-text--content.right .game-text--data .title .w,\n#app .game-text--data .b {\n  color: #4b59be;\n}\n\n#app .game-text--data .g {\n  color: #36662c;\n}\n\n/* \u041d\u043e\u0442\u0430\u0440\u0438\u0443\u0441 */\n#app .trade {\n  width: 110.27vh;\n  background: none;\n  border-radius: 0;\n}\n\n#app .trade__card-text,\n#app .trade__card-name,\n#app .trade__card-value {\n  font-family: 'BankGothic';\n  font-weight: 400 !important;\n  text-transform: lowercase;\n  transform: scale(1, 1.5);\n  text-shadow: .09vh .19vh 0 rgb(0 0 0 / 25%);\n}\n\n#app .trade__close {\n  right: 39vh;\n  top: 6.5vh;\n  z-index: 1;\n}\n\n#app .trade__card {\n  width: 33.5vh;\n  height: 50vh;\n  background: #323232;\n  border-radius: 0;\n  padding: 0;\n}\n\n#app .trade__card.you::before {\n  content: \"\u0412\u0430\u0448\u0430 \u0441\u0442\u043e\u0440\u043e\u043d\u0430\";\n  padding: .5vh 6.9vh;\n}\n\n#app .trade__card::before {\n  content: \"\u0414\u0440\u0443\u0433\u0430\u044f \u0441\u0442\u043e\u0440\u043e\u043d\u0430\";\n  padding: .5vh 5.4vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  background: #0D99CC;\n  font-family: \"BankGothic\";\n  color: #fff;\n  font-size: 2.2vh;\n}\n\n#app .trade__card.you .trade__card-button {\n  width: 100%;\n  padding: 0;\n  font-family: \"BankGothic\";\n  background: #0D99CC;\n  border-radius: 0;\n}\n\n#app .trade__card.you .trade__card-button::after {\n  display: none;\n}\n\n#app .trade__card.you .trade__card-button .text,\n#app .trade__card_player .trade__card-button {\n  font-size: 1.9vh;\n  text-shadow: .09vh .19vh 0 rgb(0 0 0 / 25%);\n}\n\n#app .trade__card-value {\n  margin-bottom: 2vh;\n}\n\n#app .trade__card-image img {\n  width: 17vh;\n  height: 12.5vh;\n}\n\n#app .trade__card-image {\n  background: none;\n  width: auto !important;\n  border: .28vh solid #0D99CC;\n  height: auto;\n}\n\n#app .trade__card-image.player1:hover {\n  background: #0D99CC;\n}\n\n#app .trade__card-values {\n  width: 85%;\n  margin-left: .6vh;\n}\n\n#app .trade__card-value.redo img {\n  transform: scale(1, .7) !important;\n}\n\n#app .trade__card-button .text {\n  font-size: 1.8vh;\n}\n\n#app .trade__card-text,\n#app .trade__card-name {\n  color: #fff;\n  font-family: \"BankGothic\";\n  font-size: 1.7vh;\n  font-weight: 400;\n}\n\n#app .trade__attention {\n  width: 33.6vh;\n  height: 43vh;\n  background: #323232;\n  border-radius: 0;\n  position: absolute;\n  top: 8.7vh !important;\n  left: 52.9% !important;\n  transform: translateX(-50%);\n  margin-top: 0;\n  justify-content: center;\n\n  font-family: \"BankGothic\";\n  color: #fff;\n  font-size: 1.8vh;\n}\n\n#app .trade__title {\n  width: 33.6vh;\n  padding: .5vh 0;\n  text-align: center;\n  background: #0D99CC;\n  font-family: \"BankGothic\";\n  color: #fff;\n  font-size: 2.2vh;\n  position: absolute;\n  top: 5.2vh;\n  left: 52.9%;\n  transform: translateX(-50%);\n}\n\n#app .trade__button-container {\n  width: 100%;\n  margin: -3.7vh auto 0;\n}\n\n#app .trade__button {\n  width: 33.6vh;\n  height: 3.7vh;\n  padding: 0;\n  background: #0D99CC;\n  border-radius: 0;\n  font-family: \"BankGothic\";\n  color: #fff;\n  box-shadow: none;\n}\n\n#app .trade__button .text {\n  font-size: 1.8vh;\n}\n\n#app .trade__button img {\n  display: none;\n}\n\n#app .trade__card-button.wait,\n#app .trade__card_player .trade__card-button {\n  width: 33.5vh;\n  background: #0D99CC !important;\n  border-radius: 0;\n  padding: 0;\n  text-align: center;\n  font-family: \"BankGothic\";\n  font-size: 1.8vh;\n}\n\n#app .trade__card_player .trade__card-button {\n  font-size: 1.6vh;\n  color: #fff;\n}\n\n#app .trade__card_player .trade__card-image {\n  margin-top: 5vh;\n}\n\n#app .trade__card-value .value,\n#app .trade__card-value .text,\n#app .trade__card-value .title {\n  font-family: \"BankGothic\";\n}\n\nbody #app .trade__card-button.no-ready {\n  background: #32C131 !important;\n}\n\n#app .modal[data-v-85eb9678] {\n  background: #000000cc;\n  border-radius: 0;\n  padding: 0;\n}\n\n#app .modal[data-v-85eb9678] .modal__title {\n  background: #000;\n  padding: .5vh .7vh;\n}\n\n#app .modal__cards-container:before {\n  display: none;\n}\n\n#app .modal__cards-container {\n  padding: 1.85vh;\n}\n\n#app .modal__card {\n  background: #000;\n  border-radius: 0;\n}\n\n/*-------------------------------------------*/\n/*--------------\u043f\u043e\u043a\u0443\u043f\u043a\u0430 \u043d\u043e\u043c\u0435\u0440\u043e\u0432-----------------*/\n#app .buy-car-number {\n  background: #000000cc;\n  border-radius: 0;\n  padding: 0;\n}\n\n#app .buy-car-number .title {\n  text-align: left;\n  font-size: 2.2vh;\n  background: #000;\n  padding: .8vh 1.2vh;\n}\n\n#app .buy-car-number .column-title {\n  margin-bottom: 2.5vh;\n}\n\n#app .buy-car-number .columns {\n  margin-top: 0;\n  padding: 3vh;\n}\n\n#app .buy-car-number .number-types button {\n  height: 4.8vh;\n  margin-right: 2.59vh;\n  border-radius: 1.5vh;\n  border: .3vh solid #cdcdcd;\n  color: #fff;\n  background: #000;\n}\n\n#app .buy-car-number .number-types button.active {\n  border-color: #85171a;\n}\n\n#app .buy-car-number .go-to-pay {\n  border: .2vh solid #fff;\n  color: #fff;\n  background: #000;\n  border-radius: 1vh;\n  line-height: 5vh;\n}\n\n#app .buy-car-number .go-to-pay:hover {\n  background: #fff;\n  color: #000;\n  box-shadow: none;\n  transition: all .3s ease;\n}\n\n#app .buy-car-number .close-button {\n  top: 1vh;\n  right: 1vh;\n}\n\n#app .buy-car-number .close-button-icon {\n  width: 2.5vh;\n  height: 2.5vh;\n  fill: #fff;\n}\n\n#app .buy-car-number .reload-number-button {\n  background: #fff;\n}\n\n#app .buy-car-number .available-symbols,\n#app .buy-car-number .number-format {\n  color: #fff;\n  animation: blink1 .3s infinite;\n  animation-play-state: paused\n}\n\n@keyframes blink1 {\n  0% {\n    color: #fff\n  }\n\n  50% {\n    color: #fff\n  }\n\n  to {\n    color: #4e4e4e\n  }\n}\n\n\n\n/*-------------------------------------------*/\n/*--------------\u0442\u0430\u0431\u043b\u043e \u0434\u043e\u043c/\u0431\u0438\u0437-----------------*/\n#app .info-card {\n  width: 41.48vh;\n  height: 22.22vh;\n  background: #00000099;\n  border-radius: 0;\n}\n\n#app .info-card__data {\n  top: 1vh;\n  left: 0;\n  padding: 0;\n}\n\n#app .info-card__data,\n#app .info-card__head {\n  background: none;\n}\n\n#app .info-card__head img.icon {\n  display: none;\n}\n\n\n#app .info-card__data .params .info-card__data-row {\n  display: flex;\n  align-items: center;\n  flex-direction: row-reverse;\n  justify-content: flex-end;\n}\n\n#app .info-card__data .info-card__data-row .text {\n  margin-top: 0;\n  display: flex;\n  align-items: center;\n}\n\n#app .info-card__data-row .title {\n  color: #E2BD63;\n  font-size: 2.31vh;\n}\n\n#app .info-card__data .info-card__data-row .text::after {\n  content: \":\";\n}\n\nbody #app .info-card__data .info-card__data-row {\n  display: flex;\n  flex-direction: column-reverse;\n  justify-content: center;\n  align-items: center;\n}\n\nbody #app .info-card__data .info-card__data-row .text::after {\n  margin-right: 0;\n}\n\n#app .info-card__data .params {\n  margin-top: 2vh;\n  padding: 0 1.5vh;\n}\n\n#app .info-card__data .params .info-card__data-row:first-child {\n  margin-bottom: 5vh;\n}\n\n#app .info-card__data .params .info-card__data-row:last-child {\n  flex-wrap: wrap;\n}\n\n#app .info-card__data .params .info-card__data-row:last-child .title {\n  color: #529541;\n}\n\n#app .info-card__data .params .info-card__data-row .text::after {\n  margin-right: 1vh;\n}\n\n#app .info-card__head-data .status,\n#app .info-card__data-row>div,\n#app .info-card .house .text,\n#app .info-card .biz .text {\n  background: none;\n  font-family: 'BankGothic';\n  font-style: normal;\n  font-size: 2.04vh;\n  line-height: 1.39vh;\n  text-transform: lowercase;\n  font-weight: 400;\n  text-align: left;\n  color: #ebebeb;\n  text-shadow: .09vh .19vh 0 #00000040;\n  border-radius: 0;\n  box-shadow: none;\n}\n\n#app .info-card__head-data .text, #app .info-card .biz .text {\n  margin-top: 1.2vh;\n  margin-left: 1.2vh;\n}\n\n#app .info-card__head-data {\n  width: 100%;\n  position: absolute;\n  top: 0;\n  left: 0;\n  margin: 0;\n}\n\n#app .info-card__head-data .title {\n  background: #0d99cce6;\n  padding: .5vh .5vh 0;\n\n  font-family: 'BankGothic', Open Sans;\n  font-size: 1.8vh;\n  font-weight: 400;\n  line-height: 1;\n  text-transform: lowercase;\n  transform: scale(1, 1.2);\n}\n\n#app .info-card__head-data .title .span {\n  font-family: 'BankGothic', Open Sans;\n  transform: scale(1, .8);\n  font-size: 1.8vh;\n}\n\n#app .info-card__head-data .biz {\n  margin: 0;\n}\n\n#app .info-card__head-data .status {\n  width: min-content;\n  height: min-content;\n  display: flex;\n  align-items: center;\n  background: none;\n  border-radius: 0;\n  box-shadow: none;\n  margin-top: 0;\n\n  position: absolute;\n  left: 1.5vh;\n  top: 11.8vh;\n  color: #529541;\n}\n\n#app .info-card__head-data .status::before {\n  content: \"\u0441\u0442\u0430\u0442\u0443\u0441: \";\n  color: #ebebeb;\n  margin-right: 1vh;\n}\n\n#app .info-card__head-data .house .text {\n  position: absolute;\n  left: 1.5vh;\n  top: 11.8vh;\n}\n\n/*-------------------------------------------*/\n/*--------------\u0430\u0432\u0442\u043e\u0441\u0430\u043b\u043e\u043d-----------------*/\n#app .cars-shop__info {\n  background: #00000080;\n  border-radius: 0;\n  top: 27vh;\n  left: auto;\n  right: 4vh;\n}\n\n#app .cars-shop {\n  font-family: \"BankGothic\";\n  font-style: normal;\n  text-transform: lowercase;\n  text-shadow: 0.46vh 0.46vh 0 rgb(0 0 0 / 25%);\n}\n\n#app .cars-shop__info-model .logo,\n#app .cars-shop__info-model .data-meta {\n  display: none;\n}\n\n#app .cars-shop__info-model .data-name:before {\n  content: \"\u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435:\";\n}\n\n#app .cars-shop__info-model .data-name {\n  font-weight: 400;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n\n#app .cars-shop__info:before {\n  content: \"vehicle\";\n  font-size: 2.6vh;\n  line-height: 2.3vh;\n  font-weight: 500;\n  width: 41.6vh;\n  background: #0d99cce6;\n  padding: 0 1vh .2vh;\n  color: #ebebeb;\n  position: absolute;\n  left: 0;\n  top: 0;\n  text-shadow: none;\n}\n\n#app .cars-shop__info-model {\n  justify-content: center;\n}\n\n#app .cars-shop__info-model .data {\n  margin-left: 0;\n}\n\n#app .cars-shop__info--text {\n  font-size: 2.96vh;\n  line-height: 2.87vh;\n  width: 96%;\n  text-align: center;\n  margin-left: 0.08vh;\n}\n\n#app .cars-shop__info-colors {\n  justify-content: center;\n  margin-top: 2.3vh;\n}\n\n#app .cars-shop__info-colors .color,\n#app .cars-shop__info-colors .color-bl {\n  border-radius: 0;\n}\n\n#app .cars-shop__info-buttons .button {\n  border-radius: 0;\n  font-size: 2.6vh;\n  line-height: 2.3vh;\n  font-weight: 500;\n  width: 100%;\n  background: #00000080 !important;\n  padding: 0 0 0.02vh;\n  color: #ebebeb;\n  text-shadow: none;\n  height: 3.5vh;\n}\n\n#app .cars-shop__info-buttons .button:last-child:before {\n  content: \"\u0422\u0435\u0441\u0442-\u0414\u0440\u0430\u0439\u0432\";\n}\n\n#app .cars-shop__info-buttons .button img {\n  display: none;\n}\n\n#app .cars-shop__info-buttons {\n  position: absolute;\n  width: 20.3vh;\n  left: 0;\n  bottom: -4.42vh;\n}\n\n#app .cars-shop__cars {\n  background: none;\n  transform: rotate(-90deg);\n  margin: 0;\n  width: 54vh;\n  bottom: -10.02vh;\n  margin-left: 1.02vh;\n}\n\n#app .cars-shop__cars-list .item .item-logo img {\n  display: none;\n}\n\n#app .cars-shop__cars-list {\n  margin-top: 0;\n  margin-right: 0;\n  height: 36vh;\n  width: 5vh;\n}\n\n#app .cars-shop__cars-list .item.type-2 {\n  margin-top: 0 !important;\n  padding-top: 0.21vh;\n  pointer-events: auto;\n}\n\n#app .cars-shop__cars-list .item .text {\n  color: transparent;\n  text-shadow: none;\n}\n\n#app .cars-shop__cars-list .item.type-1,\n#app .cars-shop__cars-list .item.type-2 {\n  filter: none;\n  font-size: 2.96vh;\n  color: #fff;\n}\n\n#app .cars-shop__cars-list>div:first-child.type-2 {\n  padding: 0.32vh 0;\n}\n\n#app .cars-shop__cars-list .item.type-1 {\n  margin-top: 0 !important;\n  padding-top: 0.21vh;\n}\n\n#app .cars-shop__cars:before {\n  content: '\u2191';\n  position: absolute;\n  top: 12.6vh;\n  transform: rotate(90deg);\n  color: #fff;\n  font-family: 'Rebrand' !important;\n  font-size: 3vh;\n  font-weight: 900;\n  line-height: 1;\n  z-index: -11;\n  background: #00000080;\n  padding: .5vh 1.5vh 1vh;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\n#app .cars-shop__cars:after {\n  content: '\u2193';\n  position: absolute;\n  top: 23.2vh;\n  transform: rotate(90deg);\n  color: #fff;\n  font-family: 'Rebrand' !important;\n  font-size: 3vh;\n  font-weight: 900;\n  line-height: 1;\n  z-index: -11;\n  padding: .5vh 1.5vh 1vh;\n  background: #00000080;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n#app .cars-shop__cars-list .item {\n  width: 50vh;\n  height: 3vh;\n}\n\n#app .cars-shop__cars-list .item {\n  pointer-events: none;\n}\n\n#app .cars-shop__bank {\n  top: auto;\n  bottom: 0;\n  right: auto;\n  font-size: 2.6vh;\n  line-height: 2.3vh;\n  font-weight: 500;\n\n  background: #00000080;\n  padding: 0.1vh 0.18vh 0.1vh 0.09vh;\n  color: #ebebeb;\n  text-shadow: none;\n}\n\n#app .cars-shop__bank img {\n  margin: 0 0 -0.05vh 0.8vh;\n  width: 1.11vh;\n  height: 1.3vh;\n}\n\n#app .cars-shop__help {\n  height: 13vh;\n  background: #00000080;\n  border-radius: 0;\n  bottom: 4vh;\n  right: 4vh;\n  align-items: flex-start;\n}\n\n#app .cars-shop__help .text:before {\n  margin-right: 1.5vh;\n}\n\n#app .cars-shop__help--button {\n  position: absolute;\n  bottom: 2.8vh;\n  right: 5vh;\n  color: transparent;\n  display: flex;\n  width: auto;\n  height: auto;\n  background: none;\n  text-shadow: none;\n}\n\n#app .cars-shop__help--arrow {\n  opacity: 0;\n}\n\n#app .cars-shop__help--button:before {\n  content: '\u2190';\n  color: #fff;\n  font-family: 'Rebrand';\n  font-size: 3vh;\n  font-weight: 900;\n  background: #00000080;\n  padding: .5vh 1.5vh 1vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n\n#app .cars-shop__help--button:after {\n  content: '\u2192';\n  color: #fff;\n  font-family: 'Rebrand';\n  font-size: 3vh;\n  font-weight: 900;\n  background: #00000080;\n  padding: .5vh 1.5vh 1vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n#app .cars-shop__help .text {\n  margin: 0;\n  background: rgb(13 153 204 / 90%);\n  padding: 0 2vh;\n  text-shadow: none;\n}\n\n#app .cars-shop__close {\n  background: rgba(226, 57, 36, 0.5);\n  border-radius: 0;\n  left: auto;\n  right: 2vw;\n}\n\n#app .cars-shop__result {\n  background: none;\n  font-family: 'GothamPro Bold';\n  text-transform: none;\n  letter-spacing: normal;\n  font-weight: 700;\n  text-shadow: none;\n}\n\n#app .cars-shop__result-content {\n  position: relative;\n}\n\n#app .cars-shop__result-data {\n  background: #000000cc;\n  filter: none;\n  padding: 4.5vh 1.7vh 6vh;\n  height: auto !important;\n}\n\n#app .cars-shop__result-data .title {\n  width: 36.1vh;\n  height: 3.5vh;\n  position: absolute;\n  top: 0;\n  left: 0;\n  font-size: 1.5vh;\n  line-height: normal !important;\n  background: black;\n  padding: .83vh 1.6vh;\n  padding-bottom: 0;\n  color: transparent;\n  text-align: left;\n}\n\n#app .cars-shop__result-data .positions>div:first-child,\n#app .cars-shop__result-data .position-name {\n  display: none;\n}\n\n#app .cars-shop__result-data .positions:before,\n#app .cars-shop__result-data .positions>div:last-child:before {\n  content: \"\u0412\u044b \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043b\u044c\u043d\u043e \u0445\u043e\u0442\u0438\u0442\u0435 \u043a\u0443\u043f\u0438\u0442\u044c \u044d\u0442\u043e\u0442 \u0442\u0440\u0430\u043d\u0441\u043f\u043e\u0440\u0442?\";\n  font-size: 1.2vh;\n  line-height: 100%;\n  color: #fff;\n}\n\n#app .cars-shop__result-data .position:last-child {\n  margin-top: 0;\n  display: flex;\n  justify-content: flex-start;\n}\n\n#app .cars-shop__result-data .positions>div:last-child:before {\n  content: \"\u0415\u0433\u043e \u0446\u0435\u043d\u0430 \u0441\u043e\u0441\u0442\u0430\u0432\u043b\u044f\u0435\u0442:\";\n}\n\n#app .cars-shop__result-data .position-value {\n  font-size: 1.2vh;\n  line-height: 100%;\n  margin-left: 0.5vh;\n}\n\n#app .cars-shop__result-buttons {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-top: -4vh;\n}\n\n#app .cars-shop__result-button.buy {\n  margin-right: 0.5vh;\n}\n\n#app .cars-shop__result-buttons>div {\n  box-shadow: none !important;\n  color: #fff !important;\n  background: #000 !important;\n  border: .19vh solid #fff;\n  opacity: 1 !important;\n  margin-top: 0;\n  padding: 0.5vh 1vh;\n  height: auto;\n  font-size: 1.3vh;\n  border-radius: 1vh;\n}\n\n#app .cars-shop__result-buttons>div>img {\n  display: none;\n}\n\n#app .cars-shop__result-buttons>div:hover {\n  border: .19vh solid #85171a;\n}\n\n#app .cars-shop__result-data .title:before {\n  content: \"\u0410\u0432\u0442\u043e\u0441\u0430\u043b\u043e\u043d\";\n  color: #ffc600;\n}\n\n/*-------------------------------------------*/\n/*--------------\u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430 \u043e\u0442 \u043f\u0435\u0440\u0432\u043e\u0433\u043e \u043b\u0438\u0446\u0430-----------------*/\n\n#app .first-person-config .container {\n  background: #000000cc;\n}\n\n#app .first-person-config .range .knob,\n#app .first-person-config .left {\n  background: #fff !important;\n}\n\n#app .first-person-config .right {\n  background: #ffffff80 !important;\n}\n\n/*-------------------------------------------*/\n/*--------------\u0437\u0430\u043f\u0440\u0430\u0432\u043a\u0430-----------------*/\n#app .fuel {\n\talign-items: center;\n}\n\n\n\n#app .fuel__container-before {\n\tdisplay: none;\n}\n\n#app .fuel__container {\n\tmargin: 0;\n\tbackground: #000c;\n\tpadding: 6.7vh 2.96vh 3.5vh;\n}\n\n#app .fuel-volume-bar, #app .fuel-volume-bar__progress, #app .fuel-volume-bar__progress_active {\n\theight: 1.5vh;\n\tborder-radius: .4vh;\n\tbackground: #ffffff40;\n}\n\n#app .fuel-volume-bar__progress {\n\tbackground: #ffffff99;\n}\n\n#app .fuel-volume-bar__progress_active {\n\tbackground: #fff;\n}\n\n#app .fuel-volume__value_active, #app .fuel-classification__title, #app .fuel-classification__number {\n\tcolor: #fff !important;\n}\n\n#app .fuel-volume__value, #app .fuel__subtitle, #app .fuel-classification__subtitle, #app .fuel__tank-empty {\n\tcolor: #ffffff99;\n}\n\n#app .fuel-tank__volume {\n\tcolor: #939393;\n}\n\n#app .fuel-classification__column {\n\tborder-radius: 1vh;\n\toverflow: hidden;\n\tborder: none;\n\tjustify-content: space-around;\n}\n\n#app .fuel-classification__column:hover {\n\tbackground: #ffffff2b;\n}\n\n#app .fuel-classification__column_active {\n\tbackground: #fff;\n\tcolor: #000 !important;\n}\n\n#app .fuel-classification__number {\n\tfont-size: 2.5vh;\n}\n\n#app .fuel-classification__column_active:hover {\n\tbackground: #fff;\n}\n\n#app .fuel-classification__column_active .fuel-classification__title, #app .fuel-classification__column_active .fuel-classification__number {\n\tcolor: #000 !important;\n}\n\n#app .fuel-classification__marker {\n\tdisplay: none;\n}\n\n#app .fuel-classification__column-before {\n\tdisplay: none;\n}\n\n#app .fuel-button {\n\tborder-radius: 1vh;\n\tcolor: #000;\n\tbackground: #fff;\n}\n\n#app .fuel__tank-empty {\n\tborder-radius: 1vh;\n}\n\n#app .fuel-tank__fill {\n\tbackground: #fff;\n}\n\n/*-------------------------------------------*/\n/*--------------\u041a\u043e\u0441\u0442\u0438 \u0432 \u043a\u0430\u0437\u0438\u043d\u043e-----------------*/\n\n#app .dice-queries__list-wrapper {\n  width: 100% !important;\n  margin-left: 0;\n}\n\n#app .dice-game.dice-window {\n  width: 100%;\n  border-radius: 0;\n  background: #000000cc;\n  padding: 3.33vh 2.69vh 2vh;\n}\n\n#app .dice-window .dice__title {\n  width: 31vw;\n  margin: 0;\n  position: absolute;\n  top: 0;\n  left: 0;\n  background: #000;\n  font-weight: 700;\n  padding: .5vh 1vh;\n  font-size: 1.5vh;\n}\n\n#app .dice-game__money__icon-bank {\n  display: none;\n}\n\n#app .dice-game__money .data {\n  margin-left: 0;\n}\n\n#app .dice-game__money .data .text {\n  color: #ffffff99;\n}\n\n#app .dice-game__player-card {\n  background: #00000046;\n}\n\n#app .dice-game__player-icon {\n  background: #000;\n}\n\n#app .dice-game__player-status--money {\n  width: auto;\n  height: auto;\n  background: none;\n  font-size: 1.7vh;\n  padding: 0;\n}\n\n#app .dice-game__player-status--text {\n  background: none;\n  color: #ffffff99;\n}\n\n#app .dice__close {\n  right: .31vh;\n  top: .31vh;\n  z-index: 1;\n}\n\n#app .dice-sa.dice-window {\n  margin-top: 3.4vh;\n  border-radius: 0;\n  background: #121112;\n  padding: 0.5vh;\n}\n\n#app .dice-sa .dice__title {\n  top: -3.4vh;\n  transform: none;\n  left: 0;\n  background: #121112;\n  width: 102%;\n  text-align: center;\n  margin: 0 !important;\n  font-size: 1.5vh;\n  padding: 0.5vh 0;\n}\n\n#app .dice-sa__list {\n  margin: 0;\n}\n\n#app .dice-sa__item {\n  border-radius: 0;\n  background: none;\n  justify-content: center;\n  align-items: center;\n  gap: 1vh;\n  border: .19vh solid transparent;\n}\n\n#app .dice-sa__item:hover {\n  border: .19vh solid #ffffff9c;\n}\n\n#app .dice-sa__item:hover .dice-sa__item-text {\n  color: #fff;\n}\n\n#app .dice-sa__item-name {\n  color: #ffffff99;\n}\n\n#app .dice-sa__item:hover .dice-sa__item-name,\n#app .dice-sa__item:hover .dice-sa__item-price {\n  color: #fff;\n}\n\n#app .dice-sa__item-price,\n#app .dice-sa__item-text {\n  font-weight: 400;\n  display: flex;\n  gap: 0.5vh;\n  color: #ffffff99;\n}\n\n#app .dice-sa__item-price:before,\n.dice-sa__item-text:before {\n  content: \"[\";\n}\n\n#app .dice-sa__item-price:after,\n#app .dice-sa__item-text:after {\n  content: \"]\";\n}\n\n#app .dice-sa__item-price img {\n  margin-bottom: 0.1vh;\n}\n\n#app .dice-sa__item-price .ruble {\n  display: none;\n}\n\n#app .dice-sa.dice-window {\n  border-radius: 0;\n  background: #121112;\n  padding: 0.5vh;\n}\n\n#app .dice-sa__list {\n  margin: 0;\n}\n\n#app .dice-sa__item {\n  border-radius: 0;\n  background: none;\n  justify-content: center;\n  align-items: center;\n  gap: 1vh;\n  border: .19vh solid transparent;\n}\n\n#app .dice-sa__item:hover {\n  border: .19vh solid #ffffff9c;\n}\n\n#app .dice-sa__item:hover .dice-sa__item-text {\n  color: #fff;\n}\n\n#app .dice-sa__item-name {\n  color: #ffffff99;\n}\n\n#app .dice-sa__item:hover .dice-sa__item-name,\n#app .dice-sa__item:hover .dice-sa__item-price {\n  color: #fff;\n}\n\n#app .dice-sa__item-price,\n#app .dice-sa__item-text {\n  font-weight: 400;\n  display: flex;\n  gap: 0.5vh;\n  color: #ffffff99;\n}\n\n#app .dice-sa__item-price:before,\n.dice-sa__item-text:before {\n  content: \"[\";\n  margin: 0 .5vh;\n}\n\n#app .dice-sa__item-price:after,\n#app .dice-sa__item-text:after {\n  content: \"]\";\n  margin: 0 .5vh;\n}\n\n#app .dice-sa__item-price img {\n  margin-bottom: 0.1vh;\n}\n\n#app .dice-sa__item-price .ruble {\n  display: none;\n}\n\n#app .dice-queries.dice-window {\n  border-radius: 0;\n  background: #121112;\n  padding: 1vh;\n  width: 70vh;\n}\n\n#app .dice-queries.dice-window .dice__title {\n  top: -3.5vh !important;\n}\n\n#app .dice-queries.dice-window .dice__title,\n#app .dice-modal__title {\n  top: -3.5vh;\n  transform: none;\n  left: 0;\n  background: #121112;\n  width: 70vh;\n  text-align: center;\n  margin: 0 !important;\n  font-size: 1.5vh;\n  padding: 0.2vh 0;\n  transform: scale(1, 1.5);\n}\n\n#app .dice-queries.dice-window .dice__close {\n  top: -3.5vh;\n  z-index: 2;\n  right: 0.2vh;\n}\n\n#app .dice-queries__list {\n  margin: 0;\n  padding: 0 !important;\n}\n\n#app .dice-queries__list .simplebar-content {\n  padding: 0 !important;\n}\n\n#app .dice-queries__item {\n  border-radius: 0;\n  background: none;\n  border: 0.3vh solid #ffffff2b;\n  border-left-color: rgb(13 153 204);\n  width: 100%;\n  min-height: 18vh;\n}\n\n#app .dice-queries__item-title .icon {\n  display: none;\n}\n\n#app .dice-queries__item-title .name,\n#app .dice-queries__item-bet {\n  margin: 0;\n}\n\n#app .dice-queries__item-title .name span {\n  display: none;\n}\n\n#app .dice-queries__item-bet {\n  display: flex;\n  justify-content: flex-start;\n}\n\n#app .dice-queries__item-title .name,\n#app .dice-queries__item-bet .text,\n#app .dice-queries__item-bet .value,\n#app .dice-queries__item-player .name,\n#app .dice-queries__item-players:before,\n#app .dice-queries__item-players--connect .text,\n#app .dice__button .text {\n  font-size: 1.5vh;\n  font-weight: 400;\n}\n\n#app .dice-queries__item-bet .value img {\n  margin-bottom: 0.4vh;\n  height: 0.6vh;\n}\n\n#app .dice-queries__item-bet .text:after {\n  content: \":\";\n}\n\n#app .dice-queries__item-bet .value {\n  color: #30851a;\n  margin-top: 0.1vh;\n  font-size: 2.5vh;\n}\n\n#app .dice-queries__item-bet .text {\n  display: flex;\n  align-items: center;\n  color: #fff;\n}\n\n#app .dice-queries__item-players>div:first-child {\n  position: absolute;\n  display: block;\n  top: 4.3vh;\n  left: -100%;\n}\n\n#app .dice-queries__item-players>div:first-child .name:before {\n  content: \"\u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0438\u043b:\";\n  margin-right: 0.5vh;\n}\n\n#app .dice-queries__item-players:before {\n  content: \"\u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u043b\u0438\u0441\u044c:\";\n  color: #fff;\n}\n\n#app .dice-queries__item-player {\n  width: auto;\n  background: none;\n  border-radius: 0;\n  padding: 0;\n  height: auto;\n}\n\n#app .dice-queries__item-player:after {\n  content: \"/\";\n}\n\n#app .dice-queries__item-player img:first-child,\n#app .dice-queries__item-player img.type,\n#app .dice-queries__item-players--connect img,\n#app .dice__button img {\n  display: none;\n}\n\n#app .dice-queries__item-player .name {\n  margin: 0;\n  display: flex;\n  color: #e2bd63;\n}\n\n#app .dice-queries__item-players>div:first-child .name {\n  color: #fff;\n}\n\n#app .dice-queries__item-players {\n  margin-top: 2.6vh;\n  display: flex;\n  align-items: flex-start;\n  flex-direction: column;\n  position: relative;\n  left: 50%;\n  top: -7.12vh;\n  width: 50%;\n}\n\n#app .dice-queries__item-players--connect {\n  position: absolute;\n  top: 8vh;\n  left: -32vh;\n  border-radius: 0;\n  background: none;\n  border: .3vh solid #ffffff2b;\n  box-shadow: none;\n}\n\n#app .dice-queries__item-players--connect .text {\n  color: #fff;\n}\n\n#app .dice-queries__item-players--connect:hover {\n  background: green;\n  border: 0.3vh solid green;\n}\n\n#app .dice-modal__container {\n  left: 0;\n  top: 0;\n}\n\n#app .dice__button {\n  width: auto;\n  height: auto;\n  border-radius: 0;\n  background: none;\n  border: 0.3vh solid #ffffff2b;\n  box-shadow: none;\n  padding: 1.5vh 2vh;\n  left: 55%;\n  bottom: 0 !important;\n}\n\n#app .dice-modal .dice__button {\n  transform: translateX(-50%);\n}\n\n#app .dice__button .text {\n  margin: 0;\n  transform: scale(1, 1.5);\n}\n\n#app .dice-modal .dice__button {\n  bottom: 2vh;\n  position: absolute;\n}\n\n#app .dice__button:hover {\n  border: 0.3vh solid #ffffff;\n}\n\n#app .dice-modal {\n  border-radius: 0;\n  background: #121112;\n  padding: 3vh;\n  width: 100%;\n  height: 100%;\n}\n\n#app .dice-modal__title {\n  position: absolute;\n  line-height: 1.94vh;\n}\n\n#app .dice-modal__content {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  padding: 6vh 0 0;\n}\n\n#app .dice-modal__title2 {\n  width: 39%;\n}\n\n#app .dice-modal__title2:nth-child(3) {\n  margin-top: 1.1vh;\n}\n\n#app .dice-modal__title2:nth-child(5) {\n  margin-top: 2.8vh;\n}\n\n#app .dice-players {\n  margin-top: 2.7vh !important;\n}\n\n#app .dice-modal__content>div {\n  margin: .7vh 0;\n}\n\n#app .dice-modal__title2:before,\n#app .dice-modal__content>div:nth-child(1):after {\n  content: \"\";\n  width: 67vh;\n  background: #ffffff26;\n  position: absolute;\n  top: 15.5vh;\n  left: 2.5vh;\n  height: 0.25vh;\n}\n\n#app .dice-modal__content>div:nth-child(1):after {\n  top: 8.5vh;\n  height: 0.2vh;\n}\n\n#app .dice-modal__content>div:nth-child(3):before {\n  top: 21.5vh;\n}\n\n#app .dice-modal__content>div:nth-child(5):before {\n  top: 27.5vh;\n}\n\n#app .dice-types__item,\n#app .dice-players__item {\n  border-radius: 0;\n  background: #262626;\n  justify-content: center;\n  align-items: center;\n}\n\n#app .dice-types__item.selected,\n#app .dice-players__item.selected {\n  background: green;\n}\n\n#app .dice-players__item:hover,\n#app .dice-types__item:hover {\n  background: #646464;\n}\n\n#app .dice-types__item .icon,\n#app .dice-types__item .icon-hover,\n#app .dice-types__item .ok,\n#app .dice-players__item .ok {\n  display: none;\n}\n\n#app .dice-types__item .name,\n#app .dice-players__item {\n  color: #fff;\n  font-size: 1.5vh;\n}\n\n#app .dice-types__item .name {\n  margin: 0;\n}\n\n#app .dice__input {\n  width: 36.5vh;\n  height: 4vh;\n  padding: 0 1.39vh;\n  justify-content: space-between;\n  transition-duration: 0.25s;\n  border-radius: 0.8vh;\n  background: #000000;\n  border: .19vh solid #ffffffb0;\n  margin: 0.5vh 0 0;\n}\n\n/* \u0440\u0430\u0434\u0438\u0430\u043b\u044c\u043d\u043e\u0435 \u043c\u0435\u043d\u044e */\n#app .player-interaction__inner {\n  background: #00000080;\n  border: 0.09vh solid #f4f1e18c;\n}\n\n#app .player-interaction__container,\n#app .player-interaction-layer {\n  background: #000000CC;\n}\n\n#app .player-interaction__icon,\n.player-interaction__icon_active {\n  fill: #fff !important;\n}\n\n#app .player-interaction__title,\n.player-interaction__title_active {\n  color: #fff !important;\n}\n\n#app .player-interaction__container:before,\n#app .player-interaction__container:after {\n  background: none !important;\n}\n\n#app .player-interaction-favorite {\n  background: #000000CC;\n}\n\n#app .player-interaction-favorite:hover {\n  background: #575757CC;\n}\n\n/* \u0438\u043d\u0432\u0435\u043d\u0442\u0430\u0440\u044c */\n#app .inventory-main__after,\n#app .inventory-main__before {\n  display: none\n}\n\n#app .inventory-extra__container,\n#app .inventory-main {\n  padding: 2vh;\n  background: rgb(0 0 0 / 80%);\n  border-radius: 1.1vh;\n  border: 0\n}\n\n#app .inventory-player {\n  border: none\n}\n\n#app .inventory-extra {\n  margin-bottom: 0\n}\n\n#app .inventory__container,\n#app .inventory__controls {\n  justify-content: center\n}\n\n#app .inventory-capacity,\n#app .inventory-container__box {\n  border-radius: .8vh;\n  border: .1vh solid #ffffff26;\n  background: radial-gradient(#00000003, #ffffff26 150%)\n}\n\n#app .inventory-container__slot {\n  border-radius: .8vh;\n  background: radial-gradient(#00000003, #ffffff33)\n}\n\n#app .inventory-capacity__bar__fill,\n#app .inventory-wear__bar__fill {\n  border-radius: 1vh\n}\n\n#app .inventory-capacity__bar,\n#app .inventory-wear__bar {\n  background: #f4f1e133;\n  border-radius: 1vh;\n  width: 100%;\n  left: 1.5vh;\n  bottom: 1vh\n}\n\n#app .inventory-extra__content {\n  padding-bottom: .833vw\n}\n\n#app .inventory-container__slot:before {\n  border-radius: .8vh;\n  border: .1vh solid #f4f1e1;\n  background: radial-gradient(#00000003, #ffffffcc 150%)\n}\n\n.inventory-container__info__container {\n  border: none !important;\n  padding-top: .8vh !important;\n  background: rgb(0 0 0 / 80%) !important;\n  border-radius: 1.1vh !important;\n  overflow: hidden\n}\n\n.inventory-item-value,\n.inventory-wear {\n  height: 4vh !important;\n  border-radius: .8vh !important;\n  border: .1vh solid #ffffff26 !important;\n  background: radial-gradient(#00000003, #ffffff26) !important\n}\n\n#app .inventory-wear__bar {\n  bottom: .8vh\n}\n\n#app .inventory-action__modal {\n  padding: 2vh;\n  background: rgb(0 0 0 / 80%);\n  border-radius: 1.1vh\n}\n\n#app .inventory-action__item__icon {\n  border-radius: .8vh\n}\n\n#app .inventory-wear__content {\n  margin: .5vh 1vh 0\n}\n\n#app .inventory-item-value {\n  padding: 0 2vh\n}\n\n#app .inventory-container__count,\n#app .inventory-container__slot-image {\n  z-index: 1\n}\n\n#app .inventory-container__actions {\n  border-bottom-left-radius: .8vh;\n  border-bottom-right-radius: .8vh;\n  overflow: hidden\n}\n\n/*----------\u0430\u0443\u043a\u0446\u0438\u043e\u043d----------*/\n#app .auction--container {\n  background: #000c;\n  border-radius: 0.5vh;\n}\n\n#app .auction-lots__card .card-top__buttons .button:last-child {\n  background: #fff;\n}\n\n#app .auction-submit,\n#app .auction-button {\n  color: #000;\n  background: #fff;\n}\n\n#app .first-person-config .left {\n  background-color: #fff !important;\n}\n\nbody #app .auction .right {\n  background-color: #4a4a4a !important;\n}\n\n.knob {\n  background: #fff !important;\n}\n\n#app .auction-submit:hover,\n#app .auction-button:hover {\n  box-shadow: 0 1.11vh 2.04vh #ffffff40;\n}\n\n#app .auction-lots__card .card-top__buttons .button:last-child:hover {\n  box-shadow: 0 0.37vh 1.39vh #ffffff3d;\n}\n\n#app .auction_with-hover .auction-lots__card .card-top__buttons .button:first-child:hover svg,\n#app .auction_with-hover .auction-lots__card .card-top__buttons .button:nth-child(2):hover svg {\n  fill: #000;\n}\n\n/* Fonts */\n\n@font-face {\n  font-family: TT Norms Pro;\n  font-style: normal;\n  font-weight: 400;\n  src: url(\"https://gl.nettovvx.me/modsloader/fonts/-/raw/main/TTNormsPro/TTNormsPro-Regular.ttf\") format(\"truetype\");\n}\n\n@font-face {\n  font-family: Gilroy;\n  font-style: normal;\n  font-weight: 700;\n  src: url(\"https://gl.nettovvx.me/modsloader/fonts/-/raw/main/Gilroy/Gilroy-Bold.ttf\") format(\"truetype\");\n}\n\n@font-face {\n  font-family: Gilroy;\n  font-style: normal;\n  font-weight: 500;\n  src: url(\"https://gl.nettovvx.me/modsloader/fonts/-/raw/main/Gilroy/Gilroy-Medium.ttf\") format(\"truetype\");\n}\n\n@font-face {\n  font-family: Gilroy;\n  font-style: normal;\n  font-weight: 600;\n  src: url(\"https://gl.nettovvx.me/modsloader/fonts/-/raw/main/Gilroy/Gilroy-Semibold.ttf\") format(\"truetype\");\n}\n\n\n/* Color settings */\n\n#app .stall::before,\n#app .st-card::before,\n#app .manage::before {\n  background: radial-gradient(90% 100% at 50% 50%, #000000bd, transparent) !important;\n\n}\n\n#app .stall__head {\n  background: linear-gradient(90deg, #00000094 0%, #0000 50%, #00000094 100%) !important;\n\n  border-color: #66666641 !important;\n\n}\n\n#app .stall__head-info {\n  background: #ffffff0b !important;\n\n}\n\n#app .stall__goods {\n  background: linear-gradient(59deg, #484848c4 -50%, #111111c4 50%, #484848c4 150%) !important;\n\n  border-color: #8f8f8f0c !important;\n\n}\n\n#app .stall__goods-list__col .image,\n#app .stall__good-data .good-image::before,\n#app .stall__good-data .good-image-skin::before {\n  background-color: #ffffff0b !important;\n\n}\n\n#app .stall__goods-list__col .good-price,\n#app .stall__good-data .data .price {\n  background: linear-gradient(-45deg, #7f7f7f, #272727) !important;\n\n}\n\n#app .stall__good-container .stall__button {\n  background: linear-gradient(90deg, #7f7f7f, #313131) !important;\n\n}\n\n#app .scrollable-container-thumb_type_2.scrollable-container-thumb_vertical,\n#app .scrollable-container-thumb_type_3.scrollable-container-thumb_vertical,\n#app .scrollable-container-thumb_type_4.scrollable-container-thumb_vertical,\n#app .scrollable-container-thumb_type_5.scrollable-container-thumb_vertical,\n#app .scrollable-container-thumb_type_6.scrollable-container-thumb_vertical,\n#app .scrollable-container-thumb_type_7.scrollable-container-thumb_vertical,\n#app .scrollable-container-thumb_type_8.scrollable-container-thumb_vertical,\n#app .scrollable-container-thumb_type_4.scrollable-container-thumb_horizontal {\n  background: #fff !important;\n\n}\n\n#app .st-card__item,\n#app .manage-row,\n#app .manage-card,\n#app .manage__banner,\n#app .manage-item {\n  background: linear-gradient(59deg, #6767676b -20%, #111111fc 54%, #6767676b 120%) !important;\n\n}\n\n#app .st-card__container::before,\n#app .manage-title {\n  background: linear-gradient(90deg, #0000 0%, #00000094 50%, #0000 100%) !important;\n\n}\n\n#app .st-card__container::before,\n#app .manage-title {\n  border-image: linear-gradient(90deg, #0000 10%, #56565680 50%, #0000 90%) !important;\n\n}\n\n#app .manage-row.stat .stat-level,\n#app .manage-card__stat .selected,\n#app .manage-card__stat .card {\n  background: #ffffff0b !important;\n\n  border-color: #99999925 !important;\n\n}\n\n\n/* Stall */\n\n#app .stall__container {\n  height: 48.15vh;\n  font-family: Gilroy !important;\n  background: none;\n  border-radius: 1.5vh;\n  overflow: visible;\n}\n\n#app .stall::before {\n  content: '';\n  width: 100vw;\n  height: 100vh;\n  background: radial-gradient(90% 100% at 50% 50%, #000000bd, transparent);\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  z-index: -1\n}\n\n#app .stall__head {\n  height: auto;\n  font-size: 2.2vh;\n  font-weight: 700;\n  text-transform: uppercase;\n  background: linear-gradient(90deg, #00000094 0%, #0000 50%, #00000094 100%);\n  padding: 1.8vh 2vh;\n  border: .15vh solid #66666641;\n  text-shadow: 0 0 1.5vh #00000080;\n  margin-bottom: 1.5vh;\n  border-radius: 1.5vh;\n  align-items: flex-end;\n}\n\n#app .stall__head-owner img {\n  display: none;\n}\n\n#app .stall__head-info {\n  margin-top: 1.5vh;\n  background: #ffffff0b;\n  backdrop-filter: blur(1vh);\n  box-shadow: inset 0 0 3vh #ffffff1e;\n  color: #fff;\n}\n\n#app .stall__close {\n  right: 1.2vh;\n  top: 1vh;\n  filter: grayscale(1);\n}\n\n#app .stall__goods img.particle {\n  display: none;\n}\n\n#app .stall__content {\n  height: 100%;\n  padding: 0;\n}\n\n#app .stall__goods {\n  height: 100%;\n  background: linear-gradient(59deg, #484848c4 -50%, #111111c4 50%, #484848c4 150%);\n  border: 0.1vh solid #8f8f8f0c !important;\n  box-shadow: 0 0 1.5vh 0 #00000031;\n  border-radius: 1.5vh;\n}\n\n#app .stall__goods-container {\n  height: 43.8vh;\n  margin: 2vh;\n}\n\n#app .stall__goods-list__row {\n  background: none;\n  justify-content: flex-start;\n}\n\n#app .stall__goods-list__col {\n  width: 13vh;\n  margin-left: 2vh;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n}\n\n#app .stall__goods-list__col:first-child {\n  margin-left: .2vh;\n}\n\n#app .stall__goods-list__col .image,\n#app .stall__good-data .good-image::before,\n#app .stall__good-data .good-image-skin::before {\n  height: 12.3vh;\n  width: 100%;\n  background-color: #ffffff0b;\n  backdrop-filter: blur(1vh);\n  box-shadow: inset 0 0 3vh #ffffff1e;\n  border-radius: 1vh;\n}\n\n#app .stall__goods-list__col .image .good-image,\n#app .stall__good-data .good-image,\n#app .stall__goods-list__col .image .good-image-skin {\n  height: 10.4vh;\n  width: 10.4vh;\n}\n\n#app .stall__goods-list__col .good-price,\n#app .stall__good-data .data .price {\n  width: 100%;\n  height: 3.3vh;\n  padding: 0;\n  border-radius: 1vh;\n  font-family: Gilroy !important;\n  font-weight: 600;\n  background: linear-gradient(-45deg, #7f7f7f, #272727) !important;\n  box-shadow: 0 0 1vh 0 #00000030;\n  color: #fff !important;\n  color: #fff;\n  margin-top: .7vh;\n}\n\n#app .stall__goods-list__col .good-price .text,\n#app .stall__good-data .data .price .text {\n  font-size: 1.7vh;\n  font-weight: 700;\n  text-shadow: 0 0 .6vh #000;\n}\n\n#app .stall__goods-list__col .good-price img,\n#app .stall__good-data .data .price img {\n  width: 1vh;\n  filter: invert(1) drop-shadow(0 0 .3vh #000);\n}\n\n#app .scrollable-container-thumb_type_2.scrollable-container-thumb_vertical,\n#app .scrollable-container-thumb_type_3.scrollable-container-thumb_vertical,\n#app .scrollable-container-thumb_type_4.scrollable-container-thumb_vertical,\n#app .scrollable-container-thumb_type_5.scrollable-container-thumb_vertical,\n#app .scrollable-container-thumb_type_6.scrollable-container-thumb_vertical,\n#app .scrollable-container-thumb_type_7.scrollable-container-thumb_vertical,\n#app .scrollable-container-thumb_type_8.scrollable-container-thumb_vertical,\n#app .scrollable-container-thumb_type_4.scrollable-container-thumb_horizontal,\n#app .scrollable-container-thumb_type_4.scrollable-container-thumb_vertical {\n  background: #fff;\n}\n\n#app .stall__back {\n  font-size: 1.3vh;\n  font-weight: 500;\n  color: #ffffff73;\n  fill: #fff;\n}\n\n#app .stall__back:hover {\n  color: #fff;\n}\n\n#app .stall__back img {\n  filter: invert(1);\n}\n\n#app .stall__goods-container.good {\n  width: 68.96vh;\n}\n\n#app .stall__good-data .good-image,\n#app .stall__good-data .good-image-skin {\n  width: 12.4vh !important;\n  height: 12.4vh !important;\n  background-repeat: no-repeat;\n  background-position: center center;\n  background-size: contain !important;\n  position: relative;\n}\n\n#app .stall__good-data .good-image::before,\n#app .stall__good-data .good-image-skin::before {\n  content: '';\n  display: block;\n  width: 110%;\n  height: 110%;\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  backdrop-filter: none;\n}\n\n#app .stall__good-data .data {\n  margin-left: 2.5vh;\n}\n\n#app .stall__good-data .data .name {\n  font-family: TT Norms Pro;\n  color: #fff;\n}\n\n#app .stall__good-data .data .price {\n  width: 15vh;\n  justify-content: center;\n  padding: .4vh 0;\n  margin-top: 1vh;\n}\n\n#app .stall__good-data .data .price .text {\n  font-size: 2vh;\n  line-height: 1;\n}\n\n#app .stall__good-data .data .price img {\n  width: 1.3vh;\n  height: 1.3vh;\n  margin-left: 1vh;\n}\n\n#app .stall__good-data .data .seller {\n  font-size: 1.5vh;\n  color: #fff;\n}\n\n#app .stall__good-container .stall__button {\n  height: auto;\n  text-shadow: 0 .4vh .65vh #00000080;\n  font-family: Gilroy !important;\n  font-weight: 600;\n  background: linear-gradient(90deg, #7f7f7f, #313131) !important;\n  color: #fff !important;\n  padding: 1vh 2vh;\n  margin-bottom: 5vh;\n  border-radius: 1vh;\n}\n\n#app .stall__good-data .data .amount {\n  color: #a7a7a7;\n}\n\n\n/* StallCard */\n\n#app .st-card__container {\n  background: none;\n  font-family: Gilroy !important;\n  position: relative;\n}\n\n#app .st-card::before {\n  content: '';\n  width: 100vw;\n  height: 100vh;\n  background: radial-gradient(90% 100% at 50% 50%, #000000bd, transparent);\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  z-index: -1\n}\n\n#app .st-card__container::before {\n  content: '\u0414\u041e\u0411\u0420\u041e \u041f\u041e\u0416\u0410\u041b\u041e\u0412\u0410\u0422\u042c \u0412 \u041a\u0418\u041e\u0421\u041a!';\n  color: #fff;\n  text-transform: uppercase;\n  font-weight: 700;\n  font-size: 2.4vh;\n  background: linear-gradient(90deg, #0000 0%, #00000094 50%, #0000 100%);\n  padding: 1.2vh 5vh;\n  border: .2vh solid;\n  border-image: linear-gradient(90deg, #0000 10%, #56565680 50%, #0000 90%);\n  border-image-slice: 1;\n  border-right: 0;\n  border-left: 0;\n  text-shadow: 0 0 1.5vh #00000080;\n  position: absolute;\n  top: -4vh;\n  left: 0;\n}\n\n#app .st-card__item {\n  border-radius: 1vh;\n  background: linear-gradient(59deg, #6767676b -20%, #111111fc 54%, #6767676b 120%);\n  box-shadow: 0 0 1.5vh 0 #00000093;\n}\n\n#app .st-card__item-image img {\n  filter: grayscale(1);\n}\n\n#app .st-card__close {\n  top: -2.05vh;\n  stroke: #ffffff73;\n  filter: grayscale(1);\n}\n\n#app .st-card__item-text {\n  font-size: 1.9vh;\n}\n\n\n/* StallManage */\n\n#app .manage__container {\n  background: none;\n  font-family: Gilroy !important;\n  position: relative;\n}\n\n#app .manage::before {\n  content: '';\n  width: 100vw;\n  height: 100vh;\n  background: radial-gradient(90% 100% at 50% 50%, #000000bd, transparent);\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  z-index: -1\n}\n\n#app .manage__close {\n  right: 4.48vh;\n  top: 4.95vh;\n  filter: grayscale(1);\n}\n\n#app .manage-title {\n  height: auto;\n  text-align: center;\n  text-transform: uppercase;\n  font-size: 2.2vh;\n  background: linear-gradient(90deg, #0000 0%, #00000094 50%, #0000 100%);\n  padding: 1.2vh 0;\n  border: .2vh solid;\n  border-image: linear-gradient(90deg, #0000 10%, #56565680 50%, #0000 90%);\n  border-image-slice: 1;\n  border-right: 0;\n  border-left: 0;\n  text-shadow: 0 0 1.5vh #00000080;\n  margin-bottom: 1.5vh;\n}\n\n#app .manage__banner {\n  font-family: TT Norms Pro;\n  height: auto;\n  padding: 2.5vh;\n}\n\n#app .manage__banner-title {\n  font-size: 2.4vh;\n  color: #ffffff;\n}\n\n#app .manage__banner-text {\n  font-weight: 400;\n  color: #dcdcdc;\n}\n\n#app .manage-row,\n#app .manage-card,\n#app .manage__banner,\n#app .manage-item {\n  border-radius: 1vh;\n  background: linear-gradient(59deg, #6767676b -20%, #111111fc 54%, #6767676b 120%);\n  box-shadow: 0 0 1.5vh 0 #00000093;\n}\n\n#app .manage-row.owner {\n  height: 11.5vh;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  padding: 0 2.87vh;\n}\n\n#app .manage-row.owner .manage-row__text {\n  font-size: 3.3vh;\n  margin-left: -0.1vh;\n  line-height: 3.5vh;\n}\n\n#app .manage-row.owner .manage-row__title,\n#app .manage-row.stat .manage-row__title {\n  font-family: TT Norms Pro;\n}\n\n#app .manage-row.owner .manage-row__title {\n  font-size: 1.5vh;\n}\n\n#app .manage-row.stat {\n  height: 9vh;\n  padding: 0 1.85vh;\n  align-items: center;\n}\n\n#app .manage-row.stat .manage-row__text {\n  font-size: 2.3vh;\n  color: #fff;\n  align-items: flex-end;\n}\n\n#app .manage-row__text-balance {\n  font-size: 1.9vh;\n  color: #ffffff73;\n  line-height: 1;\n}\n\n#app .manage-row__text-ruble {\n  filter: grayscale(1) brightness(1.5);\n  line-height: 1;\n}\n\n#app .manage-row.stat .stat-level {\n  width: 2.1vh;\n  height: 2.1vh;\n  background: #ffffff0b;\n  border: .1vh solid #99999925;\n  box-shadow: inset 0 0 3vh #ffffff1e;\n  border-radius: 50%;\n  font-size: 1.4vh;\n  color: #fff;\n  margin-right: .5vh;\n  align-items: center;\n}\n\n#app .manage-row.stat .manage-row__text:nth-child(2) {\n  line-height: 1;\n}\n\n#app .manage-row.stat .manage-row__col:nth-child(3) .manage-row__text {\n  margin-top: 1vh;\n  padding-right: .8vh;\n  justify-content: center;\n  align-items: flex-end;\n  line-height: 2vh;\n}\n\n#app .manage-row.stat .manage-row__col:nth-child(3) span {\n  font-weight: 400;\n  font-family: TT Norms Pro;\n  font-size: 1.3vh;\n  color: #ffffff99;\n}\n\n#app .manage-card {\n  padding: 1vh 2vh;\n}\n\n#app .manage-card__text {\n  color: #d5d5d5;\n  font-family: TT Norms Pro;\n}\n\n#app .manage-card__stat .selected,\n#app .manage-card__stat .card {\n  background: #ffffff0b;\n  border: .1vh solid #99999925;\n  box-shadow: inset 0 0 3vh #ffffff1e;\n  color: #fff;\n}\n\n#app .manage-item__text {\n  font-family: TT Norms Pro;\n}\n\n#app .manage-item__image img {\n  filter: grayscale(1) brightness(2);\n}\n\n\n/*----------\u0410\u0434\u043c\u0438\u043d \u043f\u0430\u043d\u0435\u043b\u044c----------*/\n#app .admin-menu__item.active,\n#app .admin-menu__item.active:hover {\n  background: #fff !important\n}\n\n#app .admin-menu__item.active .text,\n#app .admin-menu__item.active:hover .text {\n  color: #000 !important\n}\n\n#app .admin-bottom__tabs .tab.active,\nbody .admin-bottom__tabs .tab:hover {\n  background: #fff !important;\n  color: #000\n}\n\n#app .admin-menu__item.active svg,\n#app .admin-menu__item.active:hover img,\n#app .admin-menu__item.active:hover svg .admin-menu__item.active img {\n  fill: #000 !important\n}\n\n#app .admin-bottom__data .data-name .id {\n  background: #222;\n  color: #fff\n}\n\n#app .admin-info__head .data-meta {\n  color: silver\n}\n\nbody #app .admin-panel {\n  background: linear-gradient(179deg, #00000080 -33.33%, #00000080 143.46%), linear-gradient(246.14deg, rgba(73, 73, 73, 0.4) -3.63%, rgba(39, 39, 39, 0.4) 91.09%) !important;\n}\n\n#app .stall .case__info, #app .stall .units-time__title, #app .stall .units-time__unit, #app .stall .faction-visible__title, #app .stall .units-time__unit-sign {\n  color: #fff !important;\n  font-family: Gilroy;\n}\n\n#app .stall__good-data .data .timer, #app .stall__good-data .data .faction-visible_hidden {\n  background: #4545451a;\n}\n\n#app .stall__good-data .data .faction-visible__icon {\n\tfilter: brightness(0) saturate(100%) invert(100%);\n  -webkit-filter: brightness(0) saturate(100%) invert(100%);\n}\n\n#app .stall__good-data .data .timer, #app .stall__good-data .data .faction-visible_hidden {\n  background: #ffffff0d;\n}\n/* ==================== \u0414\u0438\u0430\u043b\u043e\u0433\u0438 SA-MP \u043d\u0430 Hassle 2.1.6.8+ (\u0438\u0437 SAMP STYLE GTA) ==================== */\n/* \u0422\u043e\u0442 \u0436\u0435 \u0432\u0438\u0434 SA-MP \u043d\u0430 \u043d\u043e\u0432\u043e\u0439 \u0440\u0430\u0437\u043c\u0435\u0442\u043a\u0435 \u0438\u0433\u0440\u044b: .window \u2014 \u0441\u0430\u043c\u0430 \u043f\u043b\u0430\u0448\u043a\u0430 (.dialog-surface), \u0448\u0430\u043f\u043a\u0430 .dialog__header,\n   \u0442\u0435\u043b\u043e .dialog__body (\u0443 \u0441\u043f\u0438\u0441\u043a\u0430 \u2014 .window-list__container \u0441 \u0442\u0435\u043c\u0438 \u0436\u0435 \u043f\u043e\u043b\u043e\u0441\u0430\u043c\u0438 1.6vh \u0441\u043f\u0440\u0430\u0432\u0430 \u0438 \u0441\u043d\u0438\u0437\u0443 \u043f\u043e\u0434 \u043f\u0440\u043e\u043a\u0440\u0443\u0442\u043a\u0443),\n   \u043a\u043d\u043e\u043f\u043a\u0438 \u2014 MainButton \u0432 .dialog-actions, \u043b\u0438\u0441\u0442\u0430\u043d\u0438\u0435 \u2014 .pagination. Radmir \u2014 \u043d\u0430 \u0441\u0442\u0430\u0440\u043e\u0439 \u0440\u0430\u0437\u043c\u0435\u0442\u043a\u0435, \u043f\u0440\u0430\u0432\u0438\u043b\u0430 \u0432\u044b\u0448\u0435 */\nbody #app .window.dialog-surface {\n  align-items: stretch;\n  padding: 0;\n}\n\nbody #app .window .dialog-surface__decor,\nbody #app .window .dialog-actions__hotkeys,\nbody #app .window .dialog-title__icon {\n  display: none;\n}\n\nbody #app .window .dialog__section_offset {\n  margin-top: 0;\n}\n\nbody #app .window[data-samp-notitle] .dialog__header {\n  display: none;\n}\n\nbody #app .window .dialog__header {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  height: 3vh;\n  padding: 0 0.7vh;\n  background: rgba(0, 0, 0, 0.6);\n}\n\nbody #app .window .dialog__title {\n  max-width: none;\n}\n\nbody #app .window .dialog-title__text {\n  height: auto;\n  padding: 0;\n  background: none;\n  line-height: 3vh;\n}\n\nbody #app .window .dialog__body {\n  display: flex;\n  flex-direction: column;\n  padding: 0.6vh 1.6vh 0.8vh;\n}\n\nbody #app .window[data-samp=\"list\"] .dialog__body,\nbody #app .window[data-samp=\"tablist\"] .dialog__body {\n  padding: 0.6vh 2.2vh 0.8vh 0.6vh;\n}\n\n/* \u0420\u0430\u043c\u043a\u0430 \u0441\u043f\u0438\u0441\u043a\u0430 \u2014 \u043a\u0430\u043a \u0443 \u0441\u0442\u0430\u0440\u043e\u0433\u043e .window__content-container (\u0441\u043c. \u00ab\u0421\u043f\u0438\u0441\u043e\u043a: \u0440\u0430\u043c\u043a\u0430 \u0441\u043e \u0441\u043a\u043e\u0441\u043e\u043c \u0438 \u0441\u0442\u0440\u043e\u043a\u0438\u00bb) */\nbody #app .window[data-samp=\"list\"] .window-list__container,\nbody #app .window[data-samp=\"tablist\"] .window-list__container {\n  position: relative;\n  margin: 0 -1.6vh -1.6vh 0;\n  background: none;\n}\n\nbody #app .window[data-samp=\"list\"] .window-list__container::before,\nbody #app .window[data-samp=\"tablist\"] .window-list__container::before,\nbody #app .window[data-samp=\"list\"] .window-list__container::after,\nbody #app .window[data-samp=\"tablist\"] .window-list__container::after {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 0;\n  bottom: 1.6vh;\n  box-sizing: border-box;\n  pointer-events: none;\n}\n\nbody #app .window[data-samp=\"list\"] .window-list__container::before,\nbody #app .window[data-samp=\"tablist\"] .window-list__container::before {\n  background: #000;\n  box-shadow: inset -1.6vh 0 0 0 #000, inset -1.693vh 0 0 0 #a5a6a6, inset -1.786vh 0 0 0 #575857;\n}\n\nbody #app .window[data-samp=\"list\"] .window-list__container::after,\nbody #app .window[data-samp=\"tablist\"] .window-list__container::after {\n  border: 0.093vh solid #c5c5c4;\n  border-radius: 0.185vh;\n  box-shadow: inset 0 0 0 0.093vh #575857;\n  z-index: 2;\n}\n\nbody #app .window[data-samp=\"list\"] .window-table,\nbody #app .window[data-samp=\"tablist\"] .window-table {\n  padding: 0.28vh 0;\n}\n\n/* \u0421\u0442\u0440\u043e\u043a\u0438: \u0443 \u0438\u0433\u0440\u044b \u0441\u0432\u043e\u0438 \u043b\u0438\u043d\u0438\u0438-\u043f\u0441\u0435\u0432\u0434\u043e\u044d\u043b\u0435\u043c\u0435\u043d\u0442\u044b, \u0440\u0430\u043c\u043a\u0430, \u0442\u0435\u043d\u044c \u0438 \u0448\u0440\u0438\u0444\u0442 \u2014 \u0432 SA-MP \u0438\u0445 \u043d\u0435\u0442 */\nbody #app .window .window-table__item::before,\nbody #app .window .window-table__item::after {\n  display: none;\n}\n\nbody #app .window .window-table__item,\nbody #app .window .window-table__item:hover,\nbody #app .window .window-table__item:active {\n  opacity: 1;\n  text-shadow: 0.093vh 0.093vh 0 #000;\n}\n\nbody #app .window .window-table__head {\n  margin: 0;\n  border: 0;\n  background: none;\n}\n\n/* \u041a\u043d\u043e\u043f\u043a\u0438 \u2014 \u00ab\u0442\u0430\u0431\u043b\u0435\u0442\u043a\u0438\u00bb \u043f\u043e \u0446\u0435\u043d\u0442\u0440\u0443 */\nbody #app .window .dialog__actions {\n  margin-top: 1vh;\n}\n\nbody #app .window[data-samp=\"msgbox\"] .dialog__actions,\nbody #app .window[data-samp=\"input\"] .dialog__actions,\nbody #app .window[data-samp=\"image\"] .dialog__actions {\n  margin-top: 1.6vh;\n}\n\nbody #app .window .dialog-actions {\n  display: flex;\n  flex-direction: row;\n  justify-content: center;\n  align-items: flex-start;\n  /* Gameface \u0441\u0447\u0438\u0442\u0430\u0435\u0442 \u0432\u0441\u0451 border-box: \u043e\u0442\u0441\u0442\u0443\u043f \u043f\u043e\u0434 \u043a\u043d\u043e\u043f\u043a\u0430\u043c\u0438 \u0432\u0445\u043e\u0434\u0438\u0442 \u0432 \u0432\u044b\u0441\u043e\u0442\u0443 */\n  height: 4.2vh;\n  padding: 0 0 1.2vh;\n  box-sizing: border-box;\n}\n\nbody #app .window .dialog-actions__button,\nbody #app .window .dialog-actions__button_offset {\n  flex: 0 0 auto;\n  height: 3vh;\n  margin: 0 1.7vh;\n  border-radius: 1.5vh;\n  box-shadow: none;\n}\n\nbody #app .window .dialog-actions__button .widget-wrapper__borders,\nbody #app .window .dialog-actions__button .widget-wrapper__light,\nbody #app .window .dialog-actions__button .hover-wrapper__lignt-container,\nbody #app .window .dialog-actions__button .main-button__shadow,\nbody #app .window .dialog-actions__button .main-button__light {\n  display: none;\n}\n\nbody #app .window .dialog-actions__button .main-button__component {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 3vh;\n  min-width: 11vh;\n  padding: 0 1.6vh;\n  border: 0.185vh solid #b9bcbd;\n  border-radius: 1.5vh !important;\n  background: #000 !important;\n  box-shadow: inset 0 0 0 0.093vh #4a4d4e;\n  font-family: \"SAMP Arimo\", \"Open Sans\" !important;\n  font-size: 1.667vh;\n  font-weight: 700;\n  font-style: normal;\n  line-height: 1;\n  letter-spacing: 0;\n  white-space: nowrap;\n  text-transform: none;\n  text-shadow: 0.093vh 0.093vh 0 #000;\n  color: #c8c8c8;\n}\n\nbody #app .window .dialog-actions__button .main-button__content {\n  padding: 0;\n}\n\nbody #app .window .dialog-actions__button .main-button__text {\n  font-family: \"SAMP Arimo\", \"Open Sans\" !important;\n  font-style: normal;\n  text-transform: none;\n  text-shadow: 0.093vh 0.093vh 0 #000;\n}\n\nbody #app .window .dialog-actions__button.main-button_disabled .main-button__component {\n  opacity: 0.35;\n}\n\n/* \u041b\u0438\u0441\u0442\u0430\u043d\u0438\u0435: \u0432\u0438\u0434\u043d\u0430 \u0442\u043e\u043b\u044c\u043a\u043e \u043d\u0430\u0434\u043f\u0438\u0441\u044c-\u00ab\u0442\u0430\u0431\u043b\u0435\u0442\u043a\u0430\u00bb, \u043a\u043b\u0430\u0432\u0438\u0448\u0430 \u0438\u0433\u0440\u044b \u2014 \u043f\u0440\u043e\u0437\u0440\u0430\u0447\u043d\u044b\u0439 \u0441\u043b\u043e\u0439 \u043f\u043e\u0432\u0435\u0440\u0445 \u043d\u0435\u0451 */\nbody #app .window .pagination {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;\n  height: 2.6vh;\n  margin: 0.6vh 0 0;\n  padding: 0;\n}\n\nbody #app .window .pagination__button {\n  position: relative;\n  display: flex;\n  flex-direction: row;\n  height: 2.6vh;\n  margin: 0;\n}\n\nbody #app .window .pagination__button .controls-button {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 100%;\n  height: 100%;\n  z-index: 1;\n  opacity: 0;\n}\n\nbody #app .window .pagination__button-text {\n  margin: 0;\n}\n\nbody #app .window .pagination__button:hover .pagination__button-text {\n  border-color: #81181c;\n  color: #fff;\n}\n\nbody #app .window .pagination__button:active .pagination__button-text {\n  background: #1c1c1c !important;\n}\n\n/* \u041f\u043e\u044f\u0432\u043b\u0435\u043d\u0438\u0435 \u0438 \u0438\u0441\u0447\u0435\u0437\u043d\u043e\u0432\u0435\u043d\u0438\u0435 \u2014 \u0441\u0440\u0430\u0437\u0443, \u043a\u0430\u043a \u0432 SA-MP (\u0443 \u0438\u0433\u0440\u044b \u0437\u0434\u0435\u0441\u044c \u043f\u0435\u0440\u0435\u0445\u043e\u0434 dialog-window) */\nbody #app .interface--dialog.dialog-window-enter-active,\nbody #app .interface--dialog.dialog-window-leave-active {\n  transition: none !important;\n}\n\nbody #app .interface--dialog.dialog-window-enter-from,\nbody #app .interface--dialog.dialog-window-leave-to {\n  opacity: 1 !important;\n  transform: none !important;\n}\n\n@font-face{font-family:\"SAMP Arimo\";src:url(Nelacoste-mods/font/SAMPArimo-Regular.ttf) format(\"truetype\");font-weight:400;font-style:normal}\n@font-face{font-family:\"SAMP Arimo\";src:url(Nelacoste-mods/font/SAMPArimo-Bold.ttf) format(\"truetype\");font-weight:700;font-style:normal}\n@font-face{font-family:BankGothic;src:url(Nelacoste-mods/font/BankGothicRUSSMedium.ttf) format(\"truetype\")}\n@font-face{font-family:PricedownRus;src:url(Nelacoste-mods/font/PricedownRus.ttf) format(\"truetype\")}\n";
  const CSS = "\nbody {\n  font-family: var(--font-famaly-all);\n}\n\n.nelacoste-mods-prev-mn {\n  pointer-events: none; \n  width: 11vh;\n  height: 3vh;\n  margin-left: 2vh;\n}\n\n#app .hud-radmir-radar {\n  overflow: hidden;\n  width: 23vh;\n  height: 23vh;\n  left: 6vh;\n  bottom: 5vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transform: scale3d(0.9, 0.9, 1);\n  transform-origin: 0% 100% 0px;\n}\n#app .hud-radmir-radar__radar,\n#app .hud-hassle-map,\n#app .hud-hassle-map .map-mask {\n  border-radius: 0;\n}\n#app .hud-radmir-radar__radar > img,\n#app .hud-hassle-map > img {\n  display: none;\n}\n#app .hud-hassle-map .map-mask {\nheight: 155% !important;\nwidth: 155% !important;\n}\n#app .hud-radmir-wanted {\ndisplay: none;\n}\n\n@font-face {\nfont-family: GothamPro;\nsrc: url(Nelacoste-mods/font/GothamPro-Black.ttf) format(\"truetype\");\nfont-weight: 900;\nfont-style: normal;\n}\n@font-face {\nfont-family: GothamPro;\nsrc: url(Nelacoste-mods/font/GothamPro-BlackItalic.ttf) format(\"truetype\");\nfont-weight: 900;\nfont-style: italic;\n}\n@font-face {\nfont-family: GothamPro;\nsrc: url(Nelacoste-mods/font/GothamPro-Bold.ttf) format(\"truetype\");\nfont-weight: 700;\nfont-style: normal;\n}\n@font-face {\nfont-family: GothamPro;\nsrc: url(Nelacoste-mods/font/GothamPro-Medium.ttf) format(\"truetype\");\nfont-weight: 500;\nfont-style: normal;\n}\n@font-face {\nfont-family: GothamPro;\nsrc: url(Nelacoste-mods/font/GothamPro.ttf) format(\"truetype\");\nfont-weight: 400;\nfont-style: normal;\n}\n@font-face {\nfont-family: GothamPro;\nsrc: url(Nelacoste-mods/font/GothamPro-Light.ttf) format(\"truetype\");\nfont-weight: 300;\nfont-style: normal;\n}\n@font-face {\nfont-family: GothamPro;\nsrc: url(Nelacoste-mods/font/GothamPro-LightItalic.ttf) format(\"truetype\");\nfont-weight: 300;\nfont-style: italic;\n}\n@font-face {\nfont-family: ALSRubl;\nsrc: url(Nelacoste-mods/font/ALSRubl.ttf) format(\"truetype\");\nfont-weight: 400;\nfont-style: normal;\n}\n@font-face {\n  font-family: SAfonts;\n  font-weight: 600;\n  font-style: normal;\n  src: url(Nelacoste-mods/font/SAfonts-Regular.ttf) format(\"truetype\");\n}\n@font-face {\n  font-family: \"BankGothic\";\n  font-weight: 500;\n  font-style: normal;\n  src: url(Nelacoste-mods/font/BankGothicRUSSMedium.ttf) format(\"truetype\");\n}\n@font-face {\n  font-family: \"PricedownRus\";\n  font-weight: normal;\n  font-style: normal;\n  src: url(Nelacoste-mods/font/PricedownRus.ttf) format(\"truetype\");\n}\n\n:root {\n--bg: #000;\n  --bg-20: #00000033;\n  --bg-40: #00000066;\n  --bg-50: #00000080;\n  --bg-60: #00000099;\n  --bg-80: #000000cc;\n  \n--color: #fff;\n  --color-10: #ffffff1a;\n  --color-30: #ffffff4d;\n\n--font-famaly-all: GothamPro, \"Open Sans\";\n\n--add-bg: #000000cc;\n--add-bg-2: black;\n--progress-bg: black;\n--item-select-active: #85171a;\n--item-color-shadow: #85171a99;\n--color-buttom-active: #00800066;\n--color-buttom-hover: #0080001a;\n--border-container: 0.1852vh solid #fff;\n--border-container-active: 0.1852vh solid #85171a;\n--border-seriy: 0.3704vh solid #797778;\n--border-bottom-white: 0.4630vh solid #ffffff1a;\n--add-text: white;\n}\n\n.nelacoste-mods-hud {  \n  width: 100vw;\n  height: 100vh;\n  pointer-events: none;\n  z-index: -1;\n}\n.nelacoste-mods-hud-base {\n  transform-origin: top right;\n  position: absolute;\n  right: 0;\n  top: 0;\n}\n\n.nelacoste-mods-hud__radar-border {\n  position: absolute;\n  transform-origin: bottom left;\n  left: 4.8vh;\n  bottom: 3.8vh;\n}\n.nelacoste-mods-radar__images {\n  width: 23.1vh;\n  height: 23.1vh;\n}\n\n.nelacoste-mods-hud__green-zone {\n  position: absolute;\n  transform-origin: bottom right;\n  right: 8vh ;\n  bottom: 5vh;\n  transition: all .35s ease;\n  z-index: -1;\n}\n.nelacoste-mods-green-zone__image {\n  width: 11.3889vh;\n  height: 4.8148vh;\n}\n\n.nelacoste-mods-hud__logo {\n  position: absolute;\n  top: 1vh;\n  right: 4.7222vh;\n  transform-origin: top right;\n}\n.nelacoste-mods-logo__bonus {\n  background-color: #000;\n  right: -1.2963vh;\n  \n  top: 3.7037vh;\n  font-style: normal;\n  width: 2.9630vh;\n  height: 2.9630vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.4815vh;\n  color: #fff;\n  font-weight: 700;\n  position: absolute;\n  border-radius: 50%;\n  font-weight: 900;\n}\n.nelacoste-mods-logo__image {\n\n  background-size: contain;\n  background-repeat: no-repeat;\n  background-position: right;  \n  width: 20.9259vh;\n  height: 5.5556vh;\n}\n\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"1\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/1.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"2\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/2.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"3\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/3.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"4\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/4.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"5\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/5.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"6\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/6.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"7\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/7.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"8\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/8.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"9\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/9.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"10\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/10.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"11\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/11.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"12\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/12.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"13\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/13.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"14\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/14.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"15\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/15.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"16\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/16.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"17\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/17.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"18\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/18.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"19\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/19.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"20\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/20.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"21\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/21.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"22\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/22.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"23\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/23.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"24\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/24.png);\n}\n.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server=\"25\"] {\n  background-image: url(Nelacoste-mods/img/logo-1/25.png);\n}\n\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"1\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/1.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"2\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/2.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"3\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/3.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"4\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/4.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"5\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/5.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"6\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/6.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"7\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/7.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"8\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/8.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"9\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/9.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"10\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/10.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"11\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/11.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"12\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/12.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"13\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/13.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"14\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/14.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"15\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/15.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"16\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/16.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"17\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/17.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"18\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/18.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"19\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/19.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"20\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/20.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"21\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/21.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"22\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/22.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"23\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/23.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"24\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/24.png);\n}\n.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server=\"25\"] {\n  background-image: url(Nelacoste-mods/img/logo-2/25.png);\n}.nelacoste-mods-hud__weapon {\n  position: absolute;\n  top: 4.5370vh;\n  right: 26.6667vh;\n  \n}\n.nelacoste-mods-weapon__icon {\n\n  height: 12.8704vh;\n  width: 12.8704vh;\n}\n.nelacoste-mods-weapon__ammo {\n  position: absolute;\n  right: -2.5926vh;\n  top: 10.0000vh;\n  color: #c8e0fa;\n  width: 18.5185vh;\n  text-align: center;\n  display: flex;\n  flex-direction: row;\n  align-items: flex-end;\n  justify-content: center;\n  \n}\n.nelacoste-mods-weapon__ammo #nelacoste-mods-ammo__in-clip,\n.nelacoste-mods-weapon__ammo #nelacoste-mods-ammo__total {\n  font-family: GothamPro;\n  font-weight: 900;\n  font-size: 2.3148vh;\n  text-shadow: 0 -0.1852vh 0 #000000, 0 -0.1852vh 0 #000000, 0 0.1852vh 0 #000000,\n    0 0.1852vh 0 #000000, -0.1852vh 0 0 #000000, 0.1852vh 0 0 #000000, -0.1852vh 0 0 #000000,\n    0.1852vh 0 0 #000000, -0.0926vh -0.1852vh 0 #000000, 0.0926vh -0.1852vh 0 #000000, -0.0926vh 0.1852vh 0 #000000,\n    0.0926vh 0.1852vh 0 #000000, -0.1852vh -0.0926vh 0 #000000, 0.1852vh -0.0926vh 0 #000000,\n    -0.1852vh 0.0926vh 0 #000000, 0.1852vh 0.0926vh 0 #000000, -0.1852vh -0.1852vh 0 #000000,\n    0.1852vh -0.1852vh 0 #000000, -0.1852vh 0.1852vh 0 #000000, 0.1852vh 0.1852vh 0 #000000,\n    -0.1852vh -0.1852vh 0 #000000, 0.1852vh -0.1852vh 0 #000000, -0.1852vh 0.1852vh 0 #000000, 0.1852vh 0.1852vh 0 #000;\n}\n.nelacoste-mods-weapon__ammo #nelacoste-mods-ammo__total::before {\n  content: \"-\";\n  margin-right: 0.3704vh;\n}\n\n.nelacoste-mods-hud__wanted {\n  position: absolute;\n  right: 8.7037vh;\n  top: 22.6852vh;\n}\n.nelacoste-mods-wanted__row {\n  display: flex;\n  flex-direction: row;\n}\n.nelacoste-mods-wanted__row > img {\n  width: 5.0926vh;\n  height: 5.0926vh;\n}\n.nelacoste-mods-hud__wanted--always-show .nelacoste-mods-wanted__inactive {\n  opacity: 0;\n}\n\n.nelacoste-mods-hud__cash {\n  position: absolute;\n  right: 8.8889vh;\n  top: 16.0185vh;\n  transform: scale(1, 0.85);\n  display: inline-flex;\n  align-items: center;\n}\n.nelacoste-mods-hud__cash #nelacoste-mods-cash__value::before {\n  position: absolute;\n  content: \"j\";\n  font-family: \"ALSRubl\";\n  left: -3.8889vh;\n  z-index: -1;\n  margin-top: 0.2778vh;\n  color: #36662c;\n  text-shadow: 0 -0.4630vh 0 #000300, 0 -0.4630vh 0 #000300, 0 0.4630vh 0 #000300,\n    0 0.4630vh 0 #000300, -0.4630vh 0 0 #000300, 0.4630vh 0 0 #000300, -0.4630vh 0 0 #000300,\n    0.4630vh 0 0 #000300, -0.0926vh -0.4630vh 0 #000300, 0.0926vh -0.4630vh 0 #000300, -0.0926vh 0.4630vh 0 #000300,\n    0.0926vh 0.4630vh 0 #000300, -0.4630vh -0.0926vh 0 #000300, 0.4630vh -0.0926vh 0 #000300,\n    -0.4630vh 0.0926vh 0 #000300, 0.4630vh 0.0926vh 0 #000300, -0.1852vh -0.4630vh 0 #000300,\n    0.1852vh -0.4630vh 0 #000300, -0.1852vh 0.4630vh 0 #000300, 0.1852vh 0.4630vh 0 #000300,\n    -0.4630vh -0.1852vh 0 #000300, 0.4630vh -0.1852vh 0 #000300, -0.4630vh 0.1852vh 0 #000300,\n    0.4630vh 0.1852vh 0 #000300, -0.2778vh -0.4630vh 0 #000300, 0.2778vh -0.4630vh 0 #000300,\n    -0.2778vh 0.4630vh 0 #000300, 0.2778vh 0.4630vh 0 #000300, -0.4630vh -0.2778vh 0 #000300,\n    0.4630vh -0.2778vh 0 #000300, -0.4630vh 0.2778vh 0 #000300, 0.4630vh 0.2778vh 0 #000300,\n    -0.3704vh -0.4630vh 0 #000300, 0.3704vh -0.4630vh 0 #000300, -0.3704vh 0.4630vh 0 #000300,\n    0.3704vh 0.4630vh 0 #000300, -0.4630vh -0.3704vh 0 #000300, 0.4630vh -0.3704vh 0 #000300,\n    -0.4630vh 0.3704vh 0 #000300, 0.4630vh 0.3704vh 0 #000300, -0.4630vh -0.4630vh 0 #000300,\n    0.4630vh -0.4630vh 0 #000300, -0.4630vh 0.4630vh 0 #000300, 0.4630vh 0.4630vh 0 #000300,\n    -0.4630vh -0.4630vh 0 #000300, 0.4630vh -0.4630vh 0 #000300, -0.4630vh 0.4630vh 0 #000300,\n    0.4630vh 0.4630vh 0 #000300;\n  font-size: 5.0926vh;\n}\n.nelacoste-mods-hud__cash #nelacoste-mods-cash__value {\n  font-weight: 900;\n  display: inline-block;\n  letter-spacing: 0.2778vh;\n  font-family: SAfonts;\n  font-style: normal;\n  color: #36662c;\n  font-size: 7.5000vh;\n  text-shadow: 0 -0.4630vh 0 #000300, 0 -0.4630vh 0 #000300, 0 0.4630vh 0 #000300,\n    0 0.4630vh 0 #000300, -0.4630vh 0 0 #000300, 0.4630vh 0 0 #000300, -0.4630vh 0 0 #000300,\n    0.4630vh 0 0 #000300, -0.0926vh -0.4630vh 0 #000300, 0.0926vh -0.4630vh 0 #000300, -0.0926vh 0.4630vh 0 #000300,\n    0.0926vh 0.4630vh 0 #000300, -0.4630vh -0.0926vh 0 #000300, 0.4630vh -0.0926vh 0 #000300,\n    -0.4630vh 0.0926vh 0 #000300, 0.4630vh 0.0926vh 0 #000300, -0.1852vh -0.4630vh 0 #000300,\n    0.1852vh -0.4630vh 0 #000300, -0.1852vh 0.4630vh 0 #000300, 0.1852vh 0.4630vh 0 #000300,\n    -0.4630vh -0.1852vh 0 #000300, 0.4630vh -0.1852vh 0 #000300, -0.4630vh 0.1852vh 0 #000300,\n    0.4630vh 0.1852vh 0 #000300, -0.2778vh -0.4630vh 0 #000300, 0.2778vh -0.4630vh 0 #000300,\n    -0.2778vh 0.4630vh 0 #000300, 0.2778vh 0.4630vh 0 #000300, -0.4630vh -0.2778vh 0 #000300,\n    0.4630vh -0.2778vh 0 #000300, -0.4630vh 0.2778vh 0 #000300, 0.4630vh 0.2778vh 0 #000300,\n    -0.3704vh -0.4630vh 0 #000300, 0.3704vh -0.4630vh 0 #000300, -0.3704vh 0.4630vh 0 #000300,\n    0.3704vh 0.4630vh 0 #000300, -0.4630vh -0.3704vh 0 #000300, 0.4630vh -0.3704vh 0 #000300,\n    -0.4630vh 0.3704vh 0 #000300, 0.4630vh 0.3704vh 0 #000300, -0.4630vh -0.4630vh 0 #000300,\n    0.4630vh -0.4630vh 0 #000300, -0.4630vh 0.4630vh 0 #000300, 0.4630vh 0.4630vh 0 #000300,\n    -0.4630vh -0.4630vh 0 #000300, 0.4630vh -0.4630vh 0 #000300, -0.4630vh 0.4630vh 0 #000300,\n    0.4630vh 0.4630vh 0 #000300;\n}\n.nelacoste-mods-hud__cash #nelacoste-mods-cash__value {\n  font-family: SAfonts !important;\n}\n\n.nelacoste-mods-hud__params {\n  display: flex;\n  flex-direction: column;\n  position: absolute;\n  right: 9.3519vh;\n  width: 16.2037vh;\n  top: 7.3148vh;\n  justify-content: flex-end;\n  height: 9.1852vh;\n  padding-bottom: 0.7407vh;\n}\n.nelacoste-mods-param {\n  position: relative;\n  margin-top: 0.4630vh;\n  display: flex;\n  align-items: center;\n}\n.nelacoste-mods-param__progress {\n  flex-shrink: 0;\n  width: 16.2037vh;\n  height: 1.1111vh;\n  box-shadow: #000 0 0 0 0.4167vh;\n}\n.nelacoste-mods-progress__value {\n  height: 1.1111vh;\n}\n.show-values .nelacoste-mods-param__amount {\n  opacity: 1;\n}\n.nelacoste-mods-param__amount {\n  opacity: 0;\n  width: 4.6296vh;\n  color: #fff;\n  font-size: 1.6667vh;\n  font-weight: 500;\n  left: 0;\n  width: 100%;\n  position: absolute;\n  display: flex;\n  justify-content: center;\n  text-align: center;\n  text-shadow: 0 -0.1852vh 0 #000000, 0 -0.1852vh 0 #000000, 0 0.1852vh 0 #000000,\n    0 0.1852vh 0 #000000, -0.1852vh 0 0 #000000, 0.1852vh 0 0 #000000, -0.1852vh 0 0 #000000,\n    0.1852vh 0 0 #000000, -0.0926vh -0.1852vh 0 #000000, 0.0926vh -0.1852vh 0 #000000, -0.0926vh 0.1852vh 0 #000000,\n    0.0926vh 0.1852vh 0 #000000, -0.1852vh -0.0926vh 0 #000000, 0.1852vh -0.0926vh 0 #000000,\n    -0.1852vh 0.0926vh 0 #000000, 0.1852vh 0.0926vh 0 #000000, -0.1852vh -0.1852vh 0 #000000,\n    0.1852vh -0.1852vh 0 #000000, -0.1852vh 0.1852vh 0 #000000, 0.1852vh 0.1852vh 0 #000000,\n    -0.1852vh -0.1852vh 0 #000000, 0.1852vh -0.1852vh 0 #000000, -0.1852vh 0.1852vh 0 #000000,\n    0.1852vh 0.1852vh 0 #000000;\n}\n\n.nelacoste-mods-param__health .nelacoste-mods-param__progress {\n  background-color: #5a0c0e;\n}\n.nelacoste-mods-param__health .nelacoste-mods-progress__value {\n  width: 50%;\n  background-color: #b11a22;\n}\n\n.nelacoste-mods-param__hunger .nelacoste-mods-param__progress {\n  background-color: #5a2f10;\n}\n.nelacoste-mods-param__hunger .nelacoste-mods-progress__value {\n  width: 50%;\n  background-color: #ff872e;\n}\n\n.nelacoste-mods-param__armour .nelacoste-mods-param__progress {\n  background-color: #5e5e5e;\n}\n.nelacoste-mods-param__armour .nelacoste-mods-progress__value {\n  width: 50%;\n  background-color: #ffffff;\n}\n\n.nelacoste-mods-param__breath {\n  position: absolute;\n  top: 30vh;\n}\n.nelacoste-mods-param__breath .nelacoste-mods-param__progress {\n  background-color: #3c6893;\n}\n.nelacoste-mods-param__breath .nelacoste-mods-progress__value {\n  background-color: #9fcfff;\n}\n\n.nelacoste-mods-param__freeze .nelacoste-mods-param__progress {\n  background-color: #1f4f5a;\n}\n.nelacoste-mods-param__freeze .nelacoste-mods-progress__value {\n  background-color: #97ebff;\n}\n\n.nelacoste-mods-speedometer {\n  position: absolute;\n  right: 0;\n  bottom: 4vh;\n  display: flex;\n  transform-origin: center right;\n  transition: all .35s ease;\n  color: white;\n  font-family: GothamPro, sans-serif;\n  z-index: -1;\n}\n\n.nelacoste-mods-speedometer-bg {\n  width: 38.7037vh;\n  height: 13.8889vh;\n  position: absolute;\n  z-index: -1;\n  display: flex;\n}\n.nelacoste-mods-digit-big {\n  width: 1.2037vh;\n  height: 1.2963vh;\n}\n.nelacoste-mods-digit-small {\n  width: 0.9259vh;\n  height: 0.9259vh;\n}\n.nelacoste-mods-digit-small.nelacoste-mods-digit-1 {\n  width: 0.3704vh;\n  height: 0.9259vh;\n}\n.nelacoste-mods-digit-big.nelacoste-mods-digit-1 {\n  width: 0.5556vh;\n  height: 1.2963vh;\n}\n.nelacoste-mods-digit-big.nelacoste-mods-digit-3 {\n  width: 1.1111vh;\n  height: 1.2963vh;\n}\n.nelacoste-mods-digit-big.nelacoste-mods-digit-4 {\n  width: 1.2963vh;\n  height: 1.2963vh;\n}\n.nelacoste-mods-digit-big.nelacoste-mods-digit-6 {\n  width: 1.2963vh;\n  height: 1.2963vh;\n}\n@keyframes turn {\n  0% {\n    opacity: 0.5;\n  }\n\n  to {\n    opacity: 1;\n  }\n}\n@keyframes speed {\n  0% {\n    opacity: 0;\n  }\n\n  100% {\n    opacity: 1;\n  }\n}\n\n.nelacoste-mods-speedometer__turns {\n  display: flex;\n  position: relative;\n  top: 5.8333vh;\n  left: -6.4815vh;\n  display: none;\n}\n.nelacoste-mods-speedometer__turns > div {\n  width: 3.2407vh;\n  height: 1.8519vh;\n  mask-image: url(Nelacoste-mods/img/speed/turn.svg);\n  mask-size: contain;\n  background-color: #c47521;\n  opacity: 0.5;\n}\n.nelacoste-mods-speedometer-turn__right {\n  transform: rotate(180deg);\n}\n.nelacoste-mods-speedometer-turn--active {\n  animation: turn 0.4s linear 0s infinite alternate;\n}\n\n.nelacoste-mods-speedometer-speed__arrow {\n  transform: scale(-1);\n  height: 13.8889vh;\n  width: 13.8889vh;\n}\n.nelacoste-mods-speedometer-speed__data {\n  position: relative;\n  text-align: center;\n  bottom: 8.3333vh;\n}\n\n.nelacoste-mods-speedometer__params {\n  display: flex;\n  justify-content: space-around;\n  position: relative;\n  top: 9.5370vh;\n  left: -13.4259vh;\n  width: 15.2778vh;\n}\n\n.nelacoste-mods-speedometer__params > div {\n  width: 2.9630vh;\n  height: 2.9630vh;\n  mask-size: contain;\n  background-color: #c83f3c;\n}\n.nelacoste-mods-speedometer__params > div.nelacoste-mods-spedometer-param--active {\n  background-color: #69bd2c;\n}\n\n.nelacoste-mods-spedometer-param__key {\n  mask-image: url(Nelacoste-mods/img/speed/engine_icon.png);\n}\n\n.nelacoste-mods-spedometer-param__doors {\n  mask-image: url(Nelacoste-mods/img/speed/door_icon.png);\n}\n\n.nelacoste-mods-spedometer-param__rem {\n  mask-image: url(Nelacoste-mods/img/speed/belt_icon.png);\n}\n\n.nelacoste-mods-spedometer-param__lights {\n  mask-image: url(Nelacoste-mods/img/speed/light_icon.png);\n}\n\n.nelacoste-mods-speedometer__progress-bar {\n  position: absolute;\n  bottom: 61.1111vh;\n  left: 3.7037vh;\n}\n.nelacoste-mods-speedometer__damage,\n.nelacoste-mods-speedometer__wash {\n  background-color: #00000080;\n  width: 30.0926vh;\n  \n  margin-bottom: 0.5556vh;\n  \n  padding-left: 0.5556vh;\n}\n.nelacoste-mods-speedometer-damage__data,\n.nelacoste-mods-speedometer-wash__data {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.nelacoste-mods-speedometer-damage__icon,\n.nelacoste-mods-speedometer-wash__icon {\n  margin-right: 0.5556vh;\n}\n.nelacoste-mods-speedometer-wash__bar,\n.nelacoste-mods-speedometer-damage__bar {\n  width: 25.6481vh;\n  height: 1.7593vh;\n}\n.nelacoste-mods-wash-bar__value,\n.nelacoste-mods-damage-bar__value {\n  height: 1.7593vh;\n}\n\n.nelacoste-mods-speedometer-fuel__bar {\n  width: 10.6481vh;\n  height: 2.9630vh;\n  mask-image: url(Nelacoste-mods/img/speed/fuel_bar.png);\n  mask-size: contain;\n  mask-repeat: no-repeat;\n  \n  background-color: #252525;\n  position: absolute;\n  left: 4.4444vh;\n}\n\n.nelacoste-mods-fuel-bar__value {\n  \n  width: 19%;\n  height: 2.9630vh;\n}\n\n.nelacoste-mods-speedometer__fuel {\n  position: absolute;\n  left: 15.3704vh;\n  top: 5.3704vh;\n  width: 2.3148vh;\n}\n\n.nelacoste-mods-speedometer-fuel__data {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n\n.nelacoste-mods-speedometer-fuel__icon {\n  width: 1.5741vh;\n  height: 1.5741vh;\n  background-color: #dc5f18;\n  mask-image: url(Nelacoste-mods/img/speed/fuel_icon.png);\n  mask-size: contain;\n  margin-bottom: 0.3704vh;\n}\n\n.nelacoste-mods-speedometer-fuel__value {\n  display: flex;\n  align-items: center;\n}\n.nelacoste-mods-speedometer-fuel__value > img:first-child {\n  margin-right: 0.1852vh;\n}\n\n.nelacoste-mods-wash__icon {\n  width: 2.6852vh;\n  height: 1.8519vh;\n  margin: 0.4630vh 0.2778vh 0 0.2778vh;\n}\n.nelacoste-mods-speedometer-wash__bar {\n  background-color: #08474e99;\n}\n.nelacoste-mods-wash-bar__value {\n  width: 50%;\n  background-color: #1ea0aee6;\n}\n\n.nelacoste-mods-damage__icon {\n  width: 3.0556vh;\n  height: 2.1296vh;\n  margin: 0.1852vh 0.1852vh 0 0;\n  margin-top: 0.1852vh;\n}\n.nelacoste-mods-speedometer-damage__bar {\n  background-color: #5e5e5e;\n}\n.nelacoste-mods-speedometer-damage__bar {\n  background-color: #635e1199;\n}\n.nelacoste-mods-damage-bar__value {\n  width: 50%;\n  background-color: #c1b929e6;\n}\n\n.nelacoste-mods-speedometer__mileage {\n  height: 100%;\n  margin: 2.0370vh 0 0 1.2037vh;\n  display: flex;\n  align-items: flex-start;\n}\n.nelacoste-mods-speedometer-mileage__value {\n  display: flex;\n  width: 8.6111vh;\n  margin-right: 1.2963vh;\n}\n.nelacoste-mods-speedometer-mileage__value > img {\n  margin-right: 0.2778vh;\n}\n.nelacoste-mods-speedometer-mileage__value > img:last-child {\n  margin-right: 0;\n}\n\n.nelacoste-mods-speedometer__tachometer {\n  position: absolute;\n  width: 17.9630vh;\n  height: 11.5741vh;\n  background-image: url(Nelacoste-mods/img/speed/back-tachometer.png);\n  transform: scale(1.199);\n  bottom: 2.4074vh;\n  left: -12.6852vh;\n}\n.nelacoste-mods-tachometer__data {\n  position: relative;\n  text-align: center;\n  bottom: 7.4074vh;\n  width: 11.4815vh;\n  transform: scale(0.86); \n}\n.nelacoste-mods-tachometer__arrow {\n  transition: 200ms;\n  transform: rotate(180deg);\n}\n\n#app .scrollable-container_type_1 .scrollable-container__rail_y {\n  display: none;\n}\n#app .radmir-chat-input__input {\n  padding: 0 0.9259vh;\n  border-radius: 0.8333vh;\n  background-color: var(--add-bg-2);\n  border: 0.18vh solid #cdcdcd;\n}\n#app .radmir-chat-input__input input {\n  color: white !important;\n}\n#app .radmir-chat-input__input-lang {\n  padding: 0 0.4630vh 0.3704vh 0.4630vh;\n  color: white !important;\n  border-left: 0.18vh solid #cdcdcd;\n}\n#app .radmir-chat:before {\n  width: 70vw !important;\n  background: linear-gradient(148deg, #141414d1 10%, #14141400 50%) !important;\n}\n#app .radmir-chat-input__input {\n  padding: 0 0.93vh !important;\n}\n#app .radmir-chat_inactive {\n  opacity: 1 !important;\n}\n\n#app .vignette {\n  display: none;\n}\n\n#app .overlay-container {\n  display: none;\n}\n\n#app .container {\n  background: none;\n  background-color: var(--add-bg);\n  border-radius: 0;\n  \n}\n\n#app .window .modal-container-wrapper {\n  background: none;\n  background-color: #000000d9;\n  border-radius: 0;\n  border: none;\n  box-shadow: none;\n  padding: 0;\n  transform: scale(0.8);\n}\n#app .window .modal-container {\n  border: none;\n  padding: 0;\n  padding-bottom: 2.22vh;\n  border-radius: 0;\n}\n#app .window .modal__pattern-wrapper {\n  display: none;\n}\n#app .window .modal__title {\n  font-family:  var(--font-famaly-all) ;\n  font-style: normal;\n  text-transform: none;\n  \n  line-height: 2vh;\n  color: var(--add-text);\n  font-size: 2vh;\n  font-weight: 700;\n  background-color: #000;\n  padding: 1vh;\n}\n#app .window .window__subtitle {\n  font-family:  var(--font-famaly-all) ;\n  margin: 0 2.96vh;\n}\n#app .window .window__image {\n  border-radius: 0;\n}\n#app .window .scrollable-container__container {\n  mask-image: none !important;\n  width: auto;\n}\n#app .window .window__content-container {\n  min-width: 50vh;\n    padding-right: 0px;\n}\n#app .window .window__content {\n  min-width: initial !important;\n}\n#app .window[data-dialog-type=\"2\"] .window__content-container {\n  background-color: #000;\n  border: 0.1852vh solid #fff;\n  border-radius: 0.7407vh;\n  margin: 1.5741vh;\n}\n#app .window .window-table__item {  \n  background: none;\n  border: 0 !important;\n  border-radius: 0;\n  margin-top: 0;\n  height: 2.3148vh;\n  color: var(--color);\n  box-shadow: none;\n    min-height: 2.3148vh;\n    height: auto;\n    padding-left: 0.93vh;\n}\n#app .window-table__head {\n    padding-left: 0.93vh;\n    margin-left: 0.463vh;\n    margin-right: 0.463vh;\n}\n\n#app .window[data-dialog-type=\"2\"] .window-table__item {  \n  margin-left: 0.4630vh;\n  margin-right: 0.4630vh;\n}\n#app .window[data-dialog-type=\"2\"] .window-table__item:first-child {  \n  margin-top: 0.4630vh;\n}\n#app .window[data-dialog-type=\"2\"] .window-table__item:last-child {  \n  margin-bottom: 0.4630vh;\n}\n#app .window .window-table__item:hover {\n  background: #212121cc;\n}\n#app .window .window-table__item.selected {  \n  background-color: #85171a !important;\n  color: #fff !important; \n}\n#app .window .window-table__col {  \n  justify-content: flex-start;\n  padding: 0;  \n  \n  font-weight: 500;\n}\n#app .window .window-table__item.selected p {\n  color: #fff !important;\n}\n#app .window .window__buttons {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transform: scale(1.2);\n  width: auto;\n}\n#app .window .window__buttons .controls-button__container {\n  position: relative;\n}\n#app .window .window__buttons .controls-button {\n  position: absolute;\n  width: 100%;\n}\n#app .window .window__buttons .controls-button-shadow {\n  display: none;\n}\n#app .window .window__buttons .controls-button-background,\n#app .window .window__buttons .controls-button--text,\n#app .window .window__buttons .controls-button-icon {\n  opacity: 0 !important;\n}\n#app .window .window__buttons .controls-button__container-text {\n  background: #000;\n  color: white;\n  border-radius: 0.9259vh;\n  padding: 0.1vh 1.4vh 0.2vh;\n  line-height: 2.31vh;\n  font-weight: 500;\n  font-size: 1.11vh;\n  font-family:  var(--font-famaly-all) ;\n  border: 0.1852vh solid #fff;\n}\n#app .window .window__buttons .controls-button__container:hover .controls-button__container-text {\n  border: 0.1852vh solid #85171a;\n  transform: translate(0.2778vh, -0.2778vh);\n  background-color: #000 !important;\n  color: white !important;\n  box-shadow: none;\n}\n#app .window .window__buttons .controls-button__container_disabled {\n  pointer-events: none;\n}\n#app .window .window__buttons .controls-button__container_disabled .controls-button__container-text {\n  opacity: .25;\n}\n#app .window .window-input__text-wrapper,\n#app .window .window-input,\n#app .window .window-text__item,\n#app .window .window__paginate,\n#app .window .window__description {\n  padding-left: 2.96vh;\n  padding-right: 2.96vh;\n}\n#app .window .input-field {\n  border-radius: 1.2vh;\n  background-color: #2a2a2a;\n  border: 0.1852vh solid #464646;\n  box-shadow: none;\n}\n#app .window .input-field_hoverable:hover {  \n  background-color: #2a2a2a66\n}\n#app .window .input-field_focused,\n#app .window .input-field_hoverable:hover.input-field_focused  {\n  background-color: #000;\n  border: 0.1852vh solid #fff;\n}\n#app .window .input-field input,\n#app .window .input-field__placeholder {  \n  font-family:  var(--font-famaly-all);\n  font-weight: 500;\n}\n#app .window .input-field_focused input,\n#app .window .input-field_hoverable:hover.input-field_focuse input,\n#app .window .input-field_focused .input-field__placeholder,\n#app .window .input-field_hoverable:hover.input-field_focuse .input-field__placeholder {  \n  color: #fff;\n}\n\n#app .inventory {\n  background: none;\n  box-sizing: border-box;\n}\n#app .inventory__container {\n  justify-content: center;\n}\n#app .inventory-main,\n#app .inventory-extra__container,\n#app .inventory-action__modal {\n  background-image: radial-gradient(\n    88.63% 124.53% at 37.23% 28.18%,\n    #af713d 5.78%,\n    #573647 44.33%,\n    #332a46 65.83%\n  );\n  padding: 2vh;\n  border-radius: 1vh;\n  border: none;\n}\n#app .inventory-extra__container {\n  background: none;\n  background-color: #332a46;\n}\n#app .inventory-extra {\n  margin-bottom: 0;\n  margin-left: 1vh;\n}\n#app .inventory-main__before,\n#app .inventory-main__after {\n  display: none;\n}\n#app .inventory-container__box {\n  background-color: #0000004d;\n  border-radius: 1vh;\n}\n#app .inventory-container__slot {\n  background-color: #00000066;\n}\n#app .inventory-capacity {\n  background-color: #0000004d;\n}\n#app .inventory-container__slot,\n#app .inventory-capacity,\n#app .inventory-container__slot:before,\n#app .inventory-action__item__icon,\n#app .inventory-capacity__bar__fill,\n#app .inventory-wear__bar__fill {\n  border-radius: 1vh;\n}\n#app .inventory-player {\n  border: none;\n}\n#app .inventory-capacity,\n#app .inventory-action .inventory-item-value, \n#app .inventory-action .inventory-wear {\n  box-sizing: border-box;\n}\n#app .inventory-action .inventory-wear {\n  height: 4vh;\n}\n#app .inventory-capacity__bar,\n#app .inventory-wear__bar {\n  background-color: #f4f1e133;\n  border-radius: 1vh;\n  position: relative;\n  bottom: -0.5vh;\n}\n#app .inventory-extra__content {\n  padding-bottom: 0.833vw;\n}\n#app .inventory-container__slot:before {\n  background-image: linear-gradient(300deg, #ffc539cc, #ff7318cc);\n}\n#app .inventory-container__info__container {\n  border: none;\n  padding-top: 0.8vh;\n  border-radius: 1vh;\n  background-color: #00000099;\n}\n#app .inventory-action__modal {\n  background-image: none;\n  background-color: #00000099;\n}\n\n#app .inventory-item-value {\n  padding: 0 2vh;\n}\n\n#app .inventory-container__slot-image,\n#app .inventory-container__count {\n  z-index: 1;\n}\n\n.inventory-container__info__container-wrapper > div {\n  background-color: var(--bg-60);\n  border-radius: 1vh;\n  padding-top: 0.8vh;\n  border: none;\n}\n.inventory-container__info__container-wrapper .inventory-container__actions {\n  border-bottom-left-radius: 1vh;\n  border-bottom-right-radius: 1vh;\n  overflow: hidden;\n}\n#app .inventory-extra__container:not(:first-child) {\n    margin-left: 1vh;\n}\n\n#app .trade-items {\n  background: none;\n}\n#app .trade-items__container {\n  margin-bottom: 5vh;\n}\n#app .trade-items-main__content { \n  background-image: radial-gradient(\n    88.63% 124.53% at 37.23% 28.18%,\n    #af713d 5.78%,\n    #573647 44.33%,\n    #332a46 65.83%\n  );\n  padding: 2vh;\n  border-radius: 1vh;\n}\n#app .trade-items-main__content:nth-child(2) { \n  background: none;\n  background-color: #332a46;\n}\n#app .trade-items-main__action, \n#app .trade-items-main__stop {\n  border-radius: 1vh;\n}\n\n#app .quests-progress-info {\n  background: none;\n  padding: 0;\n  top: auto;\n  right: auto;\n  bottom: 11vh;\n  \n  left: 33vh;\n  \n  height: 17.31vh;\n  width: 30vh;\n  align-items: center;\n}\n\n#app .quests-progress-info__before {\n  background-image: url(Nelacoste-mods/img/interfaces/bg-quest.png);\n  background-repeat: no-repeat;\n  background-size: contain;\n  opacity: 1;\n  \n  width: 30vh;\n  height: 17.31vh;\n  top: -0.2vh;\n}\n#app .quests-progress-info__content {\n  \n  display: flex;\n  flex-direction: column-reverse;\n  align-items: flex-start;\n  justify-content: flex-end;\n  width: 100%;\n  \n  height: 8.2vh;\n  padding-left: 9vh;\n  padding-top: 2vh;\n}\n#app .quests-progress-info__text {\n  margin-top: 0.3vh;\n  padding-top: 0;\n  text-shadow: none;\n  display: none;\n}\n#app .quests-progress-info__title:before {\n  content: \"\u0417\u0430\u0434\u0430\u043d\u0438\u0435:\";\n  padding-right: 0.4630vh;\n}\n#app .quests-progress-info__title:before,\n#app .quests-progress-info__title-text,\n#app .quests-progress-info__progress,\n#app .quests-progress-info__text {\n  text-align: left;\n  color: #000000;\n  font-family: var(--font-famaly-all);\n  font-weight: 500;\n  font-size: 1.2vh;\n  line-height: 130%;\n}\n#app .quests-progress-info__title:before,\n#app .quests-progress-info__title-text {\n  font-weight: 600;\n  font-size: 1.3vh;\n}\n#app .quests-progress-info__title {\n  flex-wrap: wrap;\n  justify-content: flex-start;\n  margin-bottom: 0.3vh;\n}\n#app .quests-progress-info__progress {\n  text-shadow: none;\n}\n\n#app .trade__cards {\n  position: absolute;\n  top: -2vh;\n  right: -29.8vh;\n  width: 92vh;\n}\n\n#app .trade {\n  width: 32.28vh;\n  height: 40vh;\n  border-radius: 0;\n  background: #323232;\n  padding: 0.8vh;\n  min-height: 40vh;\n}\n\n#app .trade__title {\n  position: absolute;\n  width: 32.28vh;\n  text-align: center;\n  background: #0d99cc;\n  font-family: \"BankGothic\";\n  font-style: normal;\n  font-weight: 400;\n  font-size: 2.0370vh;\n  line-height: 1.2963vh;\n  text-transform: lowercase;\n  padding: 0.8333vh 0;\n  top: 0;\n  left: 0;\n}\n\n#app .trade__close,\n#app .modal__close[data-v-85eb9678] {\n  z-index: 2;\n  top: 0.5vh;\n  right: 1vh;\n  background: url(Nelacoste-mods/img/interfaces/close.55ec58fa.svg);\n  background-position: center;\n  width: 2vh;\n  height: 2vh;\n}\n\n#app .trade__close > img,\n#app .modal__close[data-v-85eb9678] img {\n  opacity: 0;\n}\n\n#app .trade__attention {\n  background: none;\n  font-family: \"BankGothic\";\n  font-style: normal;\n  font-size: 1.4815vh;\n  line-height: 1.3889vh;\n  text-transform: lowercase;\n  padding: 0;\n  text-align: left;\n  transform: scale(1, 1.5);\n  color: #ebebeb;\n  text-shadow: 0.0926vh 0.1852vh 0.0000vh rgba(0, 0, 0, 0.25);\n  margin-top: 6vh;\n  border-radius: 0;\n}\n\n#app .trade__button-container {\n  position: absolute;\n  bottom: -3.8vh;\n  margin-top: 0;\n  width: 32.28vh;\n  left: 0;\n}\n\n#app .trade__button {\n  width: 32.28vh;\n  background: #0d99cc;\n  padding: 1vh 0;\n  height: auto;\n  border-radius: 0;\n}\n\n#app .trade__button .text,\n#app .trade__card-button .text {\n  font-family: \"BankGothic\";\n  font-style: normal;\n  font-size: 1.4815vh;\n  line-height: 1.2963vh;\n  text-transform: uppercase;\n  transform: scale(1, 1.5);\n}\n\n#app .trade__button img {\n  display: none;\n}\n\n#app .trade__button:hover {\n  box-shadow: none;\n  color: #f7c822;\n}\n\n#app .modal__cards[data-v-85eb9678] {\n  display: flex;\n  align-items: flex-start;\n  flex-direction: column;\n  margin-top: 2vh;\n  flex-wrap: nowrap;\n}\n\n#app .modal__card-image[data-v-85eb9678] {\n  display: none;\n}\n\n#app .modal__card-data[data-v-85eb9678] {\n  margin-top: 0;\n}\n\n#app .modal__card-data[data-v-85eb9678] .text {\n  display: none;\n}\n\n#app .modal__card[data-v-85eb9678] {\n  background: none;\n  text-align: left;\n  border-radius: 0;\n  padding: 0.2vh 0;\n  height: 3vh;\n  width: 100%;\n}\n\n#app .modal__card[data-v-85eb9678]:hover {\n  box-shadow: none;\n  transform: scale3d(1, 1, 1);\n  background-color: var(--item-select-active);\n}\n\n#app .modal__card-data[data-v-85eb9678] .title:before {\n  content: \"-\";\n  margin-left: 0.5vh;\n  margin-right: 0.2vh;\n}\n\n#app .modal[data-v-85eb9678] {\n  border-radius: 0;\n  background-color: var(--add-bg);\n  padding: 0;\n}\n\n#app .modal__input[data-v-85eb9678] {  \n  margin: 4vh 1.85vh 0;\n  border-radius: 0.9259vh;\n  background-color: #000000;\n  border: 0.1852vh solid #ffffff;\n}\n#app .modal__input[data-v-85eb9678].error {  \n  border: 0.1852vh solid rgba(255, 0, 0, 1);\n}\n#app .modal__input[data-v-85eb9678] input {\n  line-height: 3vh;\n  font-weight: 500;\n  font-size: 1.11vh;\n}\n#app .modal__input[data-v-85eb9678] input::placeholder {\n  color: #949494;\n}\n#app .modal__input[data-v-85eb9678] svg {\n  margin-left: -0.5741vh;\n}\n#app .modal__button[data-v-85eb9678] {\n  min-width: 1vh;\n  background-color: #000 !important;\n  color: white !important;\n  border-radius: 0.9259vh;\n  padding: 0.1vh 1.4vh 0.2vh;\n  line-height: 2.5vh;\n  font-weight: 500;\n  font-size: 1.11vh;\n  text-transform: capitalize;\n  border: 0.1852vh solid #fff;\n  margin-top: 1vh 1.85vh 1.85vh;\n}\n#app .modal__button[data-v-85eb9678]:hover {\n  border: 0.1852vh solid #85171a;\n  transform: translate(0.2778vh, -0.2778vh);\n  background-color: #000 !important;\n  color: white !important;\n  box-shadow: none;\n}\n#app .modal__card-data[data-v-85eb9678] .title {  \n  display: flex;\n  flex-direction: row;\n}\n#app .modal__cards-container[data-v-85eb9678]:before {\n  background: none;\n}\n\n#app .modal__title[data-v-85eb9678] {\n  background-color: var(--add-bg-2);\n  position: absolute;\n  top: 0;\n  left: 0;    \n  width: 100%;\n  text-indent: 0.7407vh;\n  padding: 0.4vh 0 0.4vh 1.85vh;\n}\n#app .modal__cards-container[data-v-85eb9678] {  \n  padding: 2vh 1.85vh 1.85vh;\n}\n\n#app .modal__close[data-v-85eb9678] {\n  z-index: 7;\n}\n\n#app .trade__card-image img {\n  width: 15vh;\n}\n\n#app .trade__card-image {\n  background: none;\n  width: auto !important;\n  border: 0.2778vh solid #0d99cc;\n  height: auto;\n  margin: 0;\n  margin-top: -1.5vh;\n}\n#app .trade__card.trade__card_player .trade__card-image {\n  margin-top: 2vh;\n}\n#app .trade__card.you .trade__card-values {  \n  margin-bottom: 7vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n}\n#app .trade__card-values {  \n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n\n#app .trade__card {\n  background: #323232;\n  border-radius: 0;\n  padding: 0;\n  height: 40vh;\n}\n\n#app .trade__card-text,\n#app .trade__card-name,\n#app .trade__card-value,\n#app .trade__card-button .text,\n#app .trade__card-button.wait,\n#app .trade__card_player .trade__card-button {\n  font-family: \"BankGothic\";\n  font-size: 1.4815vh !important;\n  font-weight: 400 !important;\n  line-height: 1.3889vh;\n  text-transform: lowercase;\n  transform: scale(1, 1.5);\n  color: #ebebeb;\n  text-shadow: 0.0926vh 0.1852vh 0.0000vh rgb(0 0 0 / 25%);\n}\n#app .trade__card.you .trade__card-text {\n  margin-bottom: -9vh;\n}\n#app .trade__card.you > div:nth-child(2),\n#app .trade__card-values > div {  \n  margin: 0 !important;\n}\n#app .trade__card-values > div:nth-child(1) {\n  margin-bottom: 2vh !important;\n}\n\n#app .trade__card-name {  \n  margin-top: -4vh;\n}\n#app .trade__card-data .data {  \n  margin-top: 3vh;\n  padding: 0 1.5vh;\n}\n#app .trade__card-value {  \n  margin-bottom: 3vh;\n  margin-top: 0;\n}\n#app .trade__card-value .value,\n#app .trade__card-value .title {\n  margin: 0;\n}\n#app .trade__card-value.redo img {  \n  width: 2.1vh;\n}\n\n#app .trade__card.you:before {\n  content: \"\u0412\u0430\u0448\u0430 \u0441\u0442\u043e\u0440\u043e\u043d\u0430\";\n  left: 0;\n}\n\n#app .trade__card.trade__card_player:before {\n  content: \"\u0414\u0440\u0443\u0433\u0430\u044f \u0441\u0442\u043e\u0440\u043e\u043d\u0430\";\n  right: 0;\n}\n#app .trade__card.you:before,\n#app .trade__card.trade__card_player:before {\n  position: relative;\n  width: 28.89vh;\n  text-align: center;\n  background: #0d99cc;\n  font-family: \"BankGothic\";\n  font-style: normal;\n  font-weight: 400;\n  color: #fff;\n  font-size: 2.0370vh;\n  line-height: 1.2963vh;\n  text-transform: lowercase;\n  padding: 0.8333vh 0 0.8333vh 5vh;\n  display: flex;\n  justify-content: center;\n  top: 0;\n}\n\n#app .trade__card-image.player1:hover {\n  background: #0d99cc;\n}\n\n#app .trade__card-value .value svg {\n  margin-top: 0.5vh;\n}\n\n#app .trade__card.you .trade__card-button {\n  width: 28.89vh;\n  border-radius: 0;\n  padding-left: 1.67vh;\n  padding-right: 1.67vh;\n  height: 3.4vh;\n  overflow: visible;\n}\nbody #app .trade__card.you .trade__card-button:hover {  \n  background-color: rgba(159, 86, 216, 1) !important;\n}\n#app .trade__card.you .trade__card-button::after {  \n  opacity: 0;\n}\n\n#app .trade__card-button.wait,\n#app .trade__card_player .trade__card-button {  \n  width: 28.89vh;\n  border-radius: 0;\n  margin-bottom: -3.2vh;\n  padding-left: 1.67vh;\n  padding-right: 1.67vh;\n  height: 2.35vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n} \n#app .trade__card_player .trade__card-button {\n  background: #32c131;\n}\n#app .trade__card-button.wait {\n  background: #e23924 !important;\n}\n\n#app .trade__card-button.wait:before {\n  content: \"\u0421\u0442\u0430\u0442\u0443\u0441:\";\n  margin-right: 0.9259vh;\n}\n\n#app .trade__card-button.ready::after,\n#app .trade__card-button.no-ready::after {\n  content: \"\";\n  position: absolute;\n  bottom: -3.8vh;\n  left: 0px;\n  width: 28.89vh;\n  height: 3.5vh;\n  z-index: -2;\n  border-radius: 0;\n  opacity: 1 !important;\n}\n#app .trade__card-button.ready::after {\n  background: #e23924;\n}\n#app .trade__card-button.no-ready::after {\n  background: #32c131;\n}\n\n#app .trade-skin__bg {\n  filter: grayscale(1);\n}\n#app .trade-skin__buttons .button--main {\n  background-color: var(--color);\n  color: var(--bg);\n}\n#app .trade-skin__buttons .button--main:hover {\n  box-shadow: 0 1.11vh 2.04vh var(--color-30);\n}\n\n#app .buy-car-number {\n  background: none;\n  background-color: var(--add-bg);\n  border-radius: 0;\n  padding: 0;\n  width: 92vh;\n  height: 60vh;\n}\n\n#app .buy-car-number .title {\n  text-align: left;\n  font-size: 2.3148vh !important;\n  font-weight: 700 !important;\n  background-color: var(--add-bg-2) !important;\n  padding: 0.8333vh 0 0.8333vh 0.8333vh !important;\n  color: #ffc600;\n}\n\n#app .buy-car-number .close-button {\n  top: 0.3vh;\n  right: 1vh;\n}\n\n#app .buy-car-number .columns {\n  display: flex;\n  align-items: flex-start;\n  flex-direction: row;\n  padding: 2vh;\n  margin-top: 0;\n}\n\n#app .buy-car-number .number-types {\n  display: flex;\n  flex-direction: row;\n}\n\n#app .buy-car-number .column-title {\n  margin-bottom: 2vh;\n  font-family: var(--font-famaly-all);\n  font-style: normal;\n  font-weight: 400;\n  font-size: 1.8519vh;\n  line-height: 2.3889vh;\n  letter-spacing: -0.02em;\n  text-indent: 0.5556vh;\n  text-transform: lowercase;\n}\n\n#app .buy-car-number .columns > div:first-child {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n}\n\n#app .buy-car-number .columns > div:first-child .column-title:before {\n  content: \"\u0414\u043b\u044f \u043d\u0430\u0447\u0430\u043b\u0430 \u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435\";\n  text-transform: initial;\n  text-indent: 0;\n}\n\n#app .buy-car-number .columns > div:first-child .column-title:after {\n  content: \":\";\n  text-transform: initial;\n  text-indent: 0.1852vh;\n}\n\n#app .buy-car-number .number-types button {\n  width: 10vh;\n  height: 3vh;\n  border-radius: 0;\n  background: rgb(255 255 255 / 10%);\n  color: white;\n}\n\n#app .buy-car-number .number-types button.active {\n  background: rgb(0 128 0 / 40%);\n}\n\n#app\n  .buy-car-number\n  .columns\n  > div:last-child\n  .column-title\n  > span:first-child {\n  display: none;\n}\n\n#app .buy-car-number .columns > div:last-child .column-title:before {\n  content: \"\u0410 \u0442\u0435\u043f\u0435\u0440\u044c \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u043d\u043e\u043c\u0435\u0440, \u043a\u043e\u0442\u043e\u0440\u044b\u0439 \u0432\u044b \u0445\u043e\u0442\u0438\u0442\u0435 \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u044c \u043d\u0430 \u0441\u0432\u043e\u0439 \u043b\u0438\u0447\u043d\u044b\u0439 \u0422\u0421\";\n  text-transform: initial;\n  text-indent: 0;\n}\n\n#app .buy-car-number .columns > div:last-child {\n  width: 49vh;\n  margin-left: 0;\n}\n\n#app .buy-car-number .available-symbols,\n#app .buy-car-number .number-format {\n  color: #ffffffb3;\n  animation: blink1 0.3s infinite;\n  animation-play-state: paused;\n}\n\n#app .buy-car-number .available-symbols {\n  margin-top: 1vh;\n}\n\n@keyframes blink1 {\n  0% {\n    color: #ffffffb3;\n  }\n  50% {\n    color: #ffffff;\n  }\n  to {\n    color: #4e4e4e;\n  }\n}\n\n#app .fuel {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  margin-left: -10vh;\n  font-family: \"BankGothic\";\n  font-style: normal;\n  font-weight: 400;\n}\n#app .fuel__container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  margin: 0;\n  \n  border-radius: 0;\n  background-color: var(--add-bg);\n  padding: 0 2vh 3vh;\n  width: 42vh;\n}\n#app .fuel__container-before,\n#app .fuel__close .controls-close--text,\n#app .fuel-volume__icon,\n#app .fuel-tank__fill--after,\n#app .fuel-tank__fill--before,\n#app .fuel__close .controls-button--text,\n#app .fuel-volume-bar,\n#app .fuel-classification__title,\n#app .fuel__content>div:nth-child(3) .fuel__subtitle,\n#app .fuel-classification__column-before,\n#app .fuel-classification__marker  {\n  display: none;\n}\n#app .fuel__content {\n  width: 100%;\n}\n#app .fuel__close {\n  justify-content: center;\n  transition: all .25s ease;\n  left: auto !important;\n  right: -1.3vh;\n  top: 0.5vh !important;\n  display: flex;\n  transform: scale(1.5);\n  align-items: center;\n}\n#app .fuel__close .controls-button {\n  background: #00447c96;\n  height: auto;\n}\n#app .fuel__close .controls-button:hover {\n  background-color: var(--add-bg);\n}\n#app .fuel__close .controls-button:before {\n  content: \"\";\n  background: url(Nelacoste-mods/img/interfaces/close.55ec58fa.svg);\n  background-position: center;\n  background-repeat: no-repeat;\n  width: 1.8519vh;\n  height: 1.8519vh;\n}\n#app .fuel__title {\n  border: 0;\n  left: -2vh;\n  top: 0;\n  text-indent: 0.5vh;\n  text-align: left;\n  background: #018affb0;\n  color: #fff;\n  font-size: 2.0370vh;\n  line-height: 1.2963vh;\n  text-transform: lowercase;\n  padding: 0.8333vh 0 0.8333vh 1vh;\n  position: relative;\n  width: 42vh;\n}\n#app .fuel__row {\n  position: relative\n}\n#app .fuel-volume__text {  \n  display: flex;\n  justify-content: center;\n  align-items: center;\n  width: 100%;\n}\n#app .fuel-classification__subtitle {\n  color: transparent;\n  font-size: 0;\n  width: 100%;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  margin-left: -2vh;\n}\n#app .fuel-volume__value_active,\n#app .fuel-volume__text>div:last-child,\n#app .fuel-classification>div:nth-child(2) .fuel-classification__subtitle:before,\n#app .fuel-tank__volume {\n  font-size: 2.5vh;\n  font-style: normal;\n  color: #e2bd63;\n  text-shadow: 0.0926vh 0.1852vh 0.0000vh rgba(0, 0, 0, 0.25);\n  border-radius: 0;\n  box-shadow: none;\n  text-shadow: 0.4630vh 0.4630vh 0.0000vh rgb(0 0 0 / 25%);\n  letter-spacing: 0.4630vh;\n}\n#app .fuel-volume__value_active {\n  display: flex;\n  \n}\n#app .fuel-volume__value_active:before {\n  content: \"\u0412 \u0431\u0430\u043a\u0435:\";\n  padding-right: 1vh;\n  \n  text-transform: initial;\n  letter-spacing: normal;\n  color: #ebebeb;\n}\n#app .fuel-volume__text > div:last-child {\n  color: rgb(235 235 235 / 60%);\n}\n#app .fuel-classification {\n  flex-direction: column-reverse;\n}\n#app .fuel-classification>div:nth-child(2) .fuel-classification__subtitle:before {\n  content: \"\u0417\u0430\u043f\u0440\u0430\u0432\u043a\u0430 \u043d\u0430:\";\n  letter-spacing: normal !important;\n  color: #ebebeb !important;\n}\n#app .fuel-classification>div:nth-child(1) .fuel-classification__subtitle {\n  display: none;\n}\n#app .fuel-classification>div:nth-child(2)>div:last-child {\n  height: 2vh\n}\n#app .fuel-classification__tank {\n  transform: rotate(90deg);\n  width: 3vh;\n  position: relative;\n  top: -1.3vh;\n  left: 37.7vh;\n  margin: 0;\n  top: 2.54vh;\n  left: 27.7vh;\n}\n#app .fuel__tank-empty {\n  width: 100%;\n  transform: rotate(-90deg);\n  top: -0.8vh;\n  left: -4.55vh;\n  position: relative;\n  background: none;\n}\n#app .fuel-tank {\n  height: 36.7vh;\n  background: rgb(255 255 255 / 50%);\n  overflow: visible;\n  width: 1vh;\n  margin-top: -7vh;\n}\n#app .fuel-tank__fill:before {\n  content: '';\n  \n  background: #fff;\n  box-shadow: 0 0 0.9259vh 0 #000;\n  \n  border-radius: 2vh;\n  margin: -1vh;\n  display: flex;\n  width: 1.5vh;\n  height: 0.8vh;\n}\n#app .fuel-tank__volume {\n  transform: rotate(-90deg);\n  left: -3.7vh;\n  top: -14.5vh;\n  justify-content: flex-end;\n  font-weight: 400 !important;\n  color: #529541;\n  font-size: 2.8vh;\n}\n#app .fuel-tank__fill {\n  background: rgba(255, 121, 0, 0.5);\n}\n#app .fuel-classification__content {\n  height: auto;\n  position: absolute;\n  top: 9.5vh;\n  left: -2vh;\n  margin-top: 0;\n}\n\n#app .fuel-classification__column {\n  margin-right: 0.7vh;\n  width: 10vh;\n  height: 5vh;\n  border: 0;\n  border-top: 0.5556vh solid transparent;\n  background-color: var(--add-bg);\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  transition: 0.25s;\n}\n#app .fuel-classification__column:last-child {\n  margin-right: 0;\n}\n#app .fuel-classification__number {\n  margin: 0 0.6vh 0.6vh 0;\n  font-size: 4vh;\n  font-weight: 400;\n  color: white;\n  text-shadow: 0.4630vh 0.4630vh 0.0000vh rgb(0 0 0 / 25%);\n}\n#app .fuel-classification__column:hover .fuel-classification__number,\n#app .fuel-classification__column:hover .fuel-classification__title {\n  color: #ffb200;\n}\n#app .fuel-classification__column.fuel-classification__column_active {\n  border-top: 0.5556vh solid #ff7900;\n  background: rgb(0 28 0 / 70%);\n}\n#app .fuel-classification__column.fuel-classification__column_electro.fuel-classification__column_electro-active {\nborder-top: 0.5556vh solid #ff7900;\nbackground: rgb(0 28 0 / 70%) !important;\n}\n#app .fuel-button {\n  color: var(--add-text) !important;\n  background-color: var(--add-bg) !important;\n  padding: 0.4vh 0;\n  text-transform: capitalize;\n  line-height: 2.96vh;\n  opacity: 1;\n  position: absolute;\n  bottom: -15vh;\n  font-weight: 400;\n  font-size: 2vh;\n  left: -2vh;\n  width: 42vh;\n  letter-spacing: normal;\n}\n#app .fuel-button__icon {\n  width: 2.5vh;\n  margin-left: 1vh;\n  margin-top: 0;\n}\n#app .fuel-button:hover {\n  color: #ffb200 !important;\n  opacity: 1;\n}\n#app .fuel-message {\n  bottom: 5vh;\n  width: 42vh;\n  margin-left: 2vh;\n}\n#app .fuel-message .fuel__subtitle {  \n  font-style: normal;\n}\n#app .fuel-classification__icon--electro {\n  margin-bottom: 0;\n}\n#app .fuel-classification__column.fuel-classification__column_electro {\n  width: 42vh;\n}\n#app .fuel-classification__column.fuel-classification__column_electro.fuel-classification__column_disabled {\n  display: none;\n}\n#app .fuel-classification__column.fuel-classification__column_electro .fuel-classification__title {\n  display: block;\n  transform: rotate(0deg);\n  font-size: 4vh;\n  font-weight: 400;\n  color: white;\n  text-shadow: 0.4630vh 0.4630vh 0.0000vh rgb(0 0 0 / 25%);\n  margin: 0 0.6vh 0 0;\n}\n\n#app .fuel-tank__battery {\n  background: none;\n  mask: none;\n  overflow: visible;\n}\n\n#app .st-card__container,\n#app .manage__container, \n#app .manage__modal,\n#app .stall__container {  \n  border-radius: 0.7407vh;\n  background: none;\n  background-color: var(--all-bg5) ;\n}\n#app .st-card__close,\n#app .manage__close,\n#app .manage-card__stat,\n#app .manage__modal-close,\n#app .manage__modal-item {  \n  filter: grayscale(1);\n}\n#app .manage__modal-item:hover {  \n  filter: brightness(1);\n  background-color: #303030;\n  box-shadow: 0 1.11vh 2.04vh var(--color-30);\n}\n#app .st-card__item-image,\n#app .manage-row__text,\n#app .manage-item__image {\n  filter: grayscale(1) brightness(3); \n}\n#app .st-card__item,\n#app .manage__banner,\n#app .manage-row,\n#app .manage-card,\n#app .manage-item {\n  background: none;\n  background-color: #ffffff40;\n}\n#app .st-card__item:hover,\n#app .manage-item:hover,\n#app .stall__goods {\n  background-color: #ffffff40;\n}\n#app .manage__banner-title,\n#app .manage__banner-text,\n#app .manage-card__text,\n#app .manage__modal-item .text,\n#app .stall__back,\n#app .stall__good-data .data .seller,\n#app .stall__good-data .data .name,\n#app .stall__good-data .data .amount {\n  color: var(--color);\n}\n#app .manage-row.owner {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n}\n#app .manage__modal button,\n#app .stall__button {\n  background: none;\n  background-color: #fff;\n  color: #000;\n}\n#app .manage__modal button:hover {\n  box-shadow: 0 0 1.8519vh #ffffff40 !important;\n}\n#app .stall__head {\n  filter: grayscale(1) brightness(1.5);\n}\n#app .stall__goods-list__col {\n  transform: scale(1.5);\n  margin-left: 6vh;\n}\n#app .stall__goods-list__row .price {\n  margin-top: 0;\n}\n#app .stall__goods-list__row {\n  margin-top: 4vh;\n}\n#app .stall__goods-list__row:first-child {\n  margin: 0;\n}\n#app .stall__goods-list__col:first-child {\n  margin-left: 0;\n}\n#app .stall__back img {\n  filter: invert(1);\n}\n#app .stall__good-data .data > div {\n  margin-top: 1vh;\n}\n#app .stall__goods-container {\n  margin: 0;\n  height: 25vh;\n}\n#app .stall__goods-list {\n  padding: 4.17vh 0 2.3vh;\n}\n\n#app .info-card {  \n  background: none;\n  background: rgba(0, 0, 0, 0.6);\n  border-radius: 0;\n  width: 41.4815vh;\n  height: 22.2222vh;\n}\n#app .info-card .info-card__head {\n  background: none;\n  height: 100%;\n  margin-top: 0.4vh;\n}\n#app .info-card__head img.icon {\n  top: 13vh !important;\n  opacity: 0.5;\n}\n#app .info-card__head-data {\n  position: absolute;\n  top: 0;\n  left: 0;\n  height: 100%;\n  margin: 0;\n}\n#app .info-card .house,\n#app .info-card .biz {\n  height: 100%;\n  margin: 0;\n}\n#app .info-card__head-data .title {\n  font-family: \"BankGothic\";\n  font-style: normal;\n  font-size: 1.4815vh;\n  line-height: 1.2963vh;\n  font-weight: 400;\n  text-transform: lowercase;\n  background: rgb(13 153 204 / 90%);\n  transform: scale(1, 1.5);\n  width: 42vh;\n  padding: 0.2vh 0 0.2vh 1vh;\n}\n#app .info-card__head-data .status,\n#app .info-card__data-row>div,\n#app .info-card .house .text,\n#app .info-card .biz .text {\n  background: none;\n  font-family: \"BankGothic\";\n  font-style: normal;\n  font-size: 2.0370vh;\n  line-height: 1.3889vh;\n  text-transform: lowercase;\n  font-weight: 400;\n  text-align: left;\n  color: #ebebeb;\n  text-shadow: 0.0926vh 0.1852vh 0.0000vh rgba(0, 0, 0, 0.25);\n  border-radius: 0;\n  box-shadow: none;\n}\n#app .info-card .house .text,\n#app .info-card .biz .text,\n#app .info-card__head-data .status {\n  margin-left: 1.9vh;\n  position: absolute;\n  bottom: 3vh;\n}\n#app .info-card .info-card__data {\n  background: none;\n  padding: 4vh 0 0;\n  height: 100%;\n  bottom: 0px;\n  display: flex;\n  align-items: flex-start;\n  justify-content: flex-start;\n}\n#app .info-card__data-row {\n  width: 100%;\n  display: flex;\n  flex-direction: column-reverse;\n  align-items: center;\n}\n#app .info-card .info-card__data-row .title {\n  color: rgba(226, 189, 99, 1);\n  font-size: 2.3148vh;\n}\n#app .info-card__data-row>div {\n  margin-bottom: 0.3704vh;\n  display: flex;\n}\n#app .info-card .info-card__data-row .text::after {\n  content: ':';\n  margin-right: 1vh;\n}\n#app .info-card .params {\n  margin-left: 1.9vh;\n  margin-top: 2vh;\n}\n#app .info-card .params .info-card__data-row {\n  flex-direction: row-reverse;\n  justify-content: flex-end;\n  margin-top: 0vh;\n}\n#app .info-card .params .info-card__data-row .title {\n  margin-top: 0.6481vh;\n}\n\n#app .info-card__head-data .status:before {\n  content: \"\u0421\u0442\u0430\u0442\u0443\u0441:\";\n  margin-right: 1vh;\n  color: #ebebeb;\n}\n\n#app .info-card .biz .text > span {\n  color: #ebebeb !important;\n}\n#app .info-card .house .text > span {\n  margin-top: 0.7vh;\n}\n#app .info-card__head-data .status {\n  color: #529541;\n  display: flex;\n}\n#app .info-card__head-data .status.closed {\n  color: #e23924;\n}\n#app .info-card .params > div:last-child .title {\n  color: #529541;\n}\n\n.capture.iface-centered {\n  justify-content: flex-start;\n}\n#app .capture-table {\n  bottom: 27vh;\n  left: 4vh;\n  background: none;\n  background-color: #00000080;\n  border-radius: 0;\n  align-items: flex-start;\n  flex-direction: column;\n  padding: 1vh 2vh;\n  padding-top: 3.4vh;\n}\n\n#app .capture-table__col-kills,\n#app .capture-table__col .name,\n#app .capture-table__timer {\n  text-shadow: 0 -0.1852vh 0 #000000, 0 -0.1852vh 0 #000000, 0 0.1852vh 0 #000000,\n    0 0.1852vh 0 #000000, -0.1852vh 0 0 #000000, 0.1852vh 0 0 #000000, -0.1852vh 0 0 #000000,\n    0.1852vh 0 0 #000000, -0.0926vh -0.1852vh 0 #000000, 0.0926vh -0.1852vh 0 #000000, -0.0926vh 0.1852vh 0 #000000,\n    0.0926vh 0.1852vh 0 #000000, -0.1852vh -0.0926vh 0 #000000, 0.1852vh -0.0926vh 0 #000000,\n    -0.1852vh 0.0926vh 0 #000000, 0.1852vh 0.0926vh 0 #000000, -0.1852vh -0.1852vh 0 #000000,\n    0.1852vh -0.1852vh 0 #000000, -0.1852vh 0.1852vh 0 #000000, 0.1852vh 0.1852vh 0 #000000,\n    -0.1852vh -0.1852vh 0 #000000, 0.1852vh -0.1852vh 0 #000000, -0.1852vh 0.1852vh 0 #000000,\n    0.1852vh 0.1852vh 0 #000000;\n}\n.capture-table__col {\n  flex-direction: row-reverse;\n}\n.capture-table__col-kills.my {\n  background-image: none !important;\n}\n.capture-table__col-kills {\n  background-image: none !important;\n  font-style: normal !important;\n  color: red !important;\n  font-size: 2.4vh !important;\n  width: auto !important;\n  height: auto !important;\n}\n.capture-table__col .name {\n  color: #dcdddf !important;\n  font-style: normal !important;\n  font-size: 2vh !important;\n  font-weight: 800 !important;\n}\n.capture-table__timer {\n  background-image: none !important;\n  font-style: normal !important;\n  font-size: 2vh !important;\n  position: absolute;\n  bottom: 6vh;\n  left: 2.7vh;\n  font-weight: 800 !important;\n  color: #09bb09 !important;\n}\n.capture-table__timer:before {\n  content: \"\u0412\u0440\u0435\u043c\u044f:\";\n  margin-right: 0.8333vh;\n}\n\n#app .cars-shop {\n  font-family: \"BankGothic\";\n  font-style: normal;\n  text-transform: lowercase;\n  text-shadow: 0.4630vh 0.4630vh 0.0000vh rgb(0 0 0 / 25%);\n}\n#app .cars-shop__close {\n  background: rgba(226, 57, 36, 0.5);\n  border-radius: 0;\n  left: auto;\n  right: 2vw;\n}\n#app .cars-shop__help {\n  background: rgba(0, 0, 0, 0.5);\n  border-radius: 0;\n  bottom: 4vh;\n  right: 4vh;\n  height: 13vh;\n  align-items: flex-start;\n}\n#app .cars-shop__info {\n  background: rgba(0, 0, 0, 0.5);\n  border-radius: 0;\n  top: 27vh;\n  left: auto;\n  right: 4vh;\n}\n#app .cars-shop__bank {\n  top: auto;\n  bottom: 0;\n  right: auto;\n  font-size: 2.6vh;\n  line-height: 2.3vh;\n  font-weight: 500;\n  background: rgba(0, 0, 0, 0.5);\n  padding: 1vh 2vh 1vh 1vh;\n  color: #ebebeb;\n  text-shadow: none;\n}\n#app .cars-shop__cars {\n  background: none;\n  \n  margin: 0;\n  width: 54vh;\n\n    bottom: -13vh;\n  left: 53%;\n  transform: translateX(-50%) rotateZ(-90deg);\n}\n#app .cars-shop__cars-list .item .item-logo img,\n#app .cars-shop__help--arrow,\n#app .cars-shop__info-model .logo,\n#app .cars-shop__info-model .data-meta {\n  display: none;\n}\n#app .cars-shop__cars-list {\n  margin-top: 0;\n  margin-right: 0;\n  height: 36vh;\n  width: 5vh;\n}\n#app .cars-shop__cars-list .item {\n  width: 100vh;\n  \n  pointer-events: none;\n}\n#app .cars-shop__cars-list .item.type-2 {\n  margin-top: 0 !important;\n  padding-top: 2.31vh;\n  pointer-events: auto;\n}\n#app .cars-shop__cars-list .item.type-1 {\n  margin-top: 0 !important;\n  padding-top: 2.31vh;\n}\n#app .cars-shop__cars-list .item.type-1,\n#app .cars-shop__cars-list .item.type-2 {\n  filter: none;\n  font-size: 2.96vh;\n  color: #fff;\n}\n#app .cars-shop__cars-list .item .text {\n  color: transparent;\n  text-shadow: none;\n}\n#app .cars-shop__cars-list > div:nth-child(2).type-2 {\n  padding: 3.5vh 0;\n}\n#app .cars-shop__cars:before,\n#app .cars-shop__cars:after {  \n  position: absolute;\n  top: 7.6vh;\n  z-index: -11;\n}\n#app .cars-shop__cars:before,\n#app .cars-shop__cars:after,\n#app .cars-shop__help--button:before,\n#app .cars-shop__help--button:after {\n  content: \"\";\n  transform: rotate(90deg);\n  width: 5.5vh;\n  height: 4.5vh;\n  background: url(/Nelacoste-mods/img/interfaces/arrow-cars-shop.svg);\n  background-position: center;\n  background-repeat: no-repeat;\n  background-size: cover;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n#app .cars-shop__cars:after {\n  top: 18.2vh;\n  transform: rotate(-90deg);\n}\n#app .cars-shop__help--button {\n  position: absolute;\n  bottom: 2.8vh;\n  right: 5vh;\n  color: transparent;\n  display: flex;\n  width: auto;\n  height: auto;\n  background: none;\n  text-shadow: none;\n}\n#app .cars-shop__help--button:before {\n  height: 5.5vh;\n  transform: rotate(0deg);\n  margin-right: 1.5vh;\n}\n#app .cars-shop__help .text {\n  margin: 0;\n  background: rgb(13 153 204 / 90%);\n  padding: 0 2vh;\n  text-shadow: none;\n}\n#app .cars-shop__help--button:after {\n  height: 5.5vh;\n  transform: rotate(180deg);\n}\n#app .cars-shop__bank img {\n  margin: 0 0 0.5vh 0.93vh;\n  width: 1.3vh;\n}\n\n#app .cars-shop__info-model .data-name:before {\n  content: \"\u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435:\";\n}\n\n#app .cars-shop__info-model .data-name {\n  font-weight: 400;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n\n#app .cars-shop__info:before {\n  content: \"vehicle\";\n  font-size: 2.6vh;\n  line-height: 2.3vh;\n  font-weight: 500;\n  width: 100%;\n  width: 41vh;\n  background: rgb(13 153 204 / 90%);\n  padding: 0 0 0.2vh 2vh;\n  color: #ebebeb;\n  position: absolute;\n  left: 0;\n  top: 0;\n  text-shadow: none;\n  text-indent: 2vh;\n}\n\n#app .cars-shop__info-model {\n  justify-content: center;\n}\n\n#app .cars-shop__info-model .data {\n  margin-left: 0;\n}\n\n#app .cars-shop__info--text {\n  font-size: 2.96vh;\n  line-height: 2.87vh;\n  width: 96%;\n  text-align: center;\n  margin-left: 0.8vh;\n}\n\n#app .cars-shop__info-colors {\n  justify-content: center;\n  margin-top: 2.3vh;\n}\n\n#app .cars-shop__info-colors .color,\n#app .cars-shop__info-colors .color-bl {\n  border-radius: 0;\n}\n\n#app .cars-shop__info-buttons .button {\n  border-radius: 0;\n  font-size: 2.6vh;\n  line-height: 2.3vh;\n  font-weight: 500;\n  width: 50%;\n  background: rgba(0, 0, 0, 0.5);\n  padding: 0 0 0.2vh;\n  color: #ebebeb;\n  text-shadow: none;\n  height: 3.5vh;\n}\n\n#app .cars-shop__info-buttons .button:hover {\n  box-shadow: none;\n  color: #f7c822;\n}\n\n#app .cars-shop__info-buttons .button:last-child:before {\n  content: \"\u0422\u0435\u0441\u0442-\u0414\u0440\u0430\u0439\u0432\";\n}\n#app .cars-shop__info-buttons .button img {\n  display: none;\n}\n#app .cars-shop__info-buttons {\n  position: absolute;\n  width: 100%;\n  width: 40.85vh;\n  left: 0;\n  bottom: -4.5vh;\n}\n\n#app .cars-shop__result {\n  background: none;\n  font-family: GothamPro;\n  text-transform: initial;\n  font-weight: 700;\n  text-shadow: none;\n}\n\n#app .cars-shop__result-data {\n  background: none;\n  background-color: var(--add-bg);\n  filter: none; \n  padding: 5vh 2vh 6vh;\n  height: auto !important;\n  position: relative;\n}\n\n#app .cars-shop__result-data .title {\n  position: absolute;\n  top: 0;\n  left: 0;\n  text-indent: 0.8vh;\n  font-size: 1.5vh;\n  background-color: var(--add-bg-2);\n  padding: 0.8333vh 0 0.8333vh 0.8333vh;\n  color: transparent;\n  width: 36.11vh;\n  text-align: left;\n  height: 3.2vh;\n}\n\n#app .cars-shop__result-data .positions > div:first-child,\n#app .cars-shop__result-data .position-name {\n  display: none;\n}\n\n#app .cars-shop__result-data .positions:before,\n#app .cars-shop__result-data .positions > div:last-child:before {\n  content: \"\u0412\u044b \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043b\u044c\u043d\u043e \u0445\u043e\u0442\u0438\u0442\u0435 \u043a\u0443\u043f\u0438\u0442\u044c \u044d\u0442\u043e\u0442 \u0442\u0440\u0430\u043d\u0441\u043f\u043e\u0440\u0442?\";\n  font-size: 1.2vh;\n  line-height: 100%;\n  color: white;\n  margin-bottom: 0.5vh;\n}\n\n#app .cars-shop__result-data .position:last-child {\n  margin-top: 0;\n  display: flex;\n  justify-content: flex-start;\n}\n\n#app .cars-shop__result-data .positions > div:last-child:before {\n  content: \"\u0415\u0433\u043e \u0446\u0435\u043d\u0430 \u0441\u043e\u0441\u0442\u0430\u0432\u043b\u044f\u0435\u0442:\";\n  margin-bottom: 0;\n  margin-right: 0.5vh;\n}\n\n#app .cars-shop__result-data .position-value {\n  font-size: 1.2vh;\n  line-height: 100%;\n  text-indent: 0.5vh;\n}\n\n#app .cars-shop__result-buttons {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-top: -4vh;\n}\n\n#app .cars-shop__result-buttons > div {\n  box-shadow: none !important;\n  color: #fff !important;\n  background: #000 !important;\n  border: 0.1852vh solid #fff;\n  opacity: 1 !important;\n  margin-top: 0;\n  padding: 0.5vh 1vh;\n  height: auto;\n  font-size: 1.3vh;\n  border-radius: 1vh;\n}\n#app .cars-shop__result-button.buy {\n  margin-right: 0.5vh;\n}\n\n#app .cars-shop__result-buttons > div > img {\n  display: none;\n}\n\n#app .cars-shop__result-buttons > div:hover {\n  border: 0.1852vh solid #85171a;\n}\n\n#app .cars-shop__result-data .title:before {\n  content: \"\u0410\u0432\u0442\u043e\u0441\u0430\u043b\u043e\u043d\";\n  color: #ffc600;\n}\n#app .cars-shop__result-data.long {\n  background-image: none;\n}\n\n#app .dice-game.dice-window {\n  border-radius: 0;\n  background: #121112;\n  padding: 3.33vh 2.69vh 2vh;\n  width: 70vh;\n}\n\n#app .dice-game.dice-window:before {\n  content: \"\";\n  position: absolute;\n  width: 68vh;\n  height: 100%;\n  bottom: 1vh;\n  left: 1vh;\n  border: 0.1852vh solid #ffffff2b;\n}\n\n#app .dice__title {\n  position: absolute;\n  top: 0.93vh;\n  margin-left: 1.2vh;\n}\n\n#app .dice {\n  font-family: \"BankGothic\";\n  font-style: normal;\n\n}\n\n#app .dice__close {\n  top: 0.5vh;\n}\n\n#app .dice-game__result {\n  width: 29vh;\n\n  border: 0.1852vh solid #ffffff2b;\n  margin-top: 2vh;\n  align-items: flex-end;\n  padding: 0.5vh;\n  height: 20vh;\n}\n\n#app .dice-game__result-roll .roll-img {\n  display: none;\n}\n\n#app .dice-game__result-roll .roll {\n  width: 28vh;\n  height: 3vh;\n  background: green;\n  display: flex;\n  flex-direction: row;\n  font-size: 1.7vh;\n  font-weight: 400;\n  margin: 0;\n  margin-right: -0.2vh;\n}\n\n#app .dice-game__result-roll .roll:before {\n  content: \"\u0431\u0440\u043e\u0441\u0438\u0442\u044c [\";\n}\n\n#app .dice-game__result-roll .roll:after {\n  content: \"\u0441\u0435\u043a. ]\";\n}\n\n#app .dice-game__result-roll .roll .value {\n  position: relative;\n  margin: 0 1vh;\n}\n\n#app .dice-game__result-roll .text {\n  display: none;\n}\n\n#app .dice-game__money img:first-child {\n  display: none;\n}\n\n#app .dice-game__money .data .value img {\n  display: block;\n  margin-bottom: 0;\n}\n\n#app .dice-game__money .data {\n  display: flex;\n  justify-content: flex-start;\n  align-items: center;\n  margin: 0;\n}\n\n#app .dice-game__money .data .value {\n  display: flex;\n  align-items: center;\n  margin: 0;\n  color: #30851a;\n  \n  font-size: 2.5vh;\n}\n\n#app .dice-game__money .data > div,\n#app .dice-game__player-status--money,\n#app .dice-game__player-card .name,\n#app .dice-game__player-icon {\n  font-size: 1.5vh;\n  font-weight: 400;\n  color: #ffffff;\n}\n\n#app .dice-game__money .data > div {\n  display: flex;\n}\n#app .dice-game__player-card img:first-child {\n  opacity: 0;\n}\n\n#app .dice-game__money .data .text:after {\n  content: \":\";\n}\n\n#app .dice-game__money:before {\n\n}\n\n#app .dice-game__money:first-child {\n  display: flex;\n  align-items: center;\n}\n\n#app .dice-game__player-status--money {\n  display: none;\n}\n\n#app .dice-game__players > div:first-child .dice-game__player-status--money {\n  position: absolute;\n  top: 7vh;\n  left: 1.5vh;\n  background: none;\n  display: flex;\n  width: auto;\n  color: #30851a;\n  margin-left: 0.2vh;\n  font-size: 2.5vh;\n}\n\n#app\n  .dice-game__players\n  > div:first-child\n  .dice-game__player-status--money:before {\n  content: \"\u0412\u0430\u0448\u0430 \u0441\u0442\u0430\u0432\u043a\u0430:\";\n  color: #ffffff;\n  font-size: 1.5vh;\n}\n\n#app .dice-game__player-status--money img {\n  margin-bottom: 0;\n}\n\n#app .dice-game__block:last-child {\n  margin-top: 5vh;\n}\n\n#app .dice-game__player-card {\n  display: flex;\n  flex-direction: row-reverse;\n  justify-content: space-between;\n  padding: 0;\n  background: none;\n  height: auto;\n  width: 28vh;\n}\n\n#app .dice-game__player-card .type {\n  display: none;\n}\n\n#app .dice-game__player-card .name {\n  margin: 0;\n}\n\n#app .dice-game__player-card .name,\n#app .dice-game__player-icon {\n  font-size: 2vh;\n}\n\n#app .dice-game__player-icon {\n  background: none;\n  display: flex;\n  justify-content: flex-end;\n}\n\n#app .dice-game__player-icon:before {\n  \n  margin-right: 1.2vh;\n}\n\n#app .dice-game__player {\n  margin-top: 0;\n}\n\n#app .dice-game__content {\n  \n}\n\n#app .dice-game__result-roll .roll:hover {\n  background: #7d7c7d;\n}\n\n#app .dice-game__player-status {\n  margin-left: -6.5vh;\n}\n#app .dice-game__player-status--text {\n  background: none;\n  filter: grayscale(1);\n}\n\n#app .dice-game__result-data .dice {\n  transform: scale(0.8);\n}\n\n#app .dice-game__result-data .dice:last-child {\n  right: 2.78vh;\n  bottom: 4.93vh;\n}\n\n#app .dice-game__result-data .dice:first-child {\n  top: -15.39vh;\n  left: 2.5vh;\n}\n\n#app .dice-game__result-data .number {\n  line-height: normal;\n  width: 28vh;\n  height: 3vh;\n  background: #7d7c7d;\n  display: flex;\n  flex-direction: row;\n  font-size: 1.7vh;\n  font-weight: 400;\n  margin: 0;\n  margin-right: -0.2vh;\n  justify-content: center;\n  align-items: center;\n}\n\n#app .dice-game__result-data .number:before {\n  content: \"\u0443 \u0432\u0430\u0441 \u0432\u044b\u043f\u0430\u043b\u043e\";\n}\n\n#app .dice-sa.dice-window {\n  border-radius: 0;\n  background: #121112;\n  padding: 0.5vh;\n}\n\n#app .dice-sa .dice__title {\n  top: -3.4vh;\n  transform: none;\n  left: 0;\n  background: #121112;\n  width: 38.24vh;\n  text-align: center;\n  margin: 0 !important;\n  font-size: 1.5vh;\n  padding: 0.5vh 0;\n}\n\n#app .dice-sa__list {\n  margin: 0;\n}\n\n#app .dice-sa__item {\n  border-radius: 0;\n  background: none;\n  justify-content: center;\n  align-items: center;\n  gap: 1vh;\n  border: 0.1852vh solid transparent;\n}\n\n#app .dice-sa__item:hover {\n  border: 0.1852vh solid #ffffff9c;\n}\n\n#app .dice-sa__item:hover .dice-sa__item-text {\n  color: white;\n}\n\n#app .dice-sa__item-name {\n  color: #ffffff99;\n}\n\n#app .dice-sa__item:hover .dice-sa__item-name,\n#app .dice-sa__item:hover .dice-sa__item-price {\n  color: white;\n}\n\n#app .dice-sa__item-price,\n#app .dice-sa__item-text {\n  font-weight: 400;\n  display: flex;\n  gap: 0.5vh;\n  color: #ffffff99;\n}\n\n#app .dice-sa__item-price:before,\n.dice-sa__item-text:before {\n  content: \"[\";\n}\n\n#app .dice-sa__item-price:after,\n#app .dice-sa__item-text:after {\n  content: \"]\";\n}\n\n#app .dice-sa__item-price img {\n  margin-bottom: 0.1vh;\n}\n\n#app .dice-sa__item-price .ruble {\n  display: none;\n}\n\n#app .dice-sa.dice-window {\n  border-radius: 0;\n  background: #121112;\n  padding: 0.5vh;\n}\n\n#app .dice-sa__list {\n  margin: 0;\n}\n\n#app .dice-sa__item {\n  border-radius: 0;\n  background: none;\n  justify-content: center;\n  align-items: center;\n  gap: 1vh;\n  border: 0.1852vh solid transparent;\n}\n\n#app .dice-sa__item:hover {\n  border: 0.1852vh solid #ffffff9c;\n}\n\n#app .dice-sa__item:hover .dice-sa__item-text {\n  color: white;\n}\n\n#app .dice-sa__item-name {\n  color: #ffffff99;\n}\n\n#app .dice-sa__item:hover .dice-sa__item-name,\n#app .dice-sa__item:hover .dice-sa__item-price {\n  color: white;\n}\n\n#app .dice-sa__item-price,\n#app .dice-sa__item-text {\n  font-weight: 400;\n  display: flex;\n  gap: 0.5vh;\n  color: #ffffff99;\n}\n\n#app .dice-sa__item-price:before,\n.dice-sa__item-text:before {\n  content: \"[\";\n}\n\n#app .dice-sa__item-price:after,\n#app .dice-sa__item-text:after {\n  content: \"]\";\n}\n\n#app .dice-sa__item-price img {\n  margin-bottom: 0.1vh;\n}\n\n#app .dice-sa__item-price .ruble {\n  display: none;\n}\n\n#app .dice-queries.dice-window {\n  border-radius: 0;\n  background: #121112;\n  \n  padding: 1vh;\n  width: 70vh;\n}\n\n#app .dice-queries.dice-window .dice__title,\n#app .dice-modal__title {\n  top: -3.4vh;\n  transform: none;\n  left: 0;\n  background: #121112;\n  width: 70vh;\n  text-align: center;\n  margin: 0 !important;\n  font-size: 1.5vh;\n  padding: 0.2vh 0;\n  transform: scale(1, 1.5);\n}\n#app .dice-queries.dice-window .dice__content {\n  justify-content: center;\n  flex-direction: column;\n  align-items: center;\n  display: flex;\n}\n#app .dice-queries__list-wrapper {  \n  width: 68vh;\n  margin-left: 0px;\n  padding-right: 1vh;\n}\n\n#app .dice-queries.dice-window .dice__close {\n  top: -3.5vh;\n  z-index: 2;\n  right: 0.2vh;\n}\n\n#app .dice-queries__list {\n  margin: 0;\n  padding: 0 !important;\n}\n\n#app .dice-queries__list .simplebar-content {\n  padding: 0 !important;\n}\n\n#app .dice-queries__item {\n  border-radius: 0;\n  background: none;\n  border: 0.3vh solid #ffffff2b;\n  border-left-color: rgb(13 153 204);\n  width: 100%;\n  min-height: 18vh;\n  padding: 1vh 1.85vh;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: flex-start;\n}\n\n#app .dice-queries__item-title .icon {\n  display: none;\n}\n\n#app .dice-queries__item-title .name {\n  margin: 0;\n}\n\n#app .dice-queries__item-title .name span {\n  display: none;\n}\n\n#app .dice-queries__item-bet {\n  display: flex;\n  justify-content: flex-start;\n  margin: 0.5vh 0;\n}\n\n#app .dice-queries__item-title .name,\n#app .dice-queries__item-bet .text,\n#app .dice-queries__item-bet .value,\n#app .dice-queries__item-player .name,\n#app .dice-queries__item-players:before,\n#app .dice-queries__item-players--connect .text,\n#app .dice__button .text {\n  font-size: 1.5vh;\n  font-weight: 400;\n  transform: scale(1, 1.5);\n  \n}\n\n#app .dice-queries__item-bet .value img {\n  \n  height: 1.2vh;\n  width: 1.5vh;\n}\n\n#app .dice-queries__item-bet .text:after {\n  content: \":\";\n}\n\n#app .dice-queries__item-title .name:after {\n  \n}\n\n#app .dice-queries__item-bet .value {\n  color: #30851a;\n  margin-top: 0.1vh;\n  font-size: 2.5vh;\n}\n\n#app .dice-queries__item-bet .text {\n  color: #fff;\n  display: flex;\n}\n\n#app .dice-queries__item-players > div:first-child {\n  position: absolute;\n  display: block;\n  top: 5.3vh;\n  left: -100%;\n}\n\n#app .dice-queries__item-players > div:first-child .name:before {\n  content: \"\u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0438\u043b:\";\n  margin-right: 1vh;\n}\n\n#app .dice-queries__item-players:before {\n  content: \"\u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u043b\u0438\u0441\u044c:\";\n  color: white;\n  margin-bottom: 0.5vh;\n}\n\n#app .dice-queries__item-player {\n  \n  background: none;\n  border-radius: 0;\n  padding: 0;\n  height: auto;\n}\n\n#app .dice-queries__item-player:after {\n  content: \"/\";\n}\n\n#app .dice-queries__item-player img:first-child,\n#app .dice-queries__item-player img.type,\n#app .dice-queries__item-players--connect img,\n#app .dice__button img {\n  display: none;\n}\n\n#app .dice-queries__item-player .name {\n  margin: 0;\n  display: flex;\n  gap: 0.5vh;\n  color: #e2bd63;\n}\n\n#app .dice-queries__item-players > div:first-child .name {\n  color: white;\n}\n\n#app .dice-queries__item-players {\n  margin-top: 2.6vh;\n  display: flex;\n  align-items: flex-start;\n  flex-direction: column;\n  position: relative;\n  left: 50%;\n  top: -8.12vh;\n  width: 50%;\n}\n\n#app .dice-queries__item-players--connect {\n  position: absolute;\n  top: 8vh;\n  left: -31.4vh;\n  border-radius: 0;\n  background: none;\n  border: 0.3vh solid #ffffff2b;\n\n  box-shadow: none;\n  width: 77%;\n}\n\n#app .dice-queries__item-players--connect .text {\n  color: white;\n}\n\n#app .dice-queries__item-players--connect:hover .text {\n  \n}\n\n#app .dice-queries__item-players--connect:hover {\n  background: green;\n  border: 0.3vh solid green;\n}\n\n#app .dice__button {\n  border-radius: 0;\n  background: none;\n  border: 0.3vh solid #ffffff2b;\n  box-shadow: none;\n  padding: 1vh;\n  width: 40%;\n  \n  position: relative;\n  \n}\n\n#app .dice-modal .dice__button {\n  bottom: -6vh;\n}\n\n#app .dice__button:hover {\n  border: 0.3vh solid #ffffff;\n}\n\n#app .dice-game__result-data {\n  margin: 0;\n}\n#app .dice-modal__container {  \n  width: 70vh;\n  height: 105%;\n  top: 0;\n  left: 0;\n}\n#app .dice-modal {\n  border-radius: 0;\n  background: #121112;\n  padding: 3vh;\n  width: 100%;\n  height: 100%;\n}\n\n#app .dice-modal__title {\n  position: absolute;\n  line-height: 1.94vh;\n}\n\n#app .dice-modal__content {\n\n  align-items: center;\n  padding: 2vh 0 0;\n}\n\n#app .dice-modal__content > div {\n  margin: 0;\n}\n\n#app .dice-modal__content > div:nth-child(3) {\n  padding: 3vh 0 0;\n}\n#app .dice-modal__content > div:nth-child(5) {\n  padding: 4vh 0 0;\n}\n\n#app .dice-modal__title2:before,\n#app .dice-modal__content > div:nth-child(1):after {\n  content: \"\";\n  width: 100%;\n  background: #ffffff26;\n  position: absolute;\n  top: 13.5vh;\n  left: 2.5vh;\n  height: 0.25vh;\n}\n\n#app .dice-modal__content > div:nth-child(1):after {\n  top: 3.5vh;\n  height: 0.2vh;\n}\n\n#app .dice-modal__content > div:nth-child(3):before {\n  top: 23.5vh;\n}\n\n#app .dice-modal__content > div:nth-child(5):before {\n  top: 31.5vh;\n}\n\n#app .dice-types__item,\n#app .dice-players__item {\n  border-radius: 0;\n  background: #262626;\n  justify-content: center;\n  align-items: center;\n}\n\n#app .dice-types__item.selected,\n#app .dice-players__item.selected {\n  background: green;\n}\n\n#app .dice-players__item:hover,\n#app .dice-types__item:hover {\n  background: #646464;\n}\n\n#app .dice-types__item .icon,\n#app .dice-types__item .icon-hover,\n#app .dice-types__item .ok,\n#app .dice-players__item .ok {\n  display: none;\n}\n\n#app .dice-types__item .name,\n#app .dice-players__item {\n  color: white;\n  font-size: 1.5vh;\n}\n\n#app .dice-types__item .name {\n  margin: 0;\n}\n\n#app .dice__input {\n  height: 4vh;\n  padding: 1vh 1.39vh 0;\n  justify-content: space-between;\n  transition-duration: 0.25s;\n\n  border-radius: 0.8vh;\n  background: #000000;\n  border: 0.1852vh solid #ffffffb0;\n  margin: 0.5vh 0 0;\n}\n#app .dice__input--placeholder {  \n  font-family: \"GothamPro\";\n  height: 4vh;\n  padding-top: 1.39vh;\n  padding-left: 1.6vh;\n  left: 0;\n  top: 0.5vh;\n}\n\n#app .casino-rullet-confirm-bet {\n  background-color: var(--bg-60);\n  padding: 2vh;\n  border-radius: 1vh;\n}\n#app .casino-rullet-confirm-bet__button {  \n  border-radius: 1vh;\n}\n\n#app .roll-prizes__item--icon {\n  filter: grayscale(1) contrast(2);\n}\n#app .roll-lever__lever {  \n  background: none;\n  background-color: var(--bg-80);\n}\n#app .roll-lever__lever--main,\n#app .roll-result__bg {\n  filter: grayscale(1);\n}\n\n#app .music,\n#app .music-modal--container {\n  background: none;\n  background-color: var(--bg-80);\n}\n#app .music-modal--container {\n  box-shadow: 0 0 20vh var(--color-30);\n}\n#app .music-modal__button {\n  background-color: var(--color) !important;\n  color: var(--bg) !important;\n}\n#app .music_with-hover .music-modal__button:hover {\n  box-shadow: 0 1.11vh 2.04vh var(--color-30);\n}\n\n#app .report__content {\n  background: none;\n  background-color: var(--add-bg);\n  border-radius: 0;\n  border: 0.3704vh solid #797778;\n  padding: 0;\n }\n .report-main {\n  grid-gap: 0 !important;\n  grid-template-columns: 31.6vh 52vh !important;\n }\n .report-title {\n  background: #797778;\n  font-size: 1.5741vh !important;\n  font-weight: 700 !important;\n  padding: 0.8333vh 0 0.8333vh 0.8333vh !important;\n }\n .report-button {\n  background-color: var(--color-buttom-active) !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  border-bottom: 0.4630vh solid rgb(255 255 255 / 10%) !important;\n  bottom: 1vh !important;\n  left: 1vh;\n  font-weight: 700;\n  font-size: 1.5vh !important;\n  width: 93% !important;\n }\n #app .report-button--overlay {\n  display: none;\n }\n .report-button:hover .repot-button-title {\n  color: #ffb200;\n }\n .report-side,\n .report-side__content {\n  padding: 0 !important;\n }\n .report-popularity {\n  margin-top: 0 !important;\n }\n .report-popularity__search {\n  border-radius: 0 !important;\n  border: 0.3704vh solid #797778 !important;\n  width: 107%;\n }\n .report-side__control .button.close {\n  background: #797778 !important;\n  border-radius: 0 !important;\n  height: 3.5vh !important;\n  top: 0 !important;\n }\n .report-appeal__list {\n  margin-right: 1vh;\n  margin-left: 1vh;\n }\n #app .report-chat__messages {  \n  height: 50.9vh;\n }\n #app .report-appeal__item {\n  border-radius: 0 !important;\n  border: 0 !important;\n  padding: 1vh !important;\n  border-left: 0.4630vh solid rgb(255 255 255 / 10%) !important;\n }\n #app .report-appeal__item:hover {\n  border-radius: 0 !important;\n  box-shadow: none !important;\n }\n .report-appeal__item:hover .data-meta .name,\n .report-appeal__item:hover .text,\n .report-appeal__item:hover .data-time,\n .report-appeal__item:hover .data-meta .online {\n  color: #000 !important;\n }\n .report-chat__title {\n  border-bottom: 0.3704vh solid #797778 !important;\n }\n .report-chat__input {\n  border-top: 0.3704vh solid #797778 !important;\n }\n .report-popularity__item {\n  border-radius: 0 !important;\n  border: 0 !important;\n  padding: 1vh !important;\n  border-right: 0.4630vh solid rgb(255 255 255 / 10%) !important;\n }\n .report-popularity__item.active:hover {\n  box-shadow: none !important;\n }\n #app .report-popularity__item.active {\n  background: #000 !important;\n }\n .report-popularity__item.active .hint,\n .report-popularity__item.active .title {\n  color: #fff !important;\n }\n .report-popularity__item.active .text {\n  color: #ffffff73 !important;\n }\n .report-popularity__item.active .title svg {\n  fill: #fff !important;\n }\n .report-popularity__list {\n  margin-left: 1vh;\n  margin-right: 1vh;\n }\n #app .report-right {\n  border-radius: 0;\n  border: 0;\n  border-right: 0.3704vh solid #797778;\n  border-left: 0.3704vh solid #797778;\n  background: none;\n  margin-left: 0;\n }\n .report-modal__button:hover,\n .report-modal__button.disable:hover {\n  box-shadow: 0 0 0 transparent !important;\n }\n .report-modal--title {\n  border-bottom: 0.3704vh solid #797778 !important;\n }\n .report-modal__categories .button {\n  border-radius: 0 !important;\n  border: 0 !important;\n  border-bottom: 0.4630vh solid rgb(255 255 255 / 10%) !important;\n }\n .report-modal__categories .button.active,\n .report-modal__categories .button:hover {\n  border-radius: 0 !important;\n }\n .report-modal__categories .button.active {\n  background-color: var(--color-buttom-active) !important;\n  border-bottom: 0.4630vh solid rgb(255 255 255 / 10%) !important;\n }\n .report-modal__categories .button:hover {\n  border-bottom: 0.4630vh solid rgb(0 128 0 / 40%) !important;\n }\n .report-modal textarea {\n  border-radius: 0 !important;\n  border: 0.3704vh solid #797778 !important;\n }\n .report-modal__button {\n  background-color: var(--color-buttom-active) !important;\n  color: var(--add-text) !important;\n  border-radius: 0 !important;\n  border-bottom: 0.4630vh solid rgb(255 255 255 / 10%) !important;\n  font-weight: 700;\n  font-size: 1.5vh !important;\n }\n .report-modal__button:hover {\n  color: #ffb200 !important;\n }\n\n#app .admin-panel {\n  background: none;\n  background-color: var(--bg-80);\n  border-radius: 0;\n}\n#app .admin-menu__item--overlay,\n#app .admin-bottom__tabs .tab:hover {\n  background-color: var(--color-30) !important;\n  color: var(--color) !important;\n}\n#app .admin-menu__item.active, \n#app .admin-menu__item.active:hover,\n#app .admin-bottom__data .data-name .id,\n#app .admin-bottom__tabs .tab.active,\n#app .admin-bottom__data .button:hover {\n  background-color: var(--color) !important;\n}\n#app .admin-menu__item.active .text, \n#app .admin-menu__item.active:hover .text,\n#app .admin-bottom__data .data-name .id,\n#app .admin-bottom__tabs .tab.active {\n  color: var(--bg) !important;\n}\n#app .admin-menu__item.active svg, \n#app .admin-menu__item.active:hover svg, \n#app .admin-menu__item.active img, \n#app .admin-menu__item.active:hover img,\n#app .admin-bottom__data .button:hover svg {\n  fill: var(--bg);\n}\n#app .admin-menu__item,\n#app .admin-bottom__tabs .tab {\n  border-radius: 0;\n}\n\n#app .auction--container {\n  width: 120vh;   \n  background: none;\n  background-color: var(--bg-80);\n}\n#app .auction-content {\n  width: calc(100% - 7%);\n}\n#app .auction-lots__card {\n  width: 46.35%;\n  flex: none;\n}\n#app .auction-lots__card:nth-child(n+3) {  \n  margin-top: 1.48vh;\n}\n\n#app .black-market {\n  background: none;\n}\n#app .black-market__container {\n  background-color: var(--bg-60);\n  padding: 2vh;\n  border-radius: 1vh;\n  right: 3vh;\n}\n#app .black-market__button {\n  border-radius: 1vh;\n}\n\n#app .game-text--data .title,\n#app .connect__content {\n  font-family: \"BankGothic\";\n  font-weight: 500;\n  text-shadow: 0 -0.3704vh 0 rgb(0 0 0 / 50%), 0 -0.3704vh 0 rgb(0 0 0 / 50%),\n    0 0.3704vh 0 rgb(0 0 0 / 50%), 0 0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh 0 0 rgb(0 0 0 / 50%), 0.3704vh 0 0 rgb(0 0 0 / 50%),\n    -0.3704vh 0 0 rgb(0 0 0 / 50%), 0.3704vh 0 0 rgb(0 0 0 / 50%),\n    -0.0926vh -0.3704vh 0 rgb(0 0 0 / 50%), 0.0926vh -0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.0926vh 0.3704vh 0 rgb(0 0 0 / 50%), 0.0926vh 0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh -0.0926vh 0 rgb(0 0 0 / 50%), 0.3704vh -0.0926vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh 0.0926vh 0 rgb(0 0 0 / 50%), 0.3704vh 0.0926vh 0 rgb(0 0 0 / 50%),\n    -0.1852vh -0.3704vh 0 rgb(0 0 0 / 50%), 0.1852vh -0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.1852vh 0.3704vh 0 rgb(0 0 0 / 50%), 0.1852vh 0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh -0.1852vh 0 rgb(0 0 0 / 50%), 0.3704vh -0.1852vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh 0.1852vh 0 rgb(0 0 0 / 50%), 0.3704vh 0.1852vh 0 rgb(0 0 0 / 50%),\n    -0.2778vh -0.3704vh 0 rgb(0 0 0 / 50%), 0.2778vh -0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.2778vh 0.3704vh 0 rgb(0 0 0 / 50%), 0.2778vh 0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh -0.2778vh 0 rgb(0 0 0 / 50%), 0.3704vh -0.2778vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh 0.2778vh 0 rgb(0 0 0 / 50%), 0.3704vh 0.2778vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh -0.3704vh 0 rgb(0 0 0 / 50%), 0.3704vh -0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh 0.3704vh 0 rgb(0 0 0 / 50%), 0.3704vh 0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh -0.3704vh 0 rgb(0 0 0 / 50%), 0.3704vh -0.3704vh 0 rgb(0 0 0 / 50%),\n    -0.3704vh 0.3704vh 0 rgb(0 0 0 / 50%), 0.3704vh 0.3704vh 0 rgb(0 0 0 / 50%);\n}\n\n#app .game-text--background,\n#app .connect__background {\n  display: none;\n}\n\n#app .game-text--content.bottom {\n  bottom: 7.15vh;\n}\n\n#app .game-text--data .title > div {\n  font-size: 5vh !important;\n}\n\n#app .right-type .game-text--data .title > div {\n  font-size: 12vh !important;\n}\n\n#app .right-type .game-text--data .title {\n  font-family: \"PricedownRus\" !important;\n  text-transform: lowercase;\n  text-align: right;\n  letter-spacing: 0.03em;\n  transform: scale(1, 0.65);\n  text-shadow: -0 -0.5556vh 0 rgba(0, 0, 0, 0.3), 0 -0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0 0.5556vh 0 rgba(0, 0, 0, 0.3), 0 0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh -0 0 rgba(0, 0, 0, 0.3), 0.5556vh -0 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh 0 0 rgba(0, 0, 0, 0.3), 0.5556vh 0 0 rgba(0, 0, 0, 0.3),\n    -0.0926vh -0.5556vh 0 rgba(0, 0, 0, 0.3), 0.0926vh -0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.0926vh 0.5556vh 0 rgba(0, 0, 0, 0.3), 0.0926vh 0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh -0.0926vh 0 rgba(0, 0, 0, 0.3), 0.5556vh -0.0926vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh 0.0926vh 0 rgba(0, 0, 0, 0.3), 0.5556vh 0.0926vh 0 rgba(0, 0, 0, 0.3),\n    -0.1852vh -0.5556vh 0 rgba(0, 0, 0, 0.3), 0.1852vh -0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.1852vh 0.5556vh 0 rgba(0, 0, 0, 0.3), 0.1852vh 0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh -0.1852vh 0 rgba(0, 0, 0, 0.3), 0.5556vh -0.1852vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh 0.1852vh 0 rgba(0, 0, 0, 0.3), 0.5556vh 0.1852vh 0 rgba(0, 0, 0, 0.3),\n    -0.2778vh -0.5556vh 0 rgba(0, 0, 0, 0.3), 0.2778vh -0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.2778vh 0.5556vh 0 rgba(0, 0, 0, 0.3), 0.2778vh 0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh -0.2778vh 0 rgba(0, 0, 0, 0.3), 0.5556vh -0.2778vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh 0.2778vh 0 rgba(0, 0, 0, 0.3), 0.5556vh 0.2778vh 0 rgba(0, 0, 0, 0.3),\n    -0.3704vh -0.5556vh 0 rgba(0, 0, 0, 0.3), 0.3704vh -0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.3704vh 0.5556vh 0 rgba(0, 0, 0, 0.3), 0.3704vh 0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh -0.3704vh 0 rgba(0, 0, 0, 0.3), 0.5556vh -0.3704vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh 0.3704vh 0 rgba(0, 0, 0, 0.3), 0.5556vh 0.3704vh 0 rgba(0, 0, 0, 0.3),\n    -0.4630vh -0.5556vh 0 rgba(0, 0, 0, 0.3), 0.4630vh -0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.4630vh 0.5556vh 0 rgba(0, 0, 0, 0.3), 0.4630vh 0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh -0.4630vh 0 rgba(0, 0, 0, 0.3), 0.5556vh -0.4630vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh 0.4630vh 0 rgba(0, 0, 0, 0.3), 0.5556vh 0.4630vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh -0.5556vh 0 rgba(0, 0, 0, 0.3), 0.5556vh -0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh 0.5556vh 0 rgba(0, 0, 0, 0.3), 0.5556vh 0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh -0.5556vh 0 rgba(0, 0, 0, 0.3), 0.5556vh -0.5556vh 0 rgba(0, 0, 0, 0.3),\n    -0.5556vh 0.5556vh 0 rgba(0, 0, 0, 0.3), 0.5556vh 0.5556vh 0 rgba(0, 0, 0, 0.3) !important;\n}\n\n#app .game-text--data .r {\n  color: #b4191d;\n}\n#app .game-text--data .y {\n  color: #e2bd63;\n}\n#app .game-text--data .w {\n  color: #e8e6fa;\n}\n#app .game-text--content.right .game-text--data .title .w,\n#app .game-text--data .b {\n  color: #4b59be;\n}\n#app .game-text--data .g {\n  color: #36662c;\n}\n\n#app .player-interaction__container {\n  background: none;\n  background-color: var(--bg-60);\n}\n#app .player-interaction__inner {\n  background-color: var(--bg);\n}\n#app .player-interaction__container:before,\n#app .player-interaction__container:after {\n  background: none !important;\n}\n#app .player-interaction-layer {\n  background-color: var(--bg-60);\n}\n#app .player-interaction-favorite {\n  background-color: var(--bg-60);\n}\n#app .player-interaction-favorite:hover {\n  background-color: var(--bg);\n}\n#app .player-interaction__title {\n  font-weight: 500;\n}\n\n#app .death {\n  background: none;\n}\n#app .death-container {\n  position: absolute;\n  bottom: 16vh;\n}\n#app .death-desc {\n  font-size: 0;\n}\n#app .death-waves {\n  display: none;\n}\n\n#app .authorization,\n#app .authorization__gradient {\n  background: none;\n}\n#app .login-auth:before {\n  content: \"\";\n  background: url(Nelacoste-mods/img/interfaces/auth.png);\n  background-repeat: no-repeat;\n  background-size: 100%;\n  position: absolute;\n  bottom: 5.4vh;\n  right: -11.65vh;\n  z-index: -2;\n  \n  width: 47.4074vh;\n  height: 47.4074vh;\n}\n#app .registration-form:before {\n  content: \"\";\n  background: url(Nelacoste-mods/img/interfaces/reg-1.png);\n  background-repeat: no-repeat;\n  background-size: 100%;\n  position: absolute;\n  top: 29vh;\n  left: -8vh;\n  z-index: -2;\n  width: 37.6vh;\n  height: 58.6vh;\n  \n}\n#app .registration-personalization:before {\n  content: \"\";\n  background: url(Nelacoste-mods/img/interfaces/reg-2.png);\n  background-repeat: no-repeat;\n  background-size: 100%;\n  position: absolute;\n  top: -8vh;\n  left: -5vh;\n  z-index: -2;\n  width: 75vh;\n  height: 77vh;\n  \n}\n#app .registration-bonuses:before {\n  content: \"\";\n  background: url(Nelacoste-mods/img/interfaces/reg-3.png);\n  background-repeat: no-repeat;\n  background-size: 100%;\n  position: absolute;\n  top: -22.2vh;\n  left: -13vh;\n  z-index: -2;\n  width: 47.4074vh;\n  height: 47.4074vh;\n}\n#app .login-code:before {\n  content: \"\";\n  background: url(Nelacoste-mods/img/interfaces/login-code.png);\n  background-repeat: no-repeat;\n  background-size: 100%;\n  position: absolute;\n  top: -5.8vh;\n  left: 0.5vh;\n  z-index: -2;\n  width: 47.2vh;\n  height: 37vh;\n}\n#app .login-code {\n  position: absolute;\n  bottom: 27vh;\n  left: 10vh;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n#app .login-auth {\n  position: absolute;\n  bottom: 17.1vh;\n  left: 22.8vh;\n}\n#app .registration-personalization {  \n  width: 64.5vh;\n  position: absolute;\n  bottom: 5vh;\n}\n#app .registration-bonuses {  \n  width: 23.4vh;\n  position: absolute;\n  bottom: 21vh;\n  display: flex;\n  align-items: center;\n}\n#app .login-head__subtitle,\n#app .login-head__username:before,\n#app .registration__title {\n  display: none;\n}\n\n#app .login-head__username,\n#app .authorization-field {\n  height: 5vh;\n  box-sizing: border-box;\n  border: 0.19vh solid rgba(24, 25, 35, 1);\n  border-radius: 1.5vh;\n\n  color: #ffffff;\n  width: 23.4vh;\n  position: relative;\n  \n  font-family: var(--font-famaly-all);\n}\n#app .login-head__title,\n#app .login-head__username,\n#app .authorization-field__input,\n#app .authorization-field__lang {\n  font-size: 1.8vh;\n  font-weight: 400;\n}\n#app .login-head__title {\n  width: 50vh;\n  display: flex;\n  justify-content: center;\n}\n#app .login-head__username {\n  padding-left: 4.5vh;\n}\n#app .login-head {  \n  margin: 0;\n}\n#app .login-auth .authorization-field {\n  margin-top: 4.5vh;\n}\n#app .login-form,\n#app .registration-form {\n  width: 23.4vh;\n  display: flex;\n  align-items: center;\n}\n#app .login-form__input {\n  display: flex;\n  align-items: center;\n}\n#app .login-form__suggestion {\n  margin-top: 0;\n  margin-bottom: 0.6vh;\n  width: 13vh;\n  opacity: 0;\n}\n#app .authorization-field__icon {\n  right: 1.5vh;\n}\n#app .authorization-field__box {\n  border: none;  \n  border-radius: 1.5vh;\n  padding-top: 0.6vh;\n}\n#app .login-head-icon {\n  display: none;\n}\n#app .login-code .login-head-icon {\n  display: flex;\n  position: absolute;\n  top: 8.75vh;\n  left: 14.2vh;\n  width: 2.5vh;\n  height: 2.5vh;\n}\n#app .login-form__code {\n  width: 50vh;\n  bottom: -3vh;\n}\n#app .authorization-field__lang {\n  line-height: 5vh;\n  margin-bottom: 0;\n  top: -0.2vh;\n  right: -0.2vh;\n\n  width: 4.98vh;\n  height: 4.98vh;\n  text-align: center;\n  background: #181923;\n  border-radius: 1.5vh;\n}\n#app .authorization-field__input {\n  padding-left: 4.5vh;\n  padding-right: 5vh;\n  color: #ffffffd6 !important;\n  font-size: 1.3vh;\n  border: none !important;\n  font-family: var(--font-famaly-all);\n}\n#app .authorization-field__input-placeholder {\n  opacity: 0;\n}\n#app .authorization-field__error {\n  bottom: -3.5vh;\n  text-align: center;\n  font-style: normal;\n  width: 100%;\n}\n#app .registration-form__input .authorization-field__error {\n  bottom: -2vh;\n}\n#app .registration-bonuses__input .authorization-field__input {\n  padding-left: 1.2vh;\n}\n#app .login-form__button,\n#app .registration-form__button,\n#app .registration-personalization__button,\n#app .registration-bonuses__button {\n  width: 13.5vh;\n  margin-bottom: 1.3vh;\n  border-radius: 1.5vh;\n  background: linear-gradient(300deg, #ffc539, #ff7318) !important;\n  color: white !important;\n  text-transform: capitalize;\n\n  height: 5vh;\n  font-family:  var(--font-famaly-all);\n  font-size: 2.04vh;\n  font-weight: 500;\n  line-height: 1.5vh;\n  opacity: 1;\n  transition: all .35s ease;\n}\n#app .registration-personalization__button {\n  width: 20vh;\n}\n#app .registration-bonuses__button {\n  width: 20vh;\n  margin-top: 2vh;\n  height: 6vh;\n  padding-top: 1.3vh;\n  text-transform: inherit;\n}\n\n#app .login-form__button,\n#app .registration-form__button-text,\n#app .registration-bonuses__button-text {    \n  color: white !important;\n  opacity: 1;\n}\n\n#app .registration-form__button-background,\n#app .registration-bonuses__button-background {  \n  display: none;\n}\n#app .login-form__button:hover,\n#app .registration-form__button:hover,\n#app .registration-personalization__button:hover,\n#app .registration-bonuses__button:hover {\n  opacity: 1;\n  background: linear-gradient(0deg, rgba(0, 0, 0, 0.25), rgba(0, 0, 0, 0.25)),\n    linear-gradient(30.58deg, #e9651b 10.45%, #f5be09 100%) !important;\n}\n#app .login-form__button:hover,\n#app .registration-form__button:hover .registration-form__button-text,\n#app .registration-personalization__button:hover,\n#app .registration-bonuses__button:hover .registration-bonuses__button-text {    \n  color: hsla(51, 46%, 92%, 0.251) !important;\n  opacity: 1;\n}\n#app .login-form__button_active,\n#app .registration-form__button_active,\n#app .registration-personalization__button_active,\n#app .registration-bonuses__button_active {\n  box-shadow: 0 1.11vh 2.04vh rgb(255 146 36 / 70%) !important;\n}\n#app .registration__title {\n  color: #ffffff;\n}\n#app .registration__title-icon {\n  display: none;\n}\n#app .registration .authorization-field {\n  margin-top: 4.8vh;\n  height: auto;\n}\n#app .registration-form__check {\n  margin-top: 3.2vh;\n}\n#app .registration-form__button {\n  margin-top: 2vh;\n}\n#app .registration {\n  margin-top: -10vh;\n  margin-left: 10vh;\n}\n#app .registration-form__input {\n  margin-top: 0;\n}\n#app .registration-form__confirm {\n  align-items: flex-start;\n  flex-direction: column;\n  line-height: 1.5vh;\n}\n#app .registration-form__term {\n  line-height: 1.5vh;\n}\n\n.login-form__suggestion-wrapper .login-form-push {\n  background-color: var(--bg-60);\n  border-radius: 1vh;\n}\n.login-form__suggestion-wrapper .login-form-push:before {\n  border-right-width: 1.11vh;\n  border-right-style: solid;\n  border-right-color:  var(--bg-60);\n  left: 0.05vh;\n  top: 0;\n  opacity: 1;\n}\n#app .registration-personalization-switcher__button {\n  \n  box-sizing: border-box;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  border-radius: 1.5vh;\n  cursor: pointer;\n  margin-left: 1.11vh;\n  transition-duration: .25s;\n  padding-top: 0px;\n  padding-bottom: 0px;\n  height: 5vh;\n  width: 31.6vh;\n  \n}\n#app .registration-personalization-switcher__text {\n  display: none;\n}\n#app .registration-personalization-switcher__icon {\n  width: 2vh;\n  height: 2vh;\n  margin: 0;\n}\n#app\n  .registration-personalization-switcher\n  > div.registration-personalization-switcher__button:first-child {\n  border: 0.19vh solid #527ff1;\n  background: none;\n  margin: 0;\n}\n#app\n  .registration-personalization-switcher\n  > div.registration-personalization-switcher__button_active:first-child {\n  background-color: #527ff1 !important;\n}\n#app\n  .registration-personalization-switcher\n  > div.registration-personalization-switcher__button:last-child {\n  border: 0.19vh solid #d152f1;\n  background: none;\n}\n#app\n  .registration-personalization-switcher\n  > div.registration-personalization-switcher__button_active:last-child {\n  background-color: #d152f1 !important;\n}\n#app .registration-personalization-switcher__icon {\n  fill: white;\n}\n#app .registration-personalization-item {\n  width: 15vh;\n  height: 16.85vh;\n  border-radius: 1.5vh;\n  border: 0.19vh solid #ffffff69;\n  background: none;\n  margin-right: 1.48vh;\n}\n#app .registration-personalization-item:nth-child(4n) {\n  margin-right: 0px;\n}\n#app .registration-personalization-item:hover {\n  border: 0.19vh solid #ffffff;\n  background: none !important;\n}\n#app .registration-personalization-item_active {\n  border: 0.19vh solid #ffb200 !important;\n  background: none !important;\n}\n#app .registration-personalization-item__skin {\n  \n  max-width: unset;\n  max-height: unset;\n}\n#app .registration-personalization-container {\n  width: 100%;\n  margin-top: 2vh;\n}\n#app .registration-personalization-switcher {\n  margin-top: 2vh;\n}\n\n#app .scrollable-container-thumb_type_2.scrollable-container-thumb_horizontal,\n#app .scrollable-container-thumb_type_3.scrollable-container-thumb_horizontal, \n#app .scrollable-container-thumb_type_4.scrollable-container-thumb_horizontal, \n#app .scrollable-container-thumb_type_5.scrollable-container-thumb_horizontal, \n#app .scrollable-container-thumb_type_6.scrollable-container-thumb_horizontal, \n#app .scrollable-container-thumb_type_7.scrollable-container-thumb_horizontal, \n#app .scrollable-container-thumb_type_8.scrollable-container-thumb_horizontal,\n#app .scrollable-container-thumb_type_2.scrollable-container-thumb_vertical, \n#app .scrollable-container-thumb_type_3.scrollable-container-thumb_vertical, \n#app .scrollable-container-thumb_type_4.scrollable-container-thumb_vertical, \n#app .scrollable-container-thumb_type_5.scrollable-container-thumb_vertical, \n#app .scrollable-container-thumb_type_6.scrollable-container-thumb_vertical, \n#app .scrollable-container-thumb_type_7.scrollable-container-thumb_vertical, \n#app .scrollable-container-thumb_type_8.scrollable-container-thumb_vertical  {\n  background-color: #feb900;\n}\n#app .scrollable-container_type_3 .scrollable-container__rail .scrollable-container__rail-background {\n  background-color: #260d16;\n\n}\n\n\n@font-face{font-family:'GothamPro Light';src:url(Nelacoste-mods/font/GothamPro-Light.ttf) format(\"truetype\");font-style:normal}\n@font-face{font-family:'GothamPro Light Italic';src:url(Nelacoste-mods/font/GothamPro-LightItalic.ttf) format(\"truetype\");font-style:normal}\n@font-face{font-family:'GothamPro Regular';src:url(Nelacoste-mods/font/GothamPro.ttf) format(\"truetype\");font-style:normal}\n@font-face{font-family:'GothamPro Italic';src:url(Nelacoste-mods/font/GothamPro.ttf) format(\"truetype\");font-style:normal}\n@font-face{font-family:'GothamPro Medium';src:url(Nelacoste-mods/font/GothamPro-Medium.ttf) format(\"truetype\");font-style:normal}\n@font-face{font-family:'GothamPro Bold';src:url(Nelacoste-mods/font/GothamPro-Bold.ttf) format(\"truetype\");font-style:normal}\n@font-face{font-family:'GothamPro Black';src:url(Nelacoste-mods/font/GothamPro-Black.ttf) format(\"truetype\");font-style:normal}\n@font-face{font-family:'GothamPro Black Italic';src:url(Nelacoste-mods/font/GothamPro-BlackItalic.ttf) format(\"truetype\");font-style:normal}\n#app .hud-radmir-wanted,body #app .hud-radmir-info,body #app .hud-radmir-speedometer{display:none!important}\n\n.nelacoste-mods-hud__weapon{right:22.3vh!important}\n.nelacoste-mods-hud__cash{right:4.65vh!important}\n.nelacoste-mods-hud__wanted{right:4.65vh!important}\n\n.nelacoste-mods-param{position:relative!important}\n.nelacoste-mods-param .nelacoste-mods-param__amount{position:absolute!important;left:0!important;right:0!important;top:50%!important;width:100%!important;margin:0!important;display:block!important;text-align:center!important;line-height:1!important;-webkit-transform:translateY(-40%)!important;transform:translateY(-40%)!important}\n.nelacoste-mods-hud__logo{top:3vh!important;right:4vh!important}\n.nelacoste-mods-logo__image,.nelacoste-mods-logo-2 .nelacoste-mods-logo__image{width:20.8vh!important;height:7.4vh!important}\n";
  const UI_FONT = 'GothamPro,"Open Sans",Arial,sans-serif';

  // ---------- notifications (nelacoste samp style, bottom right) ----------
  const NOTIFY_TITLE = "NELACOSTE MODS";
  const NOTIFY_BOTTOM = "2vh";   // distance from the bottom edge
  const NOTIFY_RIGHT = "2vh";    // distance from the right edge
  const NOTIFY_AVATAR = "Nelacoste-mods/img/avatar.png"; // optional avatar; "N" is drawn if the file is missing
  // style of the JSL toast: translucent white card, icon + script name + status, bottom right
  const NOTIFY_ICONS = {
    info: '<svg width="40" height="40" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="57" y="53" width="5" height="37" rx="2.5" fill="white"/><rect x="56" y="34" width="7" height="7" rx="3.5" fill="white"/><circle cx="60" cy="60" r="47.5" stroke="white" stroke-width="5"/></svg>',
    success: '<svg width="40" height="40" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="47.5" stroke="white" stroke-width="5"/><path d="M40 60L55 75L80 45" stroke="white" stroke-width="5" stroke-linecap="round"/></svg>',
    warning: '<svg width="40" height="40" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="47.5" stroke="white" stroke-width="5"/><path d="M45 45L75 75" stroke="white" stroke-width="5"/><path d="M75 45L45 75" stroke="white" stroke-width="5"/></svg>'
  };
  const NOTIFY_CSS = "#NM-toastWrapper{z-index:2147483000;pointer-events:none;-webkit-user-select:none;user-select:none;background:linear-gradient(323deg,#1f1f1f 0.19%,#26262600 57.93%);display:-webkit-flex;display:flex;-webkit-flex-direction:column-reverse;flex-direction:column-reverse;-webkit-align-items:flex-end;align-items:flex-end;width:100vw;height:100vh;padding:4vh;box-sizing:border-box;animation:NMfadein .25s forwards;position:fixed;bottom:0;right:0}" +
    ".NM-toast{box-sizing:border-box;background:#ffffff4d;border-radius:1vh;-webkit-align-items:center;align-items:center;min-width:21vh;max-width:46vh;margin-top:3vh;padding:1.3vh;display:-webkit-flex;display:flex;animation:NMfadein .25s,NMslidein .3s,NMfadeout .25s 2.5s forwards}" +
    ".NM-toast__icon{width:3.7vh;height:3.7vh;margin-right:1.3vh;display:-webkit-flex;display:flex;-webkit-flex:none;flex:none}.NM-toast__icon svg{width:100%;height:100%}" +
    ".NM-toast__content{-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;min-width:0}" +
    ".NM-toast__name{color:#fff;font-family:Open Sans,GothamPro,sans-serif;font-size:1.60085vh;font-style:normal;font-weight:600;line-height:2.13447vh}" +
    ".NM-toast__status{color:#ffffffb3;font-family:Open Sans,GothamPro,sans-serif;font-size:1.3vh;font-style:normal;font-weight:400;word-wrap:break-word}" +
    "@keyframes NMfadein{0%{opacity:0}}@keyframes NMfadeout{to{opacity:0}}@keyframes NMslidein{0%{transform:translateY(1vh)}}";
  let notifyBox = null;
  function notify(text, opts) {
    opts = opts || {};
    try {
      console.log("[nelacoste-mods] " + text);
      if (!document.getElementById("NM-toast-css")) {
        const st = document.createElement("style");
        st.id = "NM-toast-css"; st.textContent = NOTIFY_CSS;
        document.head.appendChild(st);
      }
      if (!notifyBox || !notifyBox.isConnected) {
        notifyBox = document.createElement("div");
        notifyBox.id = "NM-toastWrapper";
        document.body.appendChild(notifyBox);
      }
      while (notifyBox.children.length >= 4) notifyBox.firstChild.remove();
      const it = document.createElement("div");
      it.className = "NM-toast";
      const ic = document.createElement("div");
      ic.className = "NM-toast__icon";
      ic.innerHTML = opts.error ? NOTIFY_ICONS.warning : (opts.type && NOTIFY_ICONS[opts.type]) || NOTIFY_ICONS.info;
      const col = document.createElement("div");
      col.className = "NM-toast__content";
      const n = document.createElement("div"); n.className = "NM-toast__name"; n.textContent = opts.title || "nelacoste-mods";
      const s = document.createElement("div"); s.className = "NM-toast__status"; s.textContent = String(text);
      col.appendChild(n); col.appendChild(s);
      it.appendChild(ic); it.appendChild(col);
      notifyBox.appendChild(it);
      const ms = opts.ms ? Math.max(opts.ms, 3000) : 3000;
      if (ms > 3000) it.style.animation = "NMfadein .25s,NMslidein .3s,NMfadeout .25s " + ((ms - 250) / 1000) + "s forwards";
      setTimeout(() => {
        it.remove();
        if (notifyBox && notifyBox.children.length === 0) { notifyBox.remove(); notifyBox = null; }
      }, ms);
    } catch (e) {}
  }

  // ---------- \u0437\u0430\u043c\u0435\u043d\u0430 Hassle-\u0437\u0430\u0433\u0440\u0443\u0437\u0447\u0438\u043a\u0430 ----------
  const memStore = {};
  const store = {
    getItem(k) {
      try { const v = window.localStorage.getItem(k); return v === undefined ? null : v; }
      catch (e) { return k in memStore ? memStore[k] : null; }
    },
    setItem(k, v) {
      try { window.localStorage.setItem(k, String(v)); } catch (e) { memStore[k] = String(v); }
    },
  };

  // \u0447\u0430\u0442-\u043a\u043e\u043c\u0430\u043d\u0434\u044b: \u043f\u0435\u0440\u0435\u0445\u0432\u0430\u0442\u044b\u0432\u0430\u0435\u043c window.sendChatInput
  const commands = {};
  let chatHooked = false;
  function hookChat() {
    if (chatHooked) return;
    chatHooked = true;
    const orig = window.sendChatInput;
    window.sendChatInput = new Proxy(orig, {
      apply(target, thisArg, args) {
        const msg = args.map(String).join("").trim();
        if (msg) {
          const parts = msg.split(/\s+/);
          const h = commands[parts[0].toLowerCase()];
          if (h) {
            try { h(parts.slice(1)); } catch (e) { console.error(e); }
            return;
          }
        }
        return Reflect.apply(target, thisArg, args);
      },
    });
  }

  // ---------- real server (game) dialogs: addDialogInQueue + the OnDialogResponse event ----------
  // style: 1 = input, 2 = list (rows are separated by <n> in body)
  function serverDialog(style, title, prompt, btn1, btn2, body, onOk, onCancel) {
    const origSend = window.sendClientEvent;
    const origAdd = window.addDialogInQueue;
    let fake = false;
    const restore = () => { window.sendClientEvent = origSend; window.addDialogInQueue = origAdd; };
    window.sendClientEvent = new Proxy(origSend, {
      apply(t, th, a) {
        try {
          if (fake && Array.isArray(a) && a.indexOf("OnDialogResponse") !== -1) {
            restore();
            if (a[3] == 1) onOk && onOk(String(a[5] === undefined ? "" : a[5]).replace(/<[^>]*>/g, "").trim());
            else onCancel && onCancel();
            return false;
          }
        } catch (e) { restore(); }
        return Reflect.apply(t, th, a);
      },
    });
    window.addDialogInQueue = new Proxy(origAdd, {
      apply(t, th, a) {
        if (a[1] && String(a[1]).indexOf("NMDialog") === 0) { a[1] = String(a[1]).slice(8); fake = true; }
        return Reflect.apply(t, th, a);
      },
    });
    window.addDialogInQueue("[0," + style + ",\"" + title + "\",\"" + prompt + "\",\"" + btn1 + "\",\"" + btn2 + "\",0,0]", "NMDialog" + body, 0);
  }

  // ---------- settings window (/nmods) and logo size (/logosize) ----------
  const menuItems = [];
  const LOGO_DEF = [20.8, 7.4];
  const SIZE_KEY = "nelacoste-mods-logosize";
  let logoSize = LOGO_DEF.slice();
  function applyLogoSize() {
    let st = document.getElementById("nelacoste-mods-logosize");
    if (!st) { st = document.createElement("style"); st.id = "nelacoste-mods-logosize"; document.head.appendChild(st); }
    st.textContent = ".nelacoste-mods-logo__image,.nelacoste-mods-logo-2 .nelacoste-mods-logo__image{width:" + logoSize[0] + "vh!important;height:" + logoSize[1] + "vh!important;background-size:100% 100%!important;background-position:right top!important}";
  }
  function loadLogoSize() {
    try {
      const v = JSON.parse(store.getItem(SIZE_KEY));
      if (v && isFinite(v.w) && isFinite(v.h)) logoSize = [+v.w, +v.h];
    } catch (e) {}
    applyLogoSize();
  }
  function saveLogoSize() { store.setItem(SIZE_KEY, JSON.stringify({ w: logoSize[0], h: logoSize[1] })); }
  function applyValues(on) {
    const h = document.querySelector(".nelacoste-mods-hud");
    if (h) h.classList.toggle("show-values", on);
  }
  function logoItem() { return menuItems.find((x) => x.type === 3); }
  function logoIndex() {
    const it = logoItem();
    if (!it || !it.opts.data) return 0;
    const sel = it.selected !== undefined ? it.selected : it.opts.selectedId;
    const i = it.opts.data.findIndex((x) => x.id === sel);
    return i < 0 ? 0 : i;
  }
  function showSizeDialog() {
    serverDialog(1, "nelacoste-mods", "\u0420\u0430\u0437\u043c\u0435\u0440 \u043b\u043e\u0433\u043e\u0442\u0438\u043f\u0430, vh. \u0424\u043e\u0440\u043c\u0430\u0442: \u0448\u0438\u0440\u0438\u043d\u0430,\u0432\u044b\u0441\u043e\u0442\u0430 (\u043d\u0430\u043f\u0440\u0438\u043c\u0435\u0440 20,7)", "\u041f\u0440\u0438\u043c\u0435\u043d\u0438\u0442\u044c", "\u041d\u0430\u0437\u0430\u0434", logoSize[0] + "," + logoSize[1], (txt) => {
      const p = String(txt).split(",").map((x) => parseFloat(x.trim().replace(",", ".")));
      if (p.length < 2 || !isFinite(p[0]) || !isFinite(p[1]) || p[0] < 1 || p[0] > 100 || p[1] < 1 || p[1] > 100) {
        notify("\u041d\u0435\u0432\u0435\u0440\u043d\u044b\u0439 \u0444\u043e\u0440\u043c\u0430\u0442. \u041f\u0440\u0438\u043c\u0435\u0440: 20,7", { error: true });
        return;
      }
      logoSize = [p[0], p[1]]; applyLogoSize(); saveLogoSize();
      notify("\u0420\u0430\u0437\u043c\u0435\u0440 \u043b\u043e\u0433\u043e\u0442\u0438\u043f\u0430: " + p[0] + " x " + p[1]);
    }, null);
  }
  function showMenu() {
    const pc = menuItems.find((x) => x.type === 1);
    const rows = [];
    if (pc) rows.push(["perc", "\u0426\u0438\u0444\u0440\u044b \u043d\u0430 \u0431\u0430\u0440\u0430\u0445 \u0445\u043f / \u0431\u0440\u043e\u043d\u0438 / \u0435\u0434\u044b: " + (pc.opts.initialVar() ? "\u0412\u041a\u041b" : "\u0412\u042b\u041a\u041b")]);
    if (logoItem()) rows.push(["logo", "\u041b\u043e\u0433\u043e\u0442\u0438\u043f: \u0432\u0430\u0440\u0438\u0430\u043d\u0442 " + (logoIndex() + 1)]);
    rows.push(["size", "\u0420\u0430\u0437\u043c\u0435\u0440 \u043b\u043e\u0433\u043e\u0442\u0438\u043f\u0430: " + logoSize[0] + " x " + logoSize[1]]);
    rows.push(["reset", "\u0421\u0431\u0440\u043e\u0441\u0438\u0442\u044c \u0440\u0430\u0437\u043c\u0435\u0440 \u043b\u043e\u0433\u043e\u0442\u0438\u043f\u0430"]);
    serverDialog(2, "nelacoste-mods", "\u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438 HUD:", "\u0412\u044b\u0431\u0440\u0430\u0442\u044c", "\u0417\u0430\u043a\u0440\u044b\u0442\u044c", rows.map((r) => r[1]).join("<n>"), (txt) => {
      const r = rows.find((x) => x[1] === txt);
      if (!r) return;
      if (r[0] === "perc") { pc.opts.callback(); applyValues(!!pc.opts.initialVar()); setTimeout(showMenu, 400); }
      else if (r[0] === "logo") {
        const it = logoItem(); const d = it.opts.data;
        const n = (logoIndex() + 1) % d.length;
        it.selected = d[n].id; it.opts.callback({ id: d[n].id });
        setTimeout(showMenu, 400);
      } else if (r[0] === "size") setTimeout(showSizeDialog, 400);
      else if (r[0] === "reset") { logoSize = LOGO_DEF.slice(); applyLogoSize(); saveLogoSize(); notify("\u0420\u0430\u0437\u043c\u0435\u0440 \u043b\u043e\u0433\u043e\u0442\u0438\u043f\u0430 \u0441\u0431\u0440\u043e\u0448\u0435\u043d"); setTimeout(showMenu, 400); }
    }, null);
  }
  function nmodsCommand() { showMenu(); }

  function hostEl(html, cls) {
    const el = document.createElement("div");
    el.className = cls;
    el.innerHTML = html;
    document.body.appendChild(el);
    return el;
  }

  const jsLoader = {
    log: { makeLog(tag, msg) { console.log("[" + tag + "] " + msg); } },
    localStorage: store,
    mainMenu: { addNewOption(type, title, opts) { menuItems.push({ type, title, opts }); } },
    chat: {
      registerCommand(cmd, handler) { hookChat(); commands[String(cmd).toLowerCase()] = handler; },
    },
    runtime: {
      createStyleTag(css, parent) {
        const s = document.createElement("style");
        s.textContent = css;
        (parent || document.head).appendChild(s);
        return s;
      },
      executeFunctionWhen(fn, cond, interval) {
        let n = 0;
        const iv = setInterval(() => {
          let ok = false;
          try { ok = !!cond(); } catch (e) {}
          if (ok) { clearInterval(iv); try { fn(); } catch (e) { console.error(e); } }
          else if (++n > 400) clearInterval(iv);
        }, interval || 50);
      },
    },
    socket: {
      // "readFile|name" / "writeFile|name|data" / "existsFile|name" -> http://127.0.0.1:8159 (.asi)
      sendEvent(msg, cb) {
        const i = msg.indexOf("|");
        const ev = i < 0 ? msg : msg.slice(0, i);
        let rest = i < 0 ? "" : msg.slice(i + 1);
        let file = rest, data = "";
        const j = rest.indexOf("|");
        if (j >= 0) { file = rest.slice(0, j); data = rest.slice(j + 1); }
        fetch("http://127.0.0.1:8159", { method: "POST", body: JSON.stringify({ event: ev, file, data }) })
          .then((r) => r.text()).then((t) => { if (cb) cb(t); })
          .catch(() => { if (cb) cb(""); });
      },
    },
    showAddedScript(text) { notify(String(text)); },
    showConnectedScript(type, text, sub) { notify(String(text) + (sub ? " - " + sub : "")); },

    // \u0441\u043e\u0437\u0434\u0430\u043d\u0438\u0435 HUD-\u044d\u043b\u0435\u043c\u0435\u043d\u0442\u043e\u0432 + \u043f\u043e\u0434\u043f\u0438\u0441\u043a\u0430 \u043d\u0430 \u0434\u0430\u043d\u043d\u044b\u0435 \u0438\u0433\u0440\u044b (window.interface("Hud"))
    _x1040123: {
      // \u043e\u0441\u043d\u043e\u0432\u043d\u043e\u0439 HUD: \u0441\u043b\u0443\u0448\u0430\u0435\u043c Hud.info \u0438 \u043c\u0435\u0442\u043e\u0434\u044b setServer/setBonus/showGreenZoneTab/hideGreenZoneTab
      xasd12512(html, cls, cb) {
        const el = hostEl(html, cls);
        const Hud = window.interface("Hud");
        const cloned = JSON.parse(JSON.stringify(Hud.info));
        Hud.info = new Proxy(cloned, {
          set(t, p, v) { const r = Reflect.set(t, p, v); try { cb(p, v); } catch (e) { console.error(e); } return r; },
        });
        ["setServer", "setBonus", "showGreenZoneTab", "hideGreenZoneTab"].forEach((name) => {
          const orig = Hud[name];
          Hud[name] = function () {
            const a = Array.prototype.slice.call(arguments);
            try { if (typeof orig === "function") orig.apply(Hud, a); } catch (e) {}
            if (name === "setServer") Hud.server = a[0];
            if (name === "setBonus") Hud.bonus = a[0];
            try { cb(name, a[0]); } catch (e) { console.error(e); }
          };
        });
        return el;
      },
      // \u0441\u043f\u0438\u0434\u043e\u043c\u0435\u0442\u0440: \u0441\u043b\u0443\u0448\u0430\u0435\u043c Hud.speedometer
      ljfkles(html, cls, cb) {
        const el = hostEl(html, cls);
        try {
          const Hud = window.interface("Hud");
          const clone = JSON.parse(JSON.stringify(Hud.speedometer));
          const wrapTach = (t) => new Proxy(t, {
            set(o, p, v) {
              const r = Reflect.set(o, p, v);
              try {
                if (p === "show") cb("tachometer-show", v);
                else cb("tachometer", { gear: o.gear, rpm: o.rpm, maxRpm: o.maxRpm });
              } catch (e) { console.error(e); }
              return r;
            },
          });
          if (clone.tachometer && typeof clone.tachometer === "object") clone.tachometer = wrapTach(clone.tachometer);
          Hud.speedometer = new Proxy(clone, {
            set(o, p, v) {
              if (p === "tachometer" && v && typeof v === "object") v = wrapTach(v);
              const r = Reflect.set(o, p, v);
              try {
                if (p === "tachometer" && v && typeof v === "object") {
                  cb("tachometer-show", v.show);
                  cb("tachometer", { gear: v.gear, rpm: v.rpm, maxRpm: v.maxRpm });
                } else cb(p, v);
              } catch (e) { console.error(e); }
              return r;
            },
          });
        } catch (e) { console.error("[nelacoste-mods] speedometer hook failed", e); }
        return el;
      },
    },
  };

  // ---------- \u043a\u043e\u0434 HUD ----------
  function main() {
const vol = "1.3.1";

const lvl = "Maximum";

const nameMod = "nelacoste-mods";

const defaultAdditionalScripts = [{

  name: "Old Info Card",

  id: "oldInfoCard",

  filePath: "additional-scripts/oldInfoCard.js",

  enabled: true,

  is_hidden: false

}, {

  name: "PageSize",

  id: "pageSize",

  filePath: "additional-scripts/pageSize.js",

  enabled: true,

  is_hidden: true

}];

const nelacosteMods = {

  wantedAlwaysShowClass: "",

  paramsPercentage: {

    data: {

      isValuesShow: false

    },

    _addInMenu() {

      jsLoader.mainMenu.addNewOption(1, "\u0427\u0438\u0441\u043b\u043e\u0432\u043e\u0435 \u0437\u043d\u0430\u0447\u0435\u043d\u0438\u0435 \u0438\u043d\u0434\u0438\u043a\u0430\u0442\u043e\u0440\u043e\u0432 \u0445\u043f / \u0431\u0440\u043e\u043d\u0438 / \u0435\u0434\u044b", {

        initialVar: () => this.data.isValuesShow,

        callback: () => {

          this.setPercentageStatus(!this.data.isValuesShow);

        }

      });

    },

    _saveData() {

      jsLoader.localStorage.setItem("nelacoste-mods-HUD-percentage", +this.data.isValuesShow);

      jsLoader.log.makeLog("nelacoste-mods", `[savedata percentage] Saved data, percentage -> ${this.data.isValuesShow}`);

    },

    _loadData() {

      if (jsLoader.localStorage.getItem("nelacoste-mods-HUD-percentage") == null) {

        jsLoader.log.makeLog("nelacoste-mods", `[loaddata percentage] First time load data, percentage -> ${this.data.isValuesShow}`);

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

    setPercentageStatus(e) {

      this.data.isValuesShow = +e;

      this._saveData();

    },

    init() {

      this._loadData();

      this._addInMenu();

    }

  },

  hud: {

    data: {

      hudEl: null,

      hud_baseEl: null,

      radarBorderEl: null,

      moneyEl: null,

      hpEl: {

        value: null,

        progress: null

      },

      armourEl: {

        wrapper: null,

        value: null,

        progress: null

      },

      hungerEl: {

        value: null,

        progress: null

      },

      breathEl: {

        wrapper: null,

        value: null,

        progress: null

      },

      freezeEl: {

        wrapper: null,

        value: null,

        progress: null

      },

      wanted: {

        wrapper: null,

        els: []

      },

      weaponEl: {

        ammoEl: null,

        icon: null

      },

      server: {

        wrapper: null,

        image: null

      },

      bonusEl: null,

      greenZoneEl: null

    },

    createHud(e) {

      this.data.hudEl = e;

      this.data.hud_baseEl = e.querySelector(".nelacoste-mods-hud-base");

      this.data.radarBorderEl = e.querySelector(".nelacoste-mods-hud__radar-border");

      this.data.moneyEl = e.querySelector("#nelacoste-mods-cash__value");

      [this.data.hpEl.progress, this.data.hpEl.value] = [e.querySelector(".nelacoste-mods-param__health .nelacoste-mods-progress__value"), e.querySelector(".nelacoste-mods-param__health .nelacoste-mods-param__amount")];

      [this.data.armourEl.wrapper, this.data.armourEl.progress, this.data.armourEl.value] = [e.querySelector(".nelacoste-mods-param__armour"), e.querySelector(".nelacoste-mods-param__armour .nelacoste-mods-progress__value"), e.querySelector(".nelacoste-mods-param__armour .nelacoste-mods-param__amount")];

      [this.data.hungerEl.progress, this.data.hungerEl.value] = [e.querySelector(".nelacoste-mods-param__hunger .nelacoste-mods-progress__value"), e.querySelector(".nelacoste-mods-param__hunger .nelacoste-mods-param__amount")];

      [this.data.breathEl.wrapper, this.data.breathEl.progress, this.data.breathEl.value] = [e.querySelector(".nelacoste-mods-param__breath"), e.querySelector(".nelacoste-mods-param__breath .nelacoste-mods-progress__value"), e.querySelector(".nelacoste-mods-param__breath .nelacoste-mods-param__amount")];

      [this.data.wanted.wrapper, this.data.wanted.els] = [e.querySelector(".nelacoste-mods-hud__wanted"), e.querySelector(".nelacoste-mods-wanted__row").children];

      this.data.weaponEl.ammoEl = e.querySelector(".nelacoste-mods-weapon__ammo").children;

      this.data.server.wrapper = e.querySelector(".nelacoste-mods-hud__logo");

      this.data.server.image = this.data.server.wrapper.children[0];

      this.data.bonusEl = e.querySelector(".nelacoste-mods-logo__bonus");

      this.data.greenZoneEl = e.querySelector(".nelacoste-mods-hud__green-zone");

      this.data.weaponEl.icon = e.querySelector(".nelacoste-mods-weapon__icon");

      [this.data.freezeEl.wrapper, this.data.freezeEl.progress, this.data.freezeEl.value] = [e.querySelector(".nelacoste-mods-param__freeze"), e.querySelector(".nelacoste-mods-param__freeze .nelacoste-mods-progress__value"), e.querySelector(".nelacoste-mods-param__freeze .nelacoste-mods-param__amount")];

    },

    onInfoChange(e, a) {

      if ((e == "show" || e == "showBars") && +a >= 1) {

        this.data.hudEl.style.display = "";

        this.data.hudEl.classList.toggle("show-values", nelacosteMods.paramsPercentage.getPercentageStatus());

      }

      if ((e == "show" || e == "showBars") && +a == 0) {

        this.data.hudEl.style.display = "none";

      }

      if (e == "weapon") {

        this.data.weaponEl.icon.src = `Nelacoste-mods/img/weapon/${a}.png`;

      }

      if (e === "weapon" && a >= 16) {

        this.data.weaponEl.ammoEl[0].style.display = "";

        this.data.weaponEl.ammoEl[1].style.display = "";

      }

      if (e === "weapon" && a < 16) {

        this.data.weaponEl.ammoEl[0].style.display = "none";

        this.data.weaponEl.ammoEl[1].style.display = "none";

      }

      if (e == "showGreenZoneTab") {

        this.data.greenZoneEl.style.display = "";

      }

      if (e == "hideGreenZoneTab") {

        this.data.greenZoneEl.style.display = "none";

      }

      if (e == "health") {

        this.data.hpEl.progress.style.width = `${a}%`;

        this.data.hpEl.value.textContent = a;

      }

      if (e == "armour") {

        this.data.armourEl.wrapper.style.display = a > 0 ? "" : "none";

        this.data.armourEl.progress.style.width = `${a}%`;

        this.data.armourEl.value.textContent = a;

      }

      if (e == "hunger") {

        this.data.hungerEl.progress.style.width = `${a}%`;

        this.data.hungerEl.value.textContent = a;

      }

      if (e == "breath") {

        this.data.breathEl.wrapper.style.display = a < 100 ? "" : "none";

        this.data.breathEl.value.textContent = a;

        this.data.breathEl.progress.style.width = `${a}%`;

      }

      if (e == "money") {

        const e = 8;

        const s = a;

        const t = s.toString();

        const i = e - t.length;

        const r = i > 0 ? "0".repeat(i) : "";

        if (t.length > e) {

          this.data.moneyEl.innerHTML = `${s}`;

        } else {

          this.data.moneyEl.innerHTML = `${r}${s}`;

        }

      }

      if (e == "wanted") {

        if (a === 0 && nelacosteMods.wantedAlwaysShowClass.length === 0) {

          this.data.wanted.wrapper.style.display = "none";

          return;

        }

        this.data.wanted.wrapper.style.display = "";

        for (let e = 0; e < 6; e += 1) {

          if ((5 - e) / a >= 1 || 5 - e == 0 && a == 0) {

            this.data.wanted.els[e].src = "Nelacoste-mods/img/hud/wanted_inactive.png";

            this.data.wanted.els[e].className = "nelacoste-mods-wanted__inactive";

          } else {

            this.data.wanted.els[e].src = "Nelacoste-mods/img/hud/wanted_active.png";

            this.data.wanted.els[e].className = "nelacoste-mods-wanted__active";

          }

        }

      }

      if (e == "ammoInClip") {

        this.data.weaponEl.ammoEl[0].textContent = a;

      }

      if (e == "totalAmmo") {

        this.data.weaponEl.ammoEl[1].textContent = a;

      }

      if (e == "setServer") {

        document.querySelector(".nelacoste-mods-logo__image").dataset.server = a;

        if (a > 0 && this.data.server.wrapper.style.display == "none") {

          this.data.server.wrapper.style.display = "";

        }

        if (a <= 0) {

          this.data.server.wrapper.style.display = "none";

        }

      }

      if (e == "setBonus") {

        this.data.bonusEl.style.display = a <= 1 ? "none" : "";

        this.data.bonusEl.textContent = `x${a}`;

      }

      if (e === "isShowFreeze" && a) {

        this.data.freezeEl.wrapper.style.display = "";

      }

      if (e === "isShowFreeze" && !a) {

        this.data.freezeEl.wrapper.style.display = "none";

      }

      if (e == "freeze") {

        this.data.freezeEl.value.textContent = a;

        this.data.freezeEl.progress.style.width = `${a}%`;

      }

    },

    init() {

      const e = `\n                    <div class="nelacoste-mods-hud-base">\n  <div class="nelacoste-mods-hud__logo">\n          <div class="nelacoste-mods-logo__image" data-server="3"></div>  \n    <div class="nelacoste-mods-logo__bonus">x2</div>\n  </div>\n  <div class="nelacoste-mods-hud__weapon"><img src="Nelacoste-mods/img/weapon/24.png" alt="" class="nelacoste-mods-weapon__icon">\n    <div class="nelacoste-mods-weapon__ammo"><span id="nelacoste-mods-ammo__in-clip">15</span><span id="nelacoste-mods-ammo__total">100</span></div>\n  </div>\n  <div class="nelacoste-mods-hud__params">\n    <div style="display: none" class="nelacoste-mods-param__freeze nelacoste-mods-param">\n      <div class="nelacoste-mods-param__progress">\n        <div class="nelacoste-mods-progress__value"></div>\n      </div>\n      <span class="nelacoste-mods-param__amount">100</span> \n    </div>\n    <div style="display: none" class="nelacoste-mods-param__breath nelacoste-mods-param">\n      <div class="nelacoste-mods-param__progress">\n        <div class="nelacoste-mods-progress__value"></div>\n      </div><span class="nelacoste-mods-param__amount">50</span>\n    </div>    \n    <div class="nelacoste-mods-param__hunger nelacoste-mods-param">\n      <div class="nelacoste-mods-param__progress">\n        <div class="nelacoste-mods-progress__value"></div>\n      </div><span class="nelacoste-mods-param__amount">100</span>\n    </div>\n    <div class="nelacoste-mods-param__armour nelacoste-mods-param">\n      <div class="nelacoste-mods-param__progress">\n        <div class="nelacoste-mods-progress__value"></div>\n      </div><span class="nelacoste-mods-param__amount">25</span></div>\n    <div class="nelacoste-mods-param__health nelacoste-mods-param">\n      <div class="nelacoste-mods-param__progress">\n        <div class="nelacoste-mods-progress__value"></div>\n      </div><span class="nelacoste-mods-param__amount">50</span></div>\n  </div>\n  <div class="nelacoste-mods-hud__cash">\n    <div id="nelacoste-mods-cash__value">10000</div>\n  </div>\n  <div class="nelacoste-mods-hud__wanted ${nelacosteMods.wantedAlwaysShowClass}">\n    <div class="nelacoste-mods-wanted__row"><img src="Nelacoste-mods/img/hud/wanted_inactive.png" alt="" class="nelacoste-mods-wanted__inactive"> <img src="Nelacoste-mods/img/hud/wanted_inactive.png" alt="" class="nelacoste-mods-wanted__inactive"> <img src="Nelacoste-mods/img/hud/wanted_inactive.png" alt="" class="nelacoste-mods-wanted__inactive"> <img src="Nelacoste-mods/img/hud/wanted_active.png" alt="" class="nelacoste-mods-wanted__active"> <img src="Nelacoste-mods/img/hud/wanted_active.png" alt="" class="nelacoste-mods-wanted__active"> <img src="Nelacoste-mods/img/hud/wanted_active.png" alt="" class="nelacoste-mods-wanted__active"></div>\n  </div>\n</div>\n<div class="nelacoste-mods-hud__green-zone">\n  <svg class="nelacoste-mods-green-zone__image" width="123" height="52" viewBox="0 0 123 52" fill="none" xmlns="http://www.w3.org/2000/svg">\n    <path d="M33.2759 12.7871H24.0138V21.3556H33.2759V17.888H28.4883V16.3778H35.2447V20.2035C35.2447 21.2923 35.0471 22.0305 34.6518 22.4183C34.264 22.8061 33.5369 23 32.4705 23H24.8192C23.7528 23 23.022 22.8061 22.6268 22.4183C22.239 22.0305 22.0451 21.2923 22.0451 20.2035V13.9728C22.0451 12.8841 22.239 12.1458 22.6268 11.758C23.022 11.3702 23.7528 11.1763 24.8192 11.1763H32.4705C33.5071 11.1763 34.2267 11.3665 34.6294 11.7468C35.0396 12.1197 35.2447 12.8169 35.2447 13.8386V14.1294L33.2759 14.521V12.7871ZM38.1781 23V11.1763H47.7087C48.5812 11.1763 49.215 11.3553 49.6103 11.7132C50.013 12.0712 50.2143 12.6566 50.2143 13.4695V16.1094C50.2143 16.9222 50.013 17.5076 49.6103 17.8656C49.215 18.2161 48.5812 18.3913 47.7087 18.3913H45.9748L51.3777 23H48.4469L43.6369 18.3913H40.158V23H38.1781ZM46.9368 12.7088H40.158V16.8588H46.9368C47.3992 16.8588 47.7273 16.7768 47.9212 16.6127C48.1151 16.4487 48.212 16.128 48.212 15.6507V13.9281C48.212 13.4583 48.1114 13.1376 47.91 12.9661C47.7161 12.7946 47.3917 12.7088 46.9368 12.7088ZM52.8793 23V11.1763H64.2667V12.7647H54.8592V16.0534H60.6089V17.6195H54.8592V21.378H64.3562V23H52.8793ZM66.3053 23V11.1763H77.6927V12.7647H68.2852V16.0534H74.0349V17.6195H68.2852V21.378H77.7822V23H66.3053ZM79.7313 23V11.1763H80.9729L89.8211 19.0849C90.2164 19.4354 90.6638 19.9313 91.1634 20.5726C91.0441 19.8418 90.9845 18.8723 90.9845 17.6642V11.1763H92.7966V23H91.6892L82.5949 14.7782C82.5651 14.7484 82.4942 14.685 82.3824 14.5881C82.2705 14.4911 82.1847 14.4128 82.1251 14.3532C82.0729 14.2935 81.9983 14.2152 81.9014 14.1183C81.8119 14.0138 81.7261 13.9094 81.6441 13.805C81.5621 13.6932 81.4838 13.5739 81.4092 13.4471C81.4987 14.1481 81.5434 15.0094 81.5434 16.0311V23H79.7313Z" fill="white" fill-opacity="0.6" />\n    <path d="M33.2759 12.7871H33.4759V12.5871H33.2759V12.7871ZM24.0138 12.7871V12.5871H23.8138V12.7871H24.0138ZM24.0138 21.3556H23.8138V21.5556H24.0138V21.3556ZM33.2759 21.3556V21.5556H33.4759V21.3556H33.2759ZM33.2759 17.888H33.4759V17.688H33.2759V17.888ZM28.4883 17.888H28.2883V18.088H28.4883V17.888ZM28.4883 16.3778V16.1778H28.2883V16.3778H28.4883ZM35.2447 16.3778H35.4447V16.1778H35.2447V16.3778ZM34.6518 22.4183L34.5117 22.2756L34.5104 22.2769L34.6518 22.4183ZM22.6268 22.4183L22.4853 22.5598L22.4867 22.5611L22.6268 22.4183ZM22.6268 11.758L22.4867 11.6152L22.4854 11.6166L22.6268 11.758ZM34.6294 11.7468L34.4921 11.8922L34.4949 11.8948L34.6294 11.7468ZM35.2447 14.1294L35.2837 14.3256L35.4447 14.2936V14.1294H35.2447ZM33.2759 14.521H33.0759V14.7646L33.3149 14.7171L33.2759 14.521ZM33.2759 12.5871H24.0138V12.9871H33.2759V12.5871ZM23.8138 12.7871V21.3556H24.2138V12.7871H23.8138ZM24.0138 21.5556H33.2759V21.1556H24.0138V21.5556ZM33.4759 21.3556V17.888H33.0759V21.3556H33.4759ZM33.2759 17.688H28.4883V18.088H33.2759V17.688ZM28.6883 17.888V16.3778H28.2883V17.888H28.6883ZM28.4883 16.5778H35.2447V16.1778H28.4883V16.5778ZM35.0447 16.3778V20.2035H35.4447V16.3778H35.0447ZM35.0447 20.2035C35.0447 21.2841 34.8452 21.9484 34.5117 22.2756L34.7919 22.5611C35.2489 22.1127 35.4447 21.3004 35.4447 20.2035H35.0447ZM34.5104 22.2769C34.1827 22.6046 33.528 22.8 32.4705 22.8V23.2C33.5459 23.2 34.3454 23.0076 34.7932 22.5597L34.5104 22.2769ZM32.4705 22.8H24.8192V23.2H32.4705V22.8ZM24.8192 22.8C23.7625 22.8 23.1025 22.6049 22.7668 22.2756L22.4867 22.5611C22.9416 23.0074 23.7432 23.2 24.8192 23.2V22.8ZM22.7682 22.2769C22.441 21.9497 22.2451 21.2847 22.2451 20.2035H21.8451C21.8451 21.2998 22.037 22.1113 22.4854 22.5597L22.7682 22.2769ZM22.2451 20.2035V13.9728H21.8451V20.2035H22.2451ZM22.2451 13.9728C22.2451 12.8916 22.441 12.2266 22.7682 11.8994L22.4854 11.6166C22.037 12.065 21.8451 12.8765 21.8451 13.9728H22.2451ZM22.7668 11.9008C23.1025 11.5715 23.7625 11.3763 24.8192 11.3763V10.9763C23.7432 10.9763 22.9416 11.169 22.4867 11.6152L22.7668 11.9008ZM24.8192 11.3763H32.4705V10.9763H24.8192V11.3763ZM32.4705 11.3763C33.4956 11.3763 34.1478 11.567 34.4921 11.8922L34.7668 11.6014C34.3057 11.166 33.5186 10.9763 32.4705 10.9763V11.3763ZM34.4949 11.8948C34.8394 12.208 35.0447 12.8298 35.0447 13.8386H35.4447C35.4447 12.8041 35.2397 12.0313 34.764 11.5988L34.4949 11.8948ZM35.0447 13.8386V14.1294H35.4447V13.8386H35.0447ZM35.2057 13.9333L33.2369 14.3248L33.3149 14.7171L35.2837 14.3256L35.2057 13.9333ZM33.4759 14.521V12.7871H33.0759V14.521H33.4759ZM38.1781 23H37.9781V23.2H38.1781V23ZM38.1781 11.1763V10.9763H37.9781V11.1763H38.1781ZM49.6103 11.7132L49.476 11.8615L49.4774 11.8627L49.6103 11.7132ZM49.6103 17.8656L49.743 18.0152L49.7432 18.0151L49.6103 17.8656ZM45.9748 18.3913V18.1913H45.4322L45.845 18.5435L45.9748 18.3913ZM51.3777 23V23.2H51.9203L51.5075 22.8478L51.3777 23ZM48.4469 23L48.3086 23.1444L48.3666 23.2H48.4469V23ZM43.6369 18.3913L43.7753 18.2469L43.7173 18.1913H43.6369V18.3913ZM40.158 18.3913V18.1913H39.958V18.3913H40.158ZM40.158 23V23.2H40.358V23H40.158ZM40.158 12.7088V12.5088H39.958V12.7088H40.158ZM40.158 16.8588H39.958V17.0588H40.158V16.8588ZM47.91 12.9661L47.7775 13.1159L47.7803 13.1183L47.91 12.9661ZM38.3781 23V11.1763H37.9781V23H38.3781ZM38.1781 11.3763H47.7087V10.9763H38.1781V11.3763ZM47.7087 11.3763C48.5612 11.3763 49.1348 11.5525 49.476 11.8615L49.7445 11.565C49.2953 11.1581 48.6011 10.9763 47.7087 10.9763V11.3763ZM49.4774 11.8627C49.8196 12.1669 50.0143 12.6845 50.0143 13.4695H50.4143C50.4143 12.6287 50.2064 11.9755 49.7432 11.5638L49.4774 11.8627ZM50.0143 13.4695V16.1094H50.4143V13.4695H50.0143ZM50.0143 16.1094C50.0143 16.8943 49.8196 17.4119 49.4774 17.7161L49.7432 18.0151C50.2064 17.6033 50.4143 16.9502 50.4143 16.1094H50.0143ZM49.4776 17.716C49.1363 18.0186 48.562 18.1913 47.7087 18.1913V18.5913C48.6003 18.5913 49.2938 18.4136 49.743 18.0152L49.4776 17.716ZM47.7087 18.1913H45.9748V18.5913H47.7087V18.1913ZM45.845 18.5435L51.2479 23.1522L51.5075 22.8478L46.1046 18.2392L45.845 18.5435ZM51.3777 22.8H48.4469V23.2H51.3777V22.8ZM48.5853 22.8556L43.7753 18.2469L43.4986 18.5357L48.3086 23.1444L48.5853 22.8556ZM43.6369 18.1913H40.158V18.5913H43.6369V18.1913ZM39.958 18.3913V23H40.358V18.3913H39.958ZM40.158 22.8H38.1781V23.2H40.158V22.8ZM46.9368 12.5088H40.158V12.9088H46.9368V12.5088ZM39.958 12.7088V16.8588H40.358V12.7088H39.958ZM40.158 17.0588H46.9368V16.6588H40.158V17.0588ZM46.9368 17.0588C47.412 17.0588 47.8007 16.9767 48.0504 16.7654L47.792 16.4601C47.6539 16.577 47.3863 16.6588 46.9368 16.6588V17.0588ZM48.0504 16.7654C48.3159 16.5408 48.412 16.1394 48.412 15.6507H48.012C48.012 16.1167 47.9143 16.3566 47.792 16.4601L48.0504 16.7654ZM48.412 15.6507V13.9281H48.012V15.6507H48.412ZM48.412 13.9281C48.412 13.4425 48.3103 13.0444 48.0397 12.8138L47.7803 13.1183C47.9124 13.2309 48.012 13.474 48.012 13.9281H48.412ZM48.0425 12.8163C47.793 12.5955 47.407 12.5088 46.9368 12.5088V12.9088C47.3764 12.9088 47.6392 12.9936 47.7775 13.1159L48.0425 12.8163ZM52.8793 23H52.6793V23.2H52.8793V23ZM52.8793 11.1763V10.9763H52.6793V11.1763H52.8793ZM64.2667 11.1763H64.4667V10.9763H64.2667V11.1763ZM64.2667 12.7647V12.9647H64.4667V12.7647H64.2667ZM54.8592 12.7647V12.5647H54.6592V12.7647H54.8592ZM54.8592 16.0534H54.6592V16.2534H54.8592V16.0534ZM60.6089 16.0534H60.8089V15.8534H60.6089V16.0534ZM60.6089 17.6195V17.8195H60.8089V17.6195H60.6089ZM54.8592 17.6195V17.4195H54.6592V17.6195H54.8592ZM54.8592 21.378H54.6592V21.578H54.8592V21.378ZM64.3562 21.378H64.5562V21.178H64.3562V21.378ZM64.3562 23V23.2H64.5562V23H64.3562ZM53.0793 23V11.1763H52.6793V23H53.0793ZM52.8793 11.3763H64.2667V10.9763H52.8793V11.3763ZM64.0667 11.1763V12.7647H64.4667V11.1763H64.0667ZM64.2667 12.5647H54.8592V12.9647H64.2667V12.5647ZM54.6592 12.7647V16.0534H55.0592V12.7647H54.6592ZM54.8592 16.2534H60.6089V15.8534H54.8592V16.2534ZM60.4089 16.0534V17.6195H60.8089V16.0534H60.4089ZM60.6089 17.4195H54.8592V17.8195H60.6089V17.4195ZM54.6592 17.6195V21.378H55.0592V17.6195H54.6592ZM54.8592 21.578H64.3562V21.178H54.8592V21.578ZM64.1562 21.378V23H64.5562V21.378H64.1562ZM64.3562 22.8H52.8793V23.2H64.3562V22.8ZM66.3053 23H66.1053V23.2H66.3053V23ZM66.3053 11.1763V10.9763H66.1053V11.1763H66.3053ZM77.6927 11.1763H77.8927V10.9763H77.6927V11.1763ZM77.6927 12.7647V12.9647H77.8927V12.7647H77.6927ZM68.2852 12.7647V12.5647H68.0852V12.7647H68.2852ZM68.2852 16.0534H68.0852V16.2534H68.2852V16.0534ZM74.0349 16.0534H74.2349V15.8534H74.0349V16.0534ZM74.0349 17.6195V17.8195H74.2349V17.6195H74.0349ZM68.2852 17.6195V17.4195H68.0852V17.6195H68.2852ZM68.2852 21.378H68.0852V21.578H68.2852V21.378ZM77.7822 21.378H77.9822V21.178H77.7822V21.378ZM77.7822 23V23.2H77.9822V23H77.7822ZM66.5053 23V11.1763H66.1053V23H66.5053ZM66.3053 11.3763H77.6927V10.9763H66.3053V11.3763ZM77.4927 11.1763V12.7647H77.8927V11.1763H77.4927ZM77.6927 12.5647H68.2852V12.9647H77.6927V12.5647ZM68.0852 12.7647V16.0534H68.4852V12.7647H68.0852ZM68.2852 16.2534H74.0349V15.8534H68.2852V16.2534ZM73.8349 16.0534V17.6195H74.2349V16.0534H73.8349ZM74.0349 17.4195H68.2852V17.8195H74.0349V17.4195ZM68.0852 17.6195V21.378H68.4852V17.6195H68.0852ZM68.2852 21.578H77.7822V21.178H68.2852V21.578ZM77.5822 21.378V23H77.9822V21.378H77.5822ZM77.7822 22.8H66.3053V23.2H77.7822V22.8ZM79.7313 23H79.5313V23.2H79.7313V23ZM79.7313 11.1763V10.9763H79.5313V11.1763H79.7313ZM80.9729 11.1763L81.1062 11.0272L81.0493 10.9763H80.9729V11.1763ZM89.8211 19.0849L89.6878 19.234L89.6884 19.2345L89.8211 19.0849ZM91.1634 20.5726L91.0057 20.6955L91.3608 20.5404L91.1634 20.5726ZM90.9845 11.1763V10.9763H90.7845V11.1763H90.9845ZM92.7966 11.1763H92.9966V10.9763H92.7966V11.1763ZM92.7966 23V23.2H92.9966V23H92.7966ZM91.6892 23L91.5551 23.1484L91.6122 23.2H91.6892V23ZM82.5949 14.7782L82.4533 14.9198L82.4608 14.9266L82.5949 14.7782ZM82.1251 14.3532L81.9742 14.4852L81.9837 14.4946L82.1251 14.3532ZM81.9014 14.1183L81.7495 14.2484L81.7545 14.2542L81.7599 14.2597L81.9014 14.1183ZM81.6441 13.805L81.4827 13.9234L81.4868 13.9286L81.6441 13.805ZM81.4092 13.4471L81.5816 13.3457L81.2108 13.4724L81.4092 13.4471ZM81.5434 23V23.2H81.7434V23H81.5434ZM79.9313 23V11.1763H79.5313V23H79.9313ZM79.7313 11.3763H80.9729V10.9763H79.7313V11.3763ZM80.8396 11.3254L89.6878 19.234L89.9544 18.9358L81.1062 11.0272L80.8396 11.3254ZM89.6884 19.2345C90.071 19.5738 90.51 20.0593 91.0057 20.6955L91.3212 20.4497C90.8176 19.8033 90.3617 19.297 89.9538 18.9352L89.6884 19.2345ZM91.3608 20.5404C91.244 19.8247 91.1845 18.8674 91.1845 17.6642H90.7845C90.7845 18.8773 90.8443 19.8588 90.9661 20.6048L91.3608 20.5404ZM91.1845 17.6642V11.1763H90.7845V17.6642H91.1845ZM90.9845 11.3763H92.7966V10.9763H90.9845V11.3763ZM92.5966 11.1763V23H92.9966V11.1763H92.5966ZM92.7966 22.8H91.6892V23.2H92.7966V22.8ZM91.8233 22.8516L82.729 14.6299L82.4608 14.9266L91.5551 23.1484L91.8233 22.8516ZM82.7363 14.6368C82.7004 14.6009 82.6237 14.5326 82.5134 14.4369L82.2514 14.7392C82.3648 14.8375 82.4297 14.8959 82.4535 14.9197L82.7363 14.6368ZM82.5134 14.4369C82.4028 14.3412 82.3212 14.2664 82.2665 14.2117L81.9837 14.4946C82.0483 14.5592 82.1382 14.6411 82.2514 14.7392L82.5134 14.4369ZM82.2756 14.2215C82.2191 14.1569 82.141 14.075 82.0428 13.9768L81.7599 14.2597C81.8557 14.3554 81.9266 14.4301 81.9746 14.4849L82.2756 14.2215ZM82.0532 13.9881C81.9655 13.8858 81.8816 13.7836 81.8014 13.6815L81.4868 13.9286C81.5707 14.0353 81.6582 14.1419 81.7495 14.2484L82.0532 13.9881ZM81.8054 13.6868C81.7276 13.5807 81.6529 13.467 81.5816 13.3457L81.2368 13.5485C81.3146 13.6807 81.3966 13.8057 81.4828 13.9233L81.8054 13.6868ZM81.2108 13.4724C81.2989 14.1622 81.3434 15.0145 81.3434 16.0311H81.7434C81.7434 15.0043 81.6985 14.1339 81.6076 13.4218L81.2108 13.4724ZM81.3434 16.0311V23H81.7434V16.0311H81.3434ZM81.5434 22.8H79.7313V23.2H81.5434V22.8Z" fill="white" fill-opacity="0.5" />\n    <path d="M31.5101 45V44.1946L40.2688 34.7871H32.2708V33.1763H43.4233V33.8475L34.508 43.3556H43.4233V45H31.5101ZM45.5236 35.9728C45.5236 34.8841 45.7175 34.1458 46.1053 33.758C46.5005 33.3702 47.2313 33.1763 48.2977 33.1763H56.4748C57.5412 33.1763 58.2645 33.3702 58.6449 33.758C59.0327 34.1458 59.2265 34.8841 59.2265 35.9728V42.2035C59.2265 43.2923 59.0327 44.0305 58.6449 44.4183C58.2645 44.8061 57.5412 45 56.4748 45H48.2977C47.2313 45 46.5005 44.8061 46.1053 44.4183C45.7175 44.0305 45.5236 43.2923 45.5236 42.2035V35.9728ZM47.4923 43.3556H57.2802V34.7871H47.4923V43.3556ZM62.2329 45V33.1763H63.4746L72.3228 41.0849C72.718 41.4354 73.1654 41.9313 73.6651 42.5726C73.5458 41.8418 73.4861 40.8723 73.4861 39.6642V33.1763H75.2983V45H74.1908L65.0965 36.7782C65.0667 36.7484 64.9959 36.685 64.884 36.5881C64.7722 36.4911 64.6864 36.4128 64.6267 36.3532C64.5745 36.2935 64.5 36.2152 64.403 36.1183C64.3135 36.0138 64.2278 35.9094 64.1457 35.805C64.0637 35.6932 63.9854 35.5739 63.9108 35.4471C64.0003 36.1481 64.0451 37.0094 64.0451 38.0311V45H62.2329ZM78.45 45V33.1763H89.8375V34.7647H80.43V38.0534H86.1796V39.6195H80.43V43.378H89.927V45H78.45Z" fill="white" fill-opacity="0.6" />\n    <path d="M31.5101 45H31.3101V45.2H31.5101V45ZM31.5101 44.1946L31.3637 44.0583L31.3101 44.1159V44.1946H31.5101ZM40.2688 34.7871L40.4152 34.9234L40.7283 34.5871H40.2688V34.7871ZM32.2708 34.7871H32.0708V34.9871H32.2708V34.7871ZM32.2708 33.1763V32.9763H32.0708V33.1763H32.2708ZM43.4233 33.1763H43.6233V32.9763H43.4233V33.1763ZM43.4233 33.8475L43.5692 33.9843L43.6233 33.9266V33.8475H43.4233ZM34.508 43.3556L34.3621 43.2188L34.0463 43.5556H34.508V43.3556ZM43.4233 43.3556H43.6233V43.1556H43.4233V43.3556ZM43.4233 45V45.2H43.6233V45H43.4233ZM31.7101 45V44.1946H31.3101V45H31.7101ZM31.6565 44.3309L40.4152 34.9234L40.1224 34.6508L31.3637 44.0583L31.6565 44.3309ZM40.2688 34.5871H32.2708V34.9871H40.2688V34.5871ZM32.4708 34.7871V33.1763H32.0708V34.7871H32.4708ZM32.2708 33.3763H43.4233V32.9763H32.2708V33.3763ZM43.2233 33.1763V33.8475H43.6233V33.1763H43.2233ZM43.2774 33.7107L34.3621 43.2188L34.6539 43.4924L43.5692 33.9843L43.2774 33.7107ZM34.508 43.5556H43.4233V43.1556H34.508V43.5556ZM43.2233 43.3556V45H43.6233V43.3556H43.2233ZM43.4233 44.8H31.5101V45.2H43.4233V44.8ZM46.1053 33.758L45.9652 33.6152L45.9638 33.6166L46.1053 33.758ZM58.6449 33.758L58.5021 33.898L58.5034 33.8994L58.6449 33.758ZM58.6449 44.4183L58.5034 44.2769L58.5021 44.2783L58.6449 44.4183ZM46.1053 44.4183L45.9638 44.5598L45.9652 44.5611L46.1053 44.4183ZM47.4923 43.3556H47.2923V43.5556H47.4923V43.3556ZM57.2802 43.3556V43.5556H57.4802V43.3556H57.2802ZM57.2802 34.7871H57.4802V34.5871H57.2802V34.7871ZM47.4923 34.7871V34.5871H47.2923V34.7871H47.4923ZM45.7236 35.9728C45.7236 34.8916 45.9195 34.2266 46.2467 33.8994L45.9638 33.6166C45.5155 34.065 45.3236 34.8765 45.3236 35.9728H45.7236ZM46.2453 33.9008C46.581 33.5715 47.241 33.3763 48.2977 33.3763V32.9763C47.2217 32.9763 46.4201 33.169 45.9652 33.6152L46.2453 33.9008ZM48.2977 33.3763H56.4748V32.9763H48.2977V33.3763ZM56.4748 33.3763C57.5329 33.3763 58.1823 33.572 58.5021 33.898L58.7877 33.6179C58.3468 33.1684 57.5494 32.9763 56.4748 32.9763V33.3763ZM58.5034 33.8994C58.8306 34.2266 59.0265 34.8916 59.0265 35.9728H59.4265C59.4265 34.8765 59.2347 34.065 58.7863 33.6166L58.5034 33.8994ZM59.0265 35.9728V42.2035H59.4265V35.9728H59.0265ZM59.0265 42.2035C59.0265 43.2847 58.8306 43.9497 58.5034 44.2769L58.7863 44.5597C59.2347 44.1113 59.4265 43.2998 59.4265 42.2035H59.0265ZM58.5021 44.2783C58.1823 44.6043 57.5329 44.8 56.4748 44.8V45.2C57.5494 45.2 58.3468 45.0079 58.7877 44.5584L58.5021 44.2783ZM56.4748 44.8H48.2977V45.2H56.4748V44.8ZM48.2977 44.8C47.241 44.8 46.581 44.6049 46.2453 44.2756L45.9652 44.5611C46.4201 45.0074 47.2217 45.2 48.2977 45.2V44.8ZM46.2467 44.2769C45.9195 43.9497 45.7236 43.2847 45.7236 42.2035H45.3236C45.3236 43.2998 45.5155 44.1113 45.9638 44.5597L46.2467 44.2769ZM45.7236 42.2035V35.9728H45.3236V42.2035H45.7236ZM47.4923 43.5556H57.2802V43.1556H47.4923V43.5556ZM57.4802 43.3556V34.7871H57.0802V43.3556H57.4802ZM57.2802 34.5871H47.4923V34.9871H57.2802V34.5871ZM47.2923 34.7871V43.3556H47.6923V34.7871H47.2923ZM62.2329 45H62.0329V45.2H62.2329V45ZM62.2329 33.1763V32.9763H62.0329V33.1763H62.2329ZM63.4746 33.1763L63.6078 33.0272L63.5509 32.9763H63.4746V33.1763ZM72.3228 41.0849L72.1895 41.234L72.1901 41.2345L72.3228 41.0849ZM73.6651 42.5726L73.5073 42.6955L73.8625 42.5404L73.6651 42.5726ZM73.4861 33.1763V32.9763H73.2861V33.1763H73.4861ZM75.2983 33.1763H75.4983V32.9763H75.2983V33.1763ZM75.2983 45V45.2H75.4983V45H75.2983ZM74.1908 45L74.0567 45.1484L74.1138 45.2H74.1908V45ZM65.0965 36.7782L64.9549 36.9198L64.9624 36.9266L65.0965 36.7782ZM64.6267 36.3532L64.4759 36.4852L64.4853 36.4946L64.6267 36.3532ZM64.403 36.1183L64.2512 36.2484L64.2562 36.2542L64.2616 36.2597L64.403 36.1183ZM64.1457 35.805L63.9844 35.9234L63.9885 35.9286L64.1457 35.805ZM63.9108 35.4471L64.0832 35.3457L63.7124 35.4724L63.9108 35.4471ZM64.0451 45V45.2H64.2451V45H64.0451ZM62.4329 45V33.1763H62.0329V45H62.4329ZM62.2329 33.3763H63.4746V32.9763H62.2329V33.3763ZM63.3413 33.3254L72.1895 41.234L72.456 40.9358L63.6078 33.0272L63.3413 33.3254ZM72.1901 41.2345C72.5726 41.5738 73.0116 42.0593 73.5073 42.6955L73.8229 42.4497C73.3192 41.8033 72.8634 41.297 72.4555 40.9352L72.1901 41.2345ZM73.8625 42.5404C73.7456 41.8247 73.6861 40.8674 73.6861 39.6642H73.2861C73.2861 40.8773 73.3459 41.8588 73.4677 42.6048L73.8625 42.5404ZM73.6861 39.6642V33.1763H73.2861V39.6642H73.6861ZM73.4861 33.3763H75.2983V32.9763H73.4861V33.3763ZM75.0983 33.1763V45H75.4983V33.1763H75.0983ZM75.2983 44.8H74.1908V45.2H75.2983V44.8ZM74.325 44.8516L65.2307 36.6299L64.9624 36.9266L74.0567 45.1484L74.325 44.8516ZM65.238 36.6368C65.2021 36.6009 65.1253 36.5326 65.015 36.4369L64.753 36.7392C64.8664 36.8375 64.9314 36.8959 64.9551 36.9197L65.238 36.6368ZM65.015 36.4369C64.9045 36.3412 64.8229 36.2664 64.7682 36.2117L64.4853 36.4946C64.5499 36.5592 64.6398 36.6411 64.753 36.7392L65.015 36.4369ZM64.7772 36.2215C64.7208 36.1569 64.6426 36.075 64.5444 35.9768L64.2616 36.2597C64.3573 36.3554 64.4283 36.4301 64.4762 36.4849L64.7772 36.2215ZM64.5549 35.9881C64.4672 35.8858 64.3832 35.7836 64.303 35.6815L63.9885 35.9286C64.0723 36.0353 64.1599 36.1419 64.2512 36.2484L64.5549 35.9881ZM64.307 35.6868C64.2292 35.5807 64.1546 35.467 64.0832 35.3457L63.7384 35.5485C63.8162 35.6807 63.8982 35.8057 63.9845 35.9233L64.307 35.6868ZM63.7124 35.4724C63.8005 36.1622 63.8451 37.0145 63.8451 38.0311H64.2451C64.2451 37.0043 64.2001 36.1339 64.1092 35.4218L63.7124 35.4724ZM63.8451 38.0311V45H64.2451V38.0311H63.8451ZM64.0451 44.8H62.2329V45.2H64.0451V44.8ZM78.45 45H78.25V45.2H78.45V45ZM78.45 33.1763V32.9763H78.25V33.1763H78.45ZM89.8375 33.1763H90.0375V32.9763H89.8375V33.1763ZM89.8375 34.7647V34.9647H90.0375V34.7647H89.8375ZM80.43 34.7647V34.5647H80.23V34.7647H80.43ZM80.43 38.0534H80.23V38.2534H80.43V38.0534ZM86.1796 38.0534H86.3796V37.8534H86.1796V38.0534ZM86.1796 39.6195V39.8195H86.3796V39.6195H86.1796ZM80.43 39.6195V39.4195H80.23V39.6195H80.43ZM80.43 43.378H80.23V43.578H80.43V43.378ZM89.927 43.378H90.127V43.178H89.927V43.378ZM89.927 45V45.2H90.127V45H89.927ZM78.65 45V33.1763H78.25V45H78.65ZM78.45 33.3763H89.8375V32.9763H78.45V33.3763ZM89.6375 33.1763V34.7647H90.0375V33.1763H89.6375ZM89.8375 34.5647H80.43V34.9647H89.8375V34.5647ZM80.23 34.7647V38.0534H80.63V34.7647H80.23ZM80.43 38.2534H86.1796V37.8534H80.43V38.2534ZM85.9796 38.0534V39.6195H86.3796V38.0534H85.9796ZM86.1796 39.4195H80.43V39.8195H86.1796V39.4195ZM80.23 39.6195V43.378H80.63V39.6195H80.23ZM80.43 43.578H89.927V43.178H80.43V43.578ZM89.727 43.378V45H90.127V43.378H89.727ZM89.927 44.8H78.45V45.2H89.927V44.8Z" fill="white" fill-opacity="0.5" />\n    <rect width="123" height="52" fill="black" fill-opacity="0.2" />\n  </svg>\n</div>\n<div class="nelacoste-mods-hud__radar-border"><img src="Nelacoste-mods/img/hud/border.png" class="nelacoste-mods-radar__images"></div>`;

      const a = jsLoader._x1040123.xasd12512(e, "nelacoste-mods-hud", (e, a) => {

        this.onInfoChange(e, a);

      });

      this.createHud(a);

      window.interface("Hud").setBonus(window.interface("Hud").bonus);

      window.interface("Hud").setServer(window.interface("Hud").server);

      window.interface("Hud").info.health = window.interface("Hud").info.health;

      window.interface("Hud").info.armour = window.interface("Hud").info.armour;

      window.interface("Hud").info.hunger = window.interface("Hud").info.hunger;

      window.interface("Hud").info.ammoInClip = window.interface("Hud").info.ammoInClip;

      window.interface("Hud").info.totalAmmo = window.interface("Hud").info.totalAmmo;

      window.interface("Hud").info.money = window.interface("Hud").info.money;

      window.interface("Hud").info.wanted = 0;

      window.interface("Hud").info.weapon = window.interface("Hud").info.weapon;

      window.interface("Hud").info.show = 0;

      window.interface("Hud").info.isShowFreeze = window.interface("Hud").info.isShowFreeze;

      window.interface("Hud").hideGreenZoneTab();

    }

  },

  speedometer: {

    barsValues: {

      speed: {

        dashArray: 360,

        dashOffset: 180

      },

      fuel: {

        dashArray: 171,

        dashOffset: 0

      },

      wash: {

        dashArray: 103,

        dashOffset: 103

      },

      damage: {

        dashArray: 103,

        dashOffset: 103

      }

    },

    data: {

      speedometerEl: null,

      speed: {

        valueEl: null,

        barEl: null

      },

      fuel: {

        progress: null,

        valueEl: null,

        barEl: null

      },

      wash: {

        progress: null,

        valueEl: null,

        barEl: null,

        wrapperEl: null

      },

      damage: {

        progress: null,

        valueEl: null,

        barEl: null

      },

      tachometer: {

        wrapper: null,

        gearEl: null,

        barEl: null

      },

      mileageEl: null,

      turnsEls: [],

      paramsEls: []

    },

    onChangeInfo(e, a) {

      try {

        if (e === "damage") {

          if (isNaN(a * 100)) {

            a = 0;

          }

          this.setDamage(+a);

        }

        if (e === "wash") {

          if (isNaN(a * 100)) {

            a = 0;

          }

          this.setWash(+a);

        }

        if (e === "show" && +a == 1) {

          this.show();

        }

        if (e === "show" && +a == 0) {

          this.hide();

        }

        if (e === "speed") {

          this.setSpeed(a);

        }

        if (e === "mileage") {

          this.setMileage(a);

        }

        if (e === "fuel") {

          this.setFuel(a);

        }

        if (e == "left") {

          this.data.turnsEls[0].classList.toggle("nelacoste-mods-speedometer-turn--active", +a);

        }

        if (e == "right") {

          this.data.turnsEls[1].classList.toggle("nelacoste-mods-speedometer-turn--active", +a);

        }

        if (e == "rem") {

          this.data.paramsEls[2].classList.toggle("nelacoste-mods-spedometer-param--active", +a);

        }

        if (e == "doors") {

          this.data.paramsEls[3].classList.toggle("nelacoste-mods-spedometer-param--active", +a);

        }

        if (e == "temperature") {

          this.data.paramsEls[1].classList.toggle("nelacoste-mods-spedometer-param--active", +a);

        }

        if (e == "lights") {

          this.data.paramsEls[0].classList.toggle("nelacoste-mods-spedometer-param--active", +a);

        }

        if (e === "tachometer-show") {

          const e = +a >= 1 ? "" : "none";

          this.data.tachometer.wrapper.style.display = e;

        }

        if (e === "tachometer") {

          this.setGear(a.gear);

          this.setTachometer(a.rpm, a.maxRpm);

        }

      } catch (e) {

        console.error(e);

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

    setGear(e) {

      const a = this.getBigSizeValue(e);

      this.data.tachometer.gearEl.innerHTML = a;

    },

    setTachometer(e, a) {

      if (window.interface("Hud").speedometer.tachometer.show && e / a > 0.5) {

        this.data.tachometer.barEl.src = "Nelacoste-mods/img/speed/arrow-glow.png";

      } else {

        this.data.tachometer.barEl.src = "Nelacoste-mods/img/speed/arrow.png";

      }

      if (e > a) {

        e = a;

      }

      this.data.tachometer.barEl.style.transform = `rotate(${e / a * 327 + 180}deg)`;

    },

    setMileage(e) {

      const a = this.getBigSizeValue(e);

      this.data.mileageEl.innerHTML = a;

    },

    setSpeed(e) {

      const a = this.getBigSizeValue(e);

      this.data.speed.valueEl.innerHTML = a;

      if (e > 360) {

        e = 360;

      }

      const s = e / 360 * this.barsValues.speed.dashArray;

      this.data.speed.barEl.style.transform = `rotate(${s}deg) scale(-1)`;

    },

    setDamage(e) {

      this.data.damage.progress.style.width = `${Math.floor(e * 100)}%`;

    },

    setWash(e) {

      this.data.wash.progress.style.width = `${Math.floor(e * 100)}%`;

    },

    setFuel(e) {

      const a = this.getSmallSizeValue(e);

      const s = e / window.interface("Hud").speedometer.maxFuel * 100;

      const t = s <= 5 ? "#DB2C22" : s <= 25 ? "#DB4222" : s <= 35 ? "#DB7122" : s <= 50 ? "#DB9C22" : s <= 65 ? "#CFC023" : s <= 80 ? "#9FC42B" : s <= 90 ? "#6CC733" : "#3ACB3B";

      this.data.fuel.valueEl.innerHTML = a;

      this.data.fuel.progress.style.width = `${s}%`;

      this.data.fuel.progress.style.backgroundColor = t;

    },

    getSmallSizeValue(e) {

      const a = e.toString().split("");

      let s = "";

      for (let e = 0; e < a.length; e += 1) {

        s += `<img class="nelacoste-mods-digit nelacoste-mods-digit-${a[e]} nelacoste-mods-digit-small" src="Nelacoste-mods/img/speed/${a[e]}.png" alt="" srcset="">`;

      }

      return s;

    },

    getBigSizeValue(e) {

      const a = e.toString().split("");

      let s = "";

      for (let e = 0; e < a.length; e += 1) {

        s += `<img class="nelacoste-mods-digit nelacoste-mods-digit-${a[e]} nelacoste-mods-digit-big" src="Nelacoste-mods/img/speed/${a[e]}.png" alt="" srcset="">`;

      }

      return s;

    },

    create(e) {

      this.data.speedometerEl = e;

      this.data.speed.valueEl = e.querySelector(".nelacoste-mods-speedometer-speed__value");

      this.data.speed.barEl = e.querySelector(".nelacoste-mods-speedometer-speed__arrow");

      this.data.fuel.valueEl = e.querySelector(".nelacoste-mods-speedometer-fuel__value");

      this.data.fuel.progress = e.querySelector(".nelacoste-mods-fuel-bar__value");

      this.data.wash.progress = e.querySelector(".nelacoste-mods-wash-bar__value");

      this.data.wash.valueEl = e.querySelector(".nelacoste-mods-speedometer-wash__value");

      this.data.damage.progress = e.querySelector(".nelacoste-mods-damage-bar__value");

      this.data.damage.valueEl = e.querySelector(".nelacoste-mods-speedometer-damage__value");

      this.data.mileageEl = e.querySelector(".nelacoste-mods-speedometer-mileage__value");

      this.data.paramsEls = e.querySelector(".nelacoste-mods-speedometer__params").children;

      this.data.turnsEls = e.querySelector(".nelacoste-mods-speedometer__turns").children;

      this.data.tachometer.barEl = e.querySelector(".nelacoste-mods-tachometer__arrow");

      this.data.tachometer.wrapper = e.querySelector(".nelacoste-mods-speedometer__tachometer");

      this.data.tachometer.gearEl = this.data.tachometer.wrapper.querySelector("#nelacoste-mods-tachometer-gear");

    },

    init() {

      const e = jsLoader._x1040123.ljfkles("\n            <div style=\"display: none\" class=\"nelacoste-mods-speedometer__tachometer\">\n    <img class=\"nelacoste-mods-tachometer__arrow\" src=\"Nelacoste-mods/img/speed/arrow.png\" alt=\"\">\n    <div class=\"nelacoste-mods-tachometer__data\">\n        <div id=\"nelacoste-mods-tachometer-gear\">        \n            <img class=\"nelacoste-mods-digit nelacoste-mods-digit-0 nelacoste-mods-digit-big\" src=\"Nelacoste-mods/img/speed/0.png\" alt=\"\">\n        </div>\n    </div>\n</div>\n<img class=\"nelacoste-mods-speedometer-bg\" src=\"Nelacoste-mods/img/speed/back.png\" alt=\"\" srcset=\"\">\n<div class=\"nelacoste-mods-speedometer__speed\"><img class=\"nelacoste-mods-speedometer-speed__arrow\" src=\"Nelacoste-mods/img/speed/arrow.png\" alt=\"\" srcset=\"\">\n  <div class=\"nelacoste-mods-speedometer-speed__data\"><span class=\"nelacoste-mods-speedometer-speed__value\"><img class=\"nelacoste-mods-digit nelacoste-mods-digit-0 nelacoste-mods-digit-big\" src=\"Nelacoste-mods/img/speed/0.png\" alt=\"\" srcset=\"\"></span></div>\n</div>\n<div class=\"nelacoste-mods-speedometer__mileage\"><span class=\"nelacoste-mods-speedometer-mileage__value\"><img class=\"nelacoste-mods-digit nelacoste-mods-digit-0 nelacoste-mods-digit-big\" src=\"Nelacoste-mods/img/speed/0.png\" alt=\"\" srcset=\"\"> <img class=\"nelacoste-mods-digit nelacoste-mods-digit-0 nelacoste-mods-digit-big\" src=\"Nelacoste-mods/img/speed/0.png\" alt=\"\" srcset=\"\"> <img class=\"nelacoste-mods-digit nelacoste-mods-digit-0 nelacoste-mods-digit-big\" src=\"Nelacoste-mods/img/speed/0.png\" alt=\"\" srcset=\"\"> <img class=\"nelacoste-mods-digit nelacoste-mods-digit-0 nelacoste-mods-digit-big\" src=\"Nelacoste-mods/img/speed/0.png\" alt=\"\" srcset=\"\"> <img class=\"nelacoste-mods-digit nelacoste-mods-digit-0 nelacoste-mods-digit-big\" src=\"Nelacoste-mods/img/speed/0.png\" alt=\"\" srcset=\"\"> <img class=\"nelacoste-mods-digit nelacoste-mods-digit-0 nelacoste-mods-digit-big\" src=\"Nelacoste-mods/img/speed/0.png\" alt=\"\" srcset=\"\"></span><img class=\"nelacoste-mods-speedometer-mileage__icon\" src=\"Nelacoste-mods/img/speed/km.png\" alt=\"\" srcset=\"\"></div>\n<div class=\"nelacoste-mods-speedometer__turns\">\n  <div class=\"nelacoste-mods-speedometer-turn__left\"></div>\n  <div class=\"nelacoste-mods-speedometer-turn__right\"></div>\n</div>\n<div class=\"nelacoste-mods-speedometer__params\">\n  <div class=\"nelacoste-mods-spedometer-param__lights nelacoste-mods-spedometer-param--active\"></div>\n  <div class=\"nelacoste-mods-spedometer-param__key nelacoste-mods-spedometer-param--active\"></div>\n  <div class=\"nelacoste-mods-spedometer-param__rem nelacoste-mods-spedometer-param--active\"></div>\n  <div class=\"nelacoste-mods-spedometer-param__doors nelacoste-mods-spedometer-param--active\"></div>\n</div>\n<div class=\"nelacoste-mods-speedometer__fuel\">\n  <div class=\"nelacoste-mods-speedometer-fuel__data nelacoste-mods-speedometer-data\">\n    <div class=\"nelacoste-mods-speedometer-fuel__icon\"></div>\n    <div class=\"nelacoste-mods-speedometer-fuel__value\"><img class=\"nelacoste-mods-digit nelacoste-mods-digit-5 nelacoste-mods-digit-small\" src=\"Nelacoste-mods/img/speed/5.png\" alt=\"\" srcset=\"\"> <img class=\"nelacoste-mods-digit nelacoste-mods-digit-4 nelacoste-mods-digit-small\" src=\"Nelacoste-mods/img/speed/4.png\" alt=\"\" srcset=\"\"></div>\n    <div class=\"nelacoste-mods-speedometer-fuel__bar\">\n      <div class=\"nelacoste-mods-fuel-bar__value\"></div>\n    </div>\n  </div>\n</div>\n<div class=\"nelacoste-mods-speedometer__progress-bar\">\n  <div class=\"nelacoste-mods-speedometer__damage\">\n    <div class=\"nelacoste-mods-speedometer-damage__data\">\n      <div class=\"nelacoste-mods-speedometer-damage__icon\"><img class=\"nelacoste-mods-damage__icon\" src=\"Nelacoste-mods/img/speed/damage.png\" alt=\"\" srcset=\"\"></div>\n      <div class=\"nelacoste-mods-speedometer-damage__bar\">\n        <div class=\"nelacoste-mods-damage-bar__value\"></div>\n      </div>\n    </div>\n  </div>\n  <div class=\"nelacoste-mods-speedometer__wash\">\n    <div class=\"nelacoste-mods-speedometer-wash__data\">\n      <div class=\"nelacoste-mods-speedometer-wash__icon\"><img class=\"nelacoste-mods-wash__icon\" src=\"Nelacoste-mods/img/speed/wash.png\" alt=\"\" srcset=\"\"></div>\n      <div class=\"nelacoste-mods-speedometer-wash__bar\">\n        <div class=\"nelacoste-mods-wash-bar__value\"></div>\n      </div>\n    </div>\n  </div>\n</div>", "nelacoste-mods-speedometer", (e, a) => this.onChangeInfo(e, a));

      this.create(e);

      window.interface("Hud").speedometer.show = 0;

    }

  },

  logoChanger: {

    data: {

      defaultLogo: "nelacoste-mods-logo-1",

      logo: "",

      prevLogo: ""

    },

    loadConfig() {

      const e = jsLoader.localStorage.getItem("nelacoste-mods-hud-logo");

      if (e === null) {

        this.data.logo = this.data.defaultLogo;

        this.saveConfig(this.data.defaultLogo);

        return;

      }

      this.data.logo = e;

    },

    saveConfig(e) {

      jsLoader.localStorage.setItem("nelacoste-mods-hud-logo", e);

    },

    applyHudLogo(e) {

      document.body.classList.add(e);

    },

    removeHudLogo(e) {

      document.body.classList.remove(e);

    },

    changeHudLogo(e) {

      if (this.data.prevLogo) {

        this.removeHudLogo(this.data.prevLogo);

      }

      this.applyHudLogo(e);

      this.data.prevLogo = e;

      if (e !== this.data.logo) {

        this.data.logo = e;

        this.saveConfig(e);

      }

    },

    addMenuOption() {

      jsLoader.mainMenu.addNewOption(3, "\u0412\u0430\u0440\u0438\u0430\u043d\u0442 \u043b\u043e\u0433\u043e", {

        data: [{

          id: "nelacoste-mods-logo-1",

          value: "1",

          img: "<img src=\"Nelacoste-mods/img/logo-1/1.png\" class=\"nelacoste-mods-prev-mn\">"

        }, {

          id: "nelacoste-mods-logo-2",

          value: "2",

          img: "<img src=\"Nelacoste-mods/img/logo-2/1.png\" class=\"nelacoste-mods-prev-mn\">"

        }],

        selectedId: this.data.logo,

        callback: ({

          id: e

        }) => {

          this.changeHudLogo(e);

        }

      });

    },

    init() {

      this.loadConfig();

      this.changeHudLogo(this.data.logo);

      this.addMenuOption();

    }

  },

  setStyles() {

    const el = document.createElement("style");

    el.innerHTML = `.nelacoste-mods-param__amount,.nelacoste-mods-weapon__ammo #nelacoste-mods-ammo__in-clip,.nelacoste-mods-weapon__ammo #nelacoste-mods-ammo__total{text-shadow:0 -.1852vh 0 #000,0 -.1852vh 0 #000,0 .1852vh 0 #000,0 .1852vh 0 #000,-.1852vh 0 0 #000,.1852vh 0 0 #000,-.1852vh 0 0 #000,.1852vh 0 0 #000,-.0926vh -.1852vh 0 #000,.0926vh -.1852vh 0 #000,-.0926vh .1852vh 0 #000,.0926vh .1852vh 0 #000,-.1852vh -.0926vh 0 #000,.1852vh -.0926vh 0 #000,-.1852vh .0926vh 0 #000,.1852vh .0926vh 0 #000,-.1852vh -.1852vh 0 #000,.1852vh -.1852vh 0 #000,-.1852vh .1852vh 0 #000,.1852vh .1852vh 0 #000,-.1852vh -.1852vh 0 #000,.1852vh -.1852vh 0 #000,-.1852vh .1852vh 0 #000,.1852vh .1852vh 0 #000}#app .window[data-dialog-type="2"] .window-table__item:first-child,.nelacoste-mods-param{margin-top:.463vh}#app .window .window__buttons .controls-button__container_disabled,.nelacoste-mods-hud,.nelacoste-mods-prev-mn{pointer-events:none}body{font-family:var(--font-famaly-all)}.nelacoste-mods-prev-mn{width:11vh;height:3vh;margin-left:2vh}#app .hud-radmir-radar{overflow:hidden;width:23vh;height:23vh;left:6vh;bottom:5vh;display:flex;align-items:center;justify-content:center;transform:scale3d(.9,.9,1);transform-origin:0% 100% 0px}#app .hud-hassle-map,#app .hud-hassle-map .map-mask,#app .hud-radmir-radar__radar,#app .window .window__image{border-radius:0}#app .hud-hassle-map>img,#app .hud-radmir-radar__radar>img,#app .hud-radmir-wanted,#app .overlay-container,#app .scrollable-container_type_1 .scrollable-container__rail_y,#app .vignette,#app .window .modal__pattern-wrapper{display:none}#app .hud-hassle-map .map-mask{height:155%!important;width:155%!important}@font-face{font-family:GothamPro;src:url(Nelacoste-mods/font/GothamPro-Black.ttf) format("truetype");font-weight:900;font-style:normal}@font-face{font-family:GothamPro;src:url(Nelacoste-mods/font/GothamPro-BlackItalic.ttf) format("truetype");font-weight:900;font-style:italic}@font-face{font-family:GothamPro;src:url(Nelacoste-mods/font/GothamPro-Bold.ttf) format("truetype");font-weight:700;font-style:normal}@font-face{font-family:GothamPro;src:url(Nelacoste-mods/font/GothamPro-Medium.ttf) format("truetype");font-weight:500;font-style:normal}@font-face{font-family:GothamPro;src:url(Nelacoste-mods/font/GothamPro.ttf) format("truetype");font-weight:400;font-style:normal}@font-face{font-family:GothamPro;src:url(Nelacoste-mods/font/GothamPro-Light.ttf) format("truetype");font-weight:300;font-style:normal}@font-face{font-family:GothamPro;src:url(Nelacoste-mods/font/GothamPro-LightItalic.ttf) format("truetype");font-weight:300;font-style:italic}@font-face{font-family:ALSRubl;src:url(Nelacoste-mods/font/ALSRubl.ttf) format("truetype");font-weight:400;font-style:normal}@font-face{font-family:SAfonts;font-weight:600;font-style:normal;src:url(Nelacoste-mods/font/SAfonts-Regular.ttf) format("truetype")}@font-face{font-family:BankGothic;font-weight:500;font-style:normal;src:url(Nelacoste-mods/font/BankGothicRUSSMedium.ttf) format("truetype")}@font-face{font-family:PricedownRus;font-weight:400;font-style:normal;src:url(Nelacoste-mods/font/PricedownRus.ttf) format("truetype")}:root{--bg:#000;--bg-20:#00000033;--bg-40:#00000066;--bg-50:#00000080;--bg-60:#00000099;--bg-80:#000000cc;--color:#fff;--color-10:#ffffff1a;--color-30:#ffffff4d;--font-famaly-all:GothamPro,"Open Sans";--add-bg:#000000cc;--add-bg-2:black;--progress-bg:black;--item-select-active:#85171a;--item-color-shadow:#85171a99;--color-buttom-active:#00800066;--color-buttom-hover:#0080001a;--border-container:0.1852vh solid #fff;--border-container-active:0.1852vh solid #85171a;--border-seriy:0.3704vh solid #797778;--border-bottom-white:0.4630vh solid #ffffff1a;--add-text:white}.nelacoste-mods-hud{width:100vw;height:100vh;z-index:-1}.nelacoste-mods-hud-base{transform-origin:top right;position:absolute;right:0;top:0}.nelacoste-mods-hud__radar-border{position:absolute;transform-origin:bottom left;left:4.8vh;bottom:3.8vh}.nelacoste-mods-radar__images{width:23.1vh;height:23.1vh}.nelacoste-mods-hud__green-zone{position:absolute;transform-origin:bottom right;right:8vh;bottom:5vh;transition:.35s;z-index:-1}.nelacoste-mods-green-zone__image{width:11.3889vh;height:4.8148vh}.nelacoste-mods-hud__logo{position:absolute;top:1vh;right:4.7222vh;transform-origin:top right}.nelacoste-mods-logo__bonus{background-color:#000;right:-1.2963vh;top:3.7037vh;font-style:normal;width:2.963vh;height:2.963vh;display:flex;align-items:center;justify-content:center;font-size:1.4815vh;color:#fff;position:absolute;border-radius:50%;font-weight:900}.nelacoste-mods-logo__image{background-size:contain;background-repeat:no-repeat;background-position:right;width:20.9259vh;height:5.5556vh}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="1"]{background-image:url(Nelacoste-mods/img/logo-1/1.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="2"]{background-image:url(Nelacoste-mods/img/logo-1/2.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="3"]{background-image:url(Nelacoste-mods/img/logo-1/3.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="4"]{background-image:url(Nelacoste-mods/img/logo-1/4.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="5"]{background-image:url(Nelacoste-mods/img/logo-1/5.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="6"]{background-image:url(Nelacoste-mods/img/logo-1/6.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="7"]{background-image:url(Nelacoste-mods/img/logo-1/7.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="8"]{background-image:url(Nelacoste-mods/img/logo-1/8.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="9"]{background-image:url(Nelacoste-mods/img/logo-1/9.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="10"]{background-image:url(Nelacoste-mods/img/logo-1/10.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="11"]{background-image:url(Nelacoste-mods/img/logo-1/11.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="12"]{background-image:url(Nelacoste-mods/img/logo-1/12.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="13"]{background-image:url(Nelacoste-mods/img/logo-1/13.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="14"]{background-image:url(Nelacoste-mods/img/logo-1/14.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="15"]{background-image:url(Nelacoste-mods/img/logo-1/15.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="16"]{background-image:url(Nelacoste-mods/img/logo-1/16.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="17"]{background-image:url(Nelacoste-mods/img/logo-1/17.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="18"]{background-image:url(Nelacoste-mods/img/logo-1/18.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="19"]{background-image:url(Nelacoste-mods/img/logo-1/19.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="20"]{background-image:url(Nelacoste-mods/img/logo-1/20.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="21"]{background-image:url(Nelacoste-mods/img/logo-1/21.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="22"]{background-image:url(Nelacoste-mods/img/logo-1/22.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="23"]{background-image:url(Nelacoste-mods/img/logo-1/23.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="24"]{background-image:url(Nelacoste-mods/img/logo-1/24.png)}.nelacoste-mods-logo-1 .nelacoste-mods-logo__image[data-server="25"]{background-image:url(Nelacoste-mods/img/logo-1/25.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="1"]{background-image:url(Nelacoste-mods/img/logo-2/1.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="2"]{background-image:url(Nelacoste-mods/img/logo-2/2.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="3"]{background-image:url(Nelacoste-mods/img/logo-2/3.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="4"]{background-image:url(Nelacoste-mods/img/logo-2/4.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="5"]{background-image:url(Nelacoste-mods/img/logo-2/5.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="6"]{background-image:url(Nelacoste-mods/img/logo-2/6.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="7"]{background-image:url(Nelacoste-mods/img/logo-2/7.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="8"]{background-image:url(Nelacoste-mods/img/logo-2/8.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="9"]{background-image:url(Nelacoste-mods/img/logo-2/9.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="10"]{background-image:url(Nelacoste-mods/img/logo-2/10.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="11"]{background-image:url(Nelacoste-mods/img/logo-2/11.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="12"]{background-image:url(Nelacoste-mods/img/logo-2/12.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="13"]{background-image:url(Nelacoste-mods/img/logo-2/13.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="14"]{background-image:url(Nelacoste-mods/img/logo-2/14.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="15"]{background-image:url(Nelacoste-mods/img/logo-2/15.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="16"]{background-image:url(Nelacoste-mods/img/logo-2/16.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="17"]{background-image:url(Nelacoste-mods/img/logo-2/17.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="18"]{background-image:url(Nelacoste-mods/img/logo-2/18.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="19"]{background-image:url(Nelacoste-mods/img/logo-2/19.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="20"]{background-image:url(Nelacoste-mods/img/logo-2/20.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="21"]{background-image:url(Nelacoste-mods/img/logo-2/21.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="22"]{background-image:url(Nelacoste-mods/img/logo-2/22.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="23"]{background-image:url(Nelacoste-mods/img/logo-2/23.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="24"]{background-image:url(Nelacoste-mods/img/logo-2/24.png)}.nelacoste-mods-logo-2 .nelacoste-mods-logo__image[data-server="25"]{background-image:url(Nelacoste-mods/img/logo-2/25.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="1"]{background-image:url(Nelacoste-mods/img/logo-3/1.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="2"]{background-image:url(Nelacoste-mods/img/logo-3/2.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="3"]{background-image:url(Nelacoste-mods/img/logo-3/3.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="4"]{background-image:url(Nelacoste-mods/img/logo-3/4.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="5"]{background-image:url(Nelacoste-mods/img/logo-3/5.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="6"]{background-image:url(Nelacoste-mods/img/logo-3/6.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="7"]{background-image:url(Nelacoste-mods/img/logo-3/7.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="8"]{background-image:url(Nelacoste-mods/img/logo-3/8.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="9"]{background-image:url(Nelacoste-mods/img/logo-3/9.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="10"]{background-image:url(Nelacoste-mods/img/logo-3/10.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="11"]{background-image:url(Nelacoste-mods/img/logo-3/11.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="12"]{background-image:url(Nelacoste-mods/img/logo-3/12.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="13"]{background-image:url(Nelacoste-mods/img/logo-3/13.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="14"]{background-image:url(Nelacoste-mods/img/logo-3/14.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="15"]{background-image:url(Nelacoste-mods/img/logo-3/15.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="16"]{background-image:url(Nelacoste-mods/img/logo-3/16.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="17"]{background-image:url(Nelacoste-mods/img/logo-3/17.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="18"]{background-image:url(Nelacoste-mods/img/logo-3/18.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="19"]{background-image:url(Nelacoste-mods/img/logo-3/19.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="20"]{background-image:url(Nelacoste-mods/img/logo-3/20.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="21"]{background-image:url(Nelacoste-mods/img/logo-3/21.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="22"]{background-image:url(Nelacoste-mods/img/logo-3/22.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="23"]{background-image:url(Nelacoste-mods/img/logo-3/23.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="24"]{background-image:url(Nelacoste-mods/img/logo-3/24.png)}.nelacoste-mods-logo-3 .nelacoste-mods-logo__image[data-server="25"]{background-image:url(Nelacoste-mods/img/logo-3/25.png)}.nelacoste-mods-hud__weapon{position:absolute;top:4.537vh;right:26.6667vh}.nelacoste-mods-weapon__icon{height:12.8704vh;width:12.8704vh}.nelacoste-mods-weapon__ammo{position:absolute;right:-2.5926vh;top:10vh;color:#c8e0fa;width:18.5185vh;text-align:center;display:flex;flex-direction:row;align-items:flex-end;justify-content:center}.nelacoste-mods-weapon__ammo #nelacoste-mods-ammo__in-clip,.nelacoste-mods-weapon__ammo #nelacoste-mods-ammo__total{font-family:GothamPro;font-weight:900;font-size:2.3148vh}.nelacoste-mods-hud__cash #nelacoste-mods-cash__value,.nelacoste-mods-hud__cash #nelacoste-mods-cash__value::before{color:#36662c;text-shadow:0 -.463vh 0 #000300,0 -.463vh 0 #000300,0 .463vh 0 #000300,0 .463vh 0 #000300,-.463vh 0 0 #000300,.463vh 0 0 #000300,-.463vh 0 0 #000300,.463vh 0 0 #000300,-.0926vh -.463vh 0 #000300,.0926vh -.463vh 0 #000300,-.0926vh .463vh 0 #000300,.0926vh .463vh 0 #000300,-.463vh -.0926vh 0 #000300,.463vh -.0926vh 0 #000300,-.463vh .0926vh 0 #000300,.463vh .0926vh 0 #000300,-.1852vh -.463vh 0 #000300,.1852vh -.463vh 0 #000300,-.1852vh .463vh 0 #000300,.1852vh .463vh 0 #000300,-.463vh -.1852vh 0 #000300,.463vh -.1852vh 0 #000300,-.463vh .1852vh 0 #000300,.463vh .1852vh 0 #000300,-.2778vh -.463vh 0 #000300,.2778vh -.463vh 0 #000300,-.2778vh .463vh 0 #000300,.2778vh .463vh 0 #000300,-.463vh -.2778vh 0 #000300,.463vh -.2778vh 0 #000300,-.463vh .2778vh 0 #000300,.463vh .2778vh 0 #000300,-.3704vh -.463vh 0 #000300,.3704vh -.463vh 0 #000300,-.3704vh .463vh 0 #000300,.3704vh .463vh 0 #000300,-.463vh -.3704vh 0 #000300,.463vh -.3704vh 0 #000300,-.463vh .3704vh 0 #000300,.463vh .3704vh 0 #000300,-.463vh -.463vh 0 #000300,.463vh -.463vh 0 #000300,-.463vh .463vh 0 #000300,.463vh .463vh 0 #000300,-.463vh -.463vh 0 #000300,.463vh -.463vh 0 #000300,-.463vh .463vh 0 #000300,.463vh .463vh 0 #000300}.nelacoste-mods-weapon__ammo #nelacoste-mods-ammo__total::before{content:"-";margin-right:.3704vh}.nelacoste-mods-hud__wanted{position:absolute;right:8.7037vh;top:22.6852vh}.nelacoste-mods-wanted__row{display:flex;flex-direction:row}.nelacoste-mods-wanted__row>img{width:5.0926vh;height:5.0926vh}#app .modal__close[data-v-85eb9678] img,#app .trade__close>img,.nelacoste-mods-hud__wanted--always-show .nelacoste-mods-wanted__inactive{opacity:0}.nelacoste-mods-hud__cash{position:absolute;right:8.8889vh;top:16.0185vh;transform:scale(1,.85);display:inline-flex;align-items:center}.nelacoste-mods-hud__cash #nelacoste-mods-cash__value::before{position:absolute;content:"j";font-family:ALSRubl;left:-3.8889vh;z-index:-1;margin-top:.2778vh;font-size:5.0926vh}.nelacoste-mods-hud__cash #nelacoste-mods-cash__value{font-weight:900;display:inline-block;letter-spacing:.2778vh;font-style:normal;font-size:7.5vh;font-family:SAfonts!important}.nelacoste-mods-hud__params{display:flex;flex-direction:column;position:absolute;right:4.6444vh;top:7.3148vh;justify-content:flex-end;height:9.1852vh;padding-bottom:.7407vh}.nelacoste-mods-param{display:flex;align-items:center}.nelacoste-mods-param__progress{width:16.2037vh;height:1.1111vh;box-shadow:#000 0 0 0 .4167vh}.nelacoste-mods-progress__value{height:1.1111vh}.show-values .nelacoste-mods-param__amount{opacity:1}.nelacoste-mods-param__amount{opacity:0;width:4.6296vh;color:#fff;font-size:1.6667vh;font-weight:500;margin-left:-50%;position:relative;display:flex;justify-content:center;text-align:center}.nelacoste-mods-param__health .nelacoste-mods-param__progress{background-color:#5a0c0e}.nelacoste-mods-param__health .nelacoste-mods-progress__value{width:50%;background-color:#b11a22}.nelacoste-mods-param__hunger .nelacoste-mods-param__progress{background-color:#5a2f10}.nelacoste-mods-param__hunger .nelacoste-mods-progress__value{width:50%;background-color:#ff872e}.nelacoste-mods-param__armour .nelacoste-mods-param__progress{background-color:#5e5e5e}.nelacoste-mods-param__armour .nelacoste-mods-progress__value{width:50%;background-color:#fff}.nelacoste-mods-param__breath{position:absolute;top:30vh}.nelacoste-mods-param__breath .nelacoste-mods-param__progress{background-color:#3c6893}.nelacoste-mods-param__breath .nelacoste-mods-progress__value{background-color:#9fcfff}.nelacoste-mods-param__freeze .nelacoste-mods-param__progress{background-color:#1f4f5a}.nelacoste-mods-param__freeze .nelacoste-mods-progress__value{background-color:#97ebff}.nelacoste-mods-speedometer{position:absolute;right:0;bottom:4vh;display:flex;transform-origin:center right;transition:.35s;color:#fff;font-family:GothamPro,sans-serif;z-index:-1}.nelacoste-mods-speedometer-bg{width:38.7037vh;height:13.8889vh;position:absolute;z-index:-1;display:flex}.nelacoste-mods-digit-big{width:1.2037vh;height:1.2963vh}.nelacoste-mods-digit-small{width:.9259vh;height:.9259vh}.nelacoste-mods-digit-small.nelacoste-mods-digit-1{width:.3704vh;height:.9259vh}.nelacoste-mods-digit-big.nelacoste-mods-digit-1{width:.5556vh;height:1.2963vh}.nelacoste-mods-digit-big.nelacoste-mods-digit-3{width:1.1111vh;height:1.2963vh}.nelacoste-mods-digit-big.nelacoste-mods-digit-4,.nelacoste-mods-digit-big.nelacoste-mods-digit-6{width:1.2963vh;height:1.2963vh}@keyframes turn{0%{opacity:.5}to{opacity:1}}@keyframes speed{0%{opacity:0}100%{opacity:1}}.nelacoste-mods-speedometer__turns{position:relative;top:5.8333vh;left:-6.4815vh;display:none}.nelacoste-mods-speedometer__turns>div{width:3.2407vh;height:1.8519vh;mask-image:url(Nelacoste-mods/img/speed/turn.svg);mask-size:contain;background-color:#c47521;opacity:.5}.nelacoste-mods-speedometer-turn__right{transform:rotate(180deg)}.nelacoste-mods-speedometer-turn--active{animation:.4s linear infinite alternate turn}.nelacoste-mods-speedometer-speed__arrow{transform:scale(-1);height:13.8889vh;width:13.8889vh}.nelacoste-mods-speedometer-speed__data{position:relative;text-align:center;bottom:8.3333vh}.nelacoste-mods-speedometer__params{display:flex;justify-content:space-around;position:relative;top:9.537vh;left:-13.4259vh;width:15.2778vh}.nelacoste-mods-speedometer__params>div{width:2.963vh;height:2.963vh;mask-size:contain;background-color:#c83f3c}.nelacoste-mods-speedometer__params>div.nelacoste-mods-spedometer-param--active{background-color:#69bd2c}.nelacoste-mods-spedometer-param__key{mask-image:url(Nelacoste-mods/img/speed/engine_icon.png)}.nelacoste-mods-spedometer-param__doors{mask-image:url(Nelacoste-mods/img/speed/door_icon.png)}.nelacoste-mods-spedometer-param__rem{mask-image:url(Nelacoste-mods/img/speed/belt_icon.png)}.nelacoste-mods-spedometer-param__lights{mask-image:url(Nelacoste-mods/img/speed/light_icon.png)}.nelacoste-mods-speedometer__progress-bar{position:absolute;bottom:61.1111vh;left:3.7037vh}.nelacoste-mods-speedometer__damage,.nelacoste-mods-speedometer__wash{background-color:#00000080;width:30.0926vh;margin-bottom:.5556vh;padding-left:.5556vh}.nelacoste-mods-speedometer-damage__data,.nelacoste-mods-speedometer-wash__data{display:flex;align-items:center;justify-content:space-between}.nelacoste-mods-speedometer-damage__icon,.nelacoste-mods-speedometer-wash__icon{margin-right:.5556vh}.nelacoste-mods-speedometer-damage__bar,.nelacoste-mods-speedometer-wash__bar{width:25.6481vh;height:1.7593vh}.nelacoste-mods-damage-bar__value,.nelacoste-mods-wash-bar__value{height:1.7593vh}.nelacoste-mods-speedometer-fuel__bar{width:10.6481vh;height:2.963vh;mask-image:url(Nelacoste-mods/img/speed/fuel_bar.png);mask-size:contain;mask-repeat:no-repeat;background-color:#252525;position:absolute;left:4.4444vh}.nelacoste-mods-fuel-bar__value{width:19%;height:2.963vh}.nelacoste-mods-speedometer__fuel{position:absolute;left:15.3704vh;top:5.3704vh;width:2.3148vh}#app .trade__card-values,.nelacoste-mods-speedometer-fuel__data{display:flex;flex-direction:column;align-items:center}.nelacoste-mods-speedometer-fuel__icon{width:1.5741vh;height:1.5741vh;background-color:#dc5f18;mask-image:url(Nelacoste-mods/img/speed/fuel_icon.png);mask-size:contain;margin-bottom:.3704vh}#app .dice-game__money:first-child,#app .login-form__input,.nelacoste-mods-speedometer-fuel__value{display:flex;align-items:center}.nelacoste-mods-speedometer-fuel__value>img:first-child{margin-right:.1852vh}.nelacoste-mods-wash__icon{width:2.6852vh;height:1.8519vh;margin:.463vh .2778vh 0}.nelacoste-mods-speedometer-wash__bar{background-color:#08474e99}.nelacoste-mods-wash-bar__value{width:50%;background-color:#1ea0aee6}.nelacoste-mods-damage__icon{width:3.0556vh;height:2.1296vh;margin:.1852vh .1852vh 0 0}.nelacoste-mods-speedometer-damage__bar{background-color:#5e5e5e;background-color:#635e1199}.nelacoste-mods-damage-bar__value{width:50%;background-color:#c1b929e6}.nelacoste-mods-speedometer__mileage{height:100%;margin:2.0370vh 0 0 1.2037vh;display:flex;align-items:flex-start}.nelacoste-mods-speedometer-mileage__value{display:flex;width:8.6111vh;margin-right:1.2963vh}.nelacoste-mods-speedometer-mileage__value>img{margin-right:.2778vh}.nelacoste-mods-speedometer-mileage__value>img:last-child{margin-right:0}.nelacoste-mods-speedometer__tachometer{position:absolute;width:17.963vh;height:11.5741vh;background-image:url(Nelacoste-mods/img/speed/back-tachometer.png);transform:scale(1.199);bottom:2.4074vh;left:-12.6852vh}.capture-table__col-kills,.capture-table__col-kills.my,.capture-table__timer{background-image:none!important}.nelacoste-mods-tachometer__data{position:relative;text-align:center;bottom:7.4074vh;width:11.4815vh;transform:scale(.86)}.nelacoste-mods-tachometer__arrow{transition:.2s;transform:rotate(180deg)}#app .radmir-chat-input__input input{color:#fff!important}#app .radmir-chat-input__input-lang{padding:0 .463vh .3704vh;color:#fff!important;border-left:.18vh solid #cdcdcd}#app .radmir-chat:before{width:70vw!important;background:linear-gradient(148deg,#141414d1 10%,#14141400 50%)!important}#app .radmir-chat-input__input{border-radius:.8333vh;background-color:var(--add-bg-2);border:.18vh solid #cdcdcd;padding:0 .93vh!important}#app .radmir-chat_inactive{opacity:1!important}#app .container{background:0 0;background-color:var(--add-bg);border-radius:0}#app .window .modal-container-wrapper{background:0 0;background-color:#000000d9;border-radius:0;border:none;box-shadow:none;padding:0;transform:scale(.8)}#app .window .modal-container{border:none;padding:0 0 2.22vh;border-radius:0}#app .window .modal__title{font-family:var(--font-famaly-all);font-style:normal;text-transform:none;line-height:2vh;color:var(--add-text);font-size:2vh;font-weight:700;background-color:#000;padding:1vh}#app .window .window__subtitle{font-family:var(--font-famaly-all);margin:0 2.96vh}#app .window .scrollable-container__container{mask-image:none!important;width:auto}#app .window .window__content-container{min-width:50vh}#app .window .window__content{min-width:initial!important}#app .window[data-dialog-type="2"] .window__content-container{background-color:#000;border:.1852vh solid #fff;border-radius:.7407vh;margin:1.5741vh}#app .window .window-table__item{background:0 0;border:0!important;border-radius:0;margin-top:0;height:2.3148vh;color:var(--color);box-shadow:none}#app .window[data-dialog-type="2"] .window-table__item{margin-left:.463vh;margin-right:.463vh}#app .window[data-dialog-type="2"] .window-table__item:last-child{margin-bottom:.463vh}#app .window .window-table__item:hover{background:#212121cc}#app .window .window-table__item.selected{background-color:#85171a!important;color:#fff!important}#app .window .window-table__col{justify-content:flex-start;padding:0 0 0 .93vh;font-weight:500}#app .window .window-table__item.selected p{color:#fff!important}#app .window .window__buttons{display:flex;align-items:center;justify-content:center;transform:scale(1.2);width:auto}#app .fuel__row,#app .window .window__buttons .controls-button__container{position:relative}#app .window .window__buttons .controls-button{position:absolute;width:100%}#app .inventory-main__after,#app .inventory-main__before,#app .window .window__buttons .controls-button-shadow{display:none}#app .window .window__buttons .controls-button--text,#app .window .window__buttons .controls-button-background,#app .window .window__buttons .controls-button-icon{opacity:0!important}#app .window .window__buttons .controls-button__container-text{background:#000;color:#fff;border-radius:.9259vh;padding:.1vh 1.4vh .2vh;line-height:2.31vh;font-weight:500;font-size:1.11vh;font-family:var(--font-famaly-all);border:.1852vh solid #fff}#app .window .window__buttons .controls-button__container:hover .controls-button__container-text{border:.1852vh solid #85171a;transform:translate(.2778vh,-.2778vh);background-color:#000!important;color:#fff!important;box-shadow:none}#app .window .window__buttons .controls-button__container_disabled .controls-button__container-text{opacity:.25}#app .window .window-input,#app .window .window-input__text-wrapper,#app .window .window-text__item,#app .window .window__description,#app .window .window__paginate{padding-left:2.96vh;padding-right:2.96vh}#app .window .input-field{border-radius:1.2vh;background-color:#2a2a2a;border:.1852vh solid #464646;box-shadow:none}#app .window .input-field_hoverable:hover{background-color:#2a2a2a66}#app .window .input-field_focused,#app .window .input-field_hoverable:hover.input-field_focused{background-color:#000;border:.1852vh solid #fff}#app .window .input-field input,#app .window .input-field__placeholder{font-family:var(--font-famaly-all);font-weight:500}#app .window .input-field_focused .input-field__placeholder,#app .window .input-field_focused input,#app .window .input-field_hoverable:hover.input-field_focuse .input-field__placeholder,#app .window .input-field_hoverable:hover.input-field_focuse input{color:#fff}#app .inventory{background:0 0;box-sizing:border-box}#app .inventory__container{justify-content:center}#app .inventory-action__modal,#app .inventory-extra__container,#app .inventory-main{background-image:radial-gradient(88.63% 124.53% at 37.23% 28.18%,#af713d 5.78%,#573647 44.33%,#332a46 65.83%);padding:2vh;border-radius:1vh;border:none}#app .inventory-extra__container{background:#332a46}#app .inventory-extra{margin-bottom:0;margin-left:1vh}#app .inventory-container__box{background-color:#0000004d;border-radius:1vh}#app .inventory-container__slot{background-color:#00000066}#app .inventory-capacity{background-color:#0000004d}#app .black-market__button,#app .casino-rullet-confirm-bet__button,#app .inventory-action__item__icon,#app .inventory-capacity,#app .inventory-capacity__bar__fill,#app .inventory-container__slot,#app .inventory-container__slot:before,#app .inventory-wear__bar__fill,#app .trade-items-main__action,#app .trade-items-main__stop{border-radius:1vh}#app .inventory-player{border:none}#app .inventory-action .inventory-item-value,#app .inventory-action .inventory-wear,#app .inventory-capacity{box-sizing:border-box}#app .inventory-action .inventory-wear{height:4vh}#app .inventory-capacity__bar,#app .inventory-wear__bar{background-color:#f4f1e133;border-radius:1vh;position:relative;bottom:-.5vh}#app .inventory-extra__content{padding-bottom:.833vw}#app .inventory-container__slot:before{background-image:linear-gradient(300deg,#ffc539cc,#ff7318cc)}#app .inventory-container__info__container{border:none;padding-top:.8vh;border-radius:1vh;background-color:#00000099}#app .inventory-action__modal{background-image:none;background-color:#00000099}#app .inventory-item-value{padding:0 2vh}#app .inventory-container__count,#app .inventory-container__slot-image{z-index:1}.inventory-container__info__container-wrapper>div{background-color:var(--bg-60);border-radius:1vh;padding-top:.8vh;border:none}.inventory-container__info__container-wrapper .inventory-container__actions{border-bottom-left-radius:1vh;border-bottom-right-radius:1vh;overflow:hidden}#app .inventory-extra__container:not(:first-child){margin-left:1vh}#app .authorization,#app .authorization__gradient,#app .black-market,#app .death,#app .modal__cards-container[data-v-85eb9678]:before,#app .trade-items{background:0 0}#app .trade-items__container{margin-bottom:5vh}#app .trade-items-main__content{background-image:radial-gradient(88.63% 124.53% at 37.23% 28.18%,#af713d 5.78%,#573647 44.33%,#332a46 65.83%);padding:2vh;border-radius:1vh}#app .trade-items-main__content:nth-child(2){background:#332a46}#app .quests-progress-info{background:0 0;padding:0;top:auto;right:auto;bottom:11vh;left:33vh;height:17.31vh;width:30vh;align-items:center}#app .quests-progress-info__before{background-image:url(Nelacoste-mods/img/interfaces/bg-quest.png);background-repeat:no-repeat;background-size:contain;opacity:1;width:30vh;height:17.31vh;top:-.2vh}#app .quests-progress-info__content{display:flex;flex-direction:column-reverse;align-items:flex-start;justify-content:flex-end;width:100%;height:8.2vh;padding-left:9vh;padding-top:2vh}#app .buy-car-number .columns>div:last-child .column-title>span:first-child,#app .modal__card-data[data-v-85eb9678] .text,#app .modal__card-image[data-v-85eb9678],#app .trade__button img{display:none}#app .quests-progress-info__text{margin-top:.3vh;padding-top:0;text-shadow:none;display:none}#app .quests-progress-info__title:before{content:"\u0417\u0430\u0434\u0430\u043d\u0438\u0435:";padding-right:.463vh}#app .quests-progress-info__progress,#app .quests-progress-info__text,#app .quests-progress-info__title-text,#app .quests-progress-info__title:before{text-align:left;color:#000;font-family:var(--font-famaly-all);font-weight:500;font-size:1.2vh;line-height:130%}#app .quests-progress-info__title-text,#app .quests-progress-info__title:before{font-weight:600;font-size:1.3vh}#app .quests-progress-info__title{flex-wrap:wrap;justify-content:flex-start;margin-bottom:.3vh}#app .quests-progress-info__progress{text-shadow:none}#app .trade__cards{position:absolute;top:-2vh;right:-29.8vh;width:92vh}#app .trade{width:32.28vh;height:40vh;border-radius:0;background:#323232;padding:.8vh;min-height:40vh}#app .trade__title{position:absolute;width:32.28vh;text-align:center;background:#0d99cc;font-family:BankGothic;font-style:normal;font-weight:400;font-size:2.0370vh;line-height:1.2963vh;text-transform:lowercase;padding:.8333vh 0;top:0;left:0}#app .trade__attention,#app .trade__button .text,#app .trade__card-button .text{font-size:1.4815vh;font-family:BankGothic;font-style:normal;transform:scale(1,1.5)}#app .modal__close[data-v-85eb9678],#app .trade__close{z-index:2;top:.5vh;right:1vh;background:url(Nelacoste-mods/img/interfaces/close.55ec58fa.svg) center;width:2vh;height:2vh}#app .trade__attention{background:0 0;line-height:1.3889vh;text-transform:lowercase;padding:0;text-align:left;color:#ebebeb;text-shadow:.0926vh .1852vh 0 rgba(0,0,0,.25);margin-top:6vh;border-radius:0}#app .trade__button-container{position:absolute;bottom:-3.8vh;margin-top:0;width:32.28vh;left:0}#app .trade__button{width:32.28vh;background:#0d99cc;padding:1vh 0;height:auto;border-radius:0}#app .trade__button .text,#app .trade__card-button .text{line-height:1.2963vh;text-transform:uppercase}#app .trade__button:hover{box-shadow:none;color:#f7c822}#app .modal__cards[data-v-85eb9678]{display:flex;align-items:flex-start;flex-direction:column;margin-top:2vh;flex-wrap:nowrap}#app .modal__card-data[data-v-85eb9678],#app .stall__goods-list__row .price{margin-top:0}#app .modal__card[data-v-85eb9678]{background:0 0;text-align:left;border-radius:0;padding:.2vh 0;height:3vh;width:100%}#app .modal__card[data-v-85eb9678]:hover{box-shadow:none;transform:scale3d(1,1,1);background-color:var(--item-select-active)}#app .modal__card-data[data-v-85eb9678] .title:before{content:"-";margin-left:.5vh;margin-right:.2vh}#app .modal[data-v-85eb9678]{border-radius:0;background-color:var(--add-bg);padding:0}#app .modal__input[data-v-85eb9678]{margin:4vh 1.85vh 0;border-radius:.9259vh;background-color:#000;border:.1852vh solid #fff}#app .modal__input[data-v-85eb9678].error{border:.1852vh solid red}#app .modal__input[data-v-85eb9678] input{line-height:3vh;font-weight:500;font-size:1.11vh}#app .modal__input[data-v-85eb9678] input::placeholder{color:#949494}#app .modal__input[data-v-85eb9678] svg{margin-left:-.5741vh}#app .modal__button[data-v-85eb9678]{min-width:1vh;background-color:#000!important;color:#fff!important;border-radius:.9259vh;padding:.1vh 1.4vh .2vh;line-height:2.5vh;font-weight:500;font-size:1.11vh;text-transform:capitalize;border:.1852vh solid #fff;margin-top:1vh 1.85vh 1.85vh}#app .modal__button[data-v-85eb9678]:hover{border:.1852vh solid #85171a;transform:translate(.2778vh,-.2778vh);background-color:#000!important;color:#fff!important;box-shadow:none}#app .buy-car-number .number-types,#app .modal__card-data[data-v-85eb9678] .title{display:flex;flex-direction:row}#app .modal__title[data-v-85eb9678]{background-color:var(--add-bg-2);position:absolute;top:0;left:0;width:100%;text-indent:.7407vh;padding:.4vh 0 .4vh 1.85vh}#app .modal__cards-container[data-v-85eb9678]{padding:2vh 1.85vh 1.85vh}#app .modal__close[data-v-85eb9678]{z-index:7}#app .trade__card-image img{width:15vh}#app .trade__card-image{background:0 0;width:auto!important;border:.2778vh solid #0d99cc;height:auto;margin:-1.5vh 0 0}#app .trade__card.trade__card_player .trade__card-image{margin-top:2vh}#app .trade__card.you .trade__card-values{margin-bottom:7vh;display:flex;align-items:center;justify-content:center;flex-direction:column}#app .trade__card{background:#323232;border-radius:0;padding:0;height:40vh}#app .trade__card-button .text,#app .trade__card-button.wait,#app .trade__card-name,#app .trade__card-text,#app .trade__card-value,#app .trade__card_player .trade__card-button{font-family:BankGothic;font-size:1.4815vh!important;font-weight:400!important;line-height:1.3889vh;text-transform:lowercase;transform:scale(1,1.5);color:#ebebeb;text-shadow:.0926vh .1852vh 0 rgb(0 0 0 / 25%)}#app .trade__card.you .trade__card-text{margin-bottom:-9vh}#app .trade__card-values>div,#app .trade__card.you>div:nth-child(2){margin:0!important}#app .trade__card-values>div:first-child{margin-bottom:2vh!important}#app .trade__card-name{margin-top:-4vh}#app .trade__card-data .data{margin-top:3vh;padding:0 1.5vh}#app .trade__card-value{margin-bottom:3vh;margin-top:0}#app .trade__card-value .title,#app .trade__card-value .value{margin:0}#app .trade__card-value.redo img{width:2.1vh}#app .trade__card.you:before{content:"\u0412\u0430\u0448\u0430 \u0441\u0442\u043e\u0440\u043e\u043d\u0430";left:0}#app .trade__card.trade__card_player:before{content:"\u0414\u0440\u0443\u0433\u0430\u044f \u0441\u0442\u043e\u0440\u043e\u043d\u0430";right:0}#app .trade__card.trade__card_player:before,#app .trade__card.you:before{position:relative;width:28.89vh;text-align:center;background:#0d99cc;font-family:BankGothic;font-style:normal;font-weight:400;color:#fff;font-size:2.0370vh;line-height:1.2963vh;text-transform:lowercase;padding:.8333vh 0 .8333vh 5vh;display:flex;justify-content:center;top:0}#app .cars-shop__cars-list .item.type-1,#app .cars-shop__cars-list .item.type-2{padding-top:2.31vh;margin-top:0!important}#app .trade__card-image.player1:hover{background:#0d99cc}#app .trade__card-value .value svg{margin-top:.5vh}#app .trade__card.you .trade__card-button{width:28.89vh;border-radius:0;padding-left:1.67vh;padding-right:1.67vh;height:3.4vh;overflow:visible}body #app .trade__card.you .trade__card-button:hover{background-color:#9f56d8!important}#app .dice-game__player-card img:first-child,#app .trade__card.you .trade__card-button::after{opacity:0}#app .trade__card-button.wait,#app .trade__card_player .trade__card-button{width:28.89vh;border-radius:0;margin-bottom:-3.2vh;padding-left:1.67vh;padding-right:1.67vh;height:2.35vh;display:flex;align-items:center;justify-content:center}#app .trade__card_player .trade__card-button{background:#32c131}#app .trade__card-button.wait{background:#e23924!important}#app .trade__card-button.wait:before{content:"\u0421\u0442\u0430\u0442\u0443\u0441:";margin-right:.9259vh}#app .trade__card-button.no-ready::after,#app .trade__card-button.ready::after{content:"";position:absolute;bottom:-3.8vh;left:0;width:28.89vh;height:3.5vh;z-index:-2;border-radius:0;opacity:1!important}#app .trade__card-button.ready::after{background:#e23924}#app .trade__card-button.no-ready::after{background:#32c131}#app .manage-card__stat,#app .manage__close,#app .manage__modal-close,#app .manage__modal-item,#app .st-card__close,#app .trade-skin__bg{filter:grayscale(1)}#app .trade-skin__buttons .button--main{background-color:var(--color);color:var(--bg)}#app .music_with-hover .music-modal__button:hover,#app .trade-skin__buttons .button--main:hover{box-shadow:0 1.11vh 2.04vh var(--color-30)}#app .buy-car-number{background:0 0;background-color:var(--add-bg);border-radius:0;padding:0;width:92vh;height:60vh}#app .fuel__close .controls-button:hover,#app .fuel__container{background-color:var(--add-bg)}#app .buy-car-number .title{text-align:left;font-size:2.3148vh!important;font-weight:700!important;background-color:var(--add-bg-2)!important;padding:.8333vh 0 .8333vh .8333vh!important;color:#ffc600}#app .buy-car-number .close-button{top:.3vh;right:1vh}#app .buy-car-number .columns{display:flex;align-items:flex-start;flex-direction:row;padding:2vh;margin-top:0}#app .buy-car-number .column-title{margin-bottom:2vh;font-family:var(--font-famaly-all);font-style:normal;font-weight:400;font-size:1.8519vh;line-height:2.3889vh;letter-spacing:-.02em;text-indent:.5556vh;text-transform:lowercase}#app .cars-shop,#app .fuel,#app .info-card__head-data .title{font-family:BankGothic;font-style:normal}#app .buy-car-number .columns>div:first-child{display:flex;flex-direction:column;align-items:flex-start}#app .buy-car-number .columns>div:first-child .column-title:before{content:"\u0414\u043b\u044f \u043d\u0430\u0447\u0430\u043b\u0430 \u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435";text-transform:initial;text-indent:0}#app .buy-car-number .columns>div:first-child .column-title:after{content:":";text-transform:initial;text-indent:.1852vh}#app .buy-car-number .number-types button{width:10vh;height:3vh;border-radius:0;background:rgb(255 255 255 / 10%);color:#fff}#app .buy-car-number .number-types button.active{background:rgb(0 128 0 / 40%)}#app .buy-car-number .columns>div:last-child .column-title:before{content:"\u0410 \u0442\u0435\u043f\u0435\u0440\u044c \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u043d\u043e\u043c\u0435\u0440, \u043a\u043e\u0442\u043e\u0440\u044b\u0439 \u0432\u044b \u0445\u043e\u0442\u0438\u0442\u0435 \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u044c \u043d\u0430 \u0441\u0432\u043e\u0439 \u043b\u0438\u0447\u043d\u044b\u0439 \u0422\u0421";text-transform:initial;text-indent:0}#app .buy-car-number .columns>div:last-child{width:49vh;margin-left:0}#app .buy-car-number .available-symbols,#app .buy-car-number .number-format{color:#ffffffb3;animation:.3s infinite paused blink1}#app .buy-car-number .available-symbols,#app .stall__good-data .data>div{margin-top:1vh}@keyframes blink1{0%{color:#ffffffb3}50%{color:#fff}to{color:#4e4e4e}}#app .fuel{display:flex;justify-content:flex-end;align-items:center;margin-left:-10vh;font-weight:400}#app .fuel__container{display:flex;justify-content:center;align-items:center;margin:0;border-radius:0;padding:0 2vh 3vh;width:42vh}#app .fuel-classification>div:first-child .fuel-classification__subtitle,#app .fuel-classification__column-before,#app .fuel-classification__column.fuel-classification__column_electro.fuel-classification__column_disabled,#app .fuel-classification__marker,#app .fuel-classification__title,#app .fuel-tank__fill--after,#app .fuel-tank__fill--before,#app .fuel-volume-bar,#app .fuel-volume__icon,#app .fuel__close .controls-button--text,#app .fuel__close .controls-close--text,#app .fuel__container-before,#app .fuel__content>div:nth-child(3) .fuel__subtitle{display:none}#app .fuel__content{width:100%}#app .fuel__close{justify-content:center;transition:.25s;left:auto!important;right:-1.3vh;top:.5vh!important;display:flex;transform:scale(1.5);align-items:center}#app .fuel__close .controls-button{background:#00447c96;height:auto}#app .fuel__close .controls-button:before{content:"";background:url(Nelacoste-mods/img/interfaces/close.55ec58fa.svg) center no-repeat;width:1.8519vh;height:1.8519vh}#app .fuel__title{border:0;left:-2vh;top:0;text-indent:.5vh;text-align:left;background:#018affb0;color:#fff;font-size:2.0370vh;line-height:1.2963vh;text-transform:lowercase;padding:.8333vh 0 .8333vh 1vh;position:relative;width:42vh}#app .fuel-volume__text{display:flex;justify-content:center;align-items:center;width:100%}#app .fuel-classification__subtitle{color:transparent;font-size:0;width:100%;display:flex;justify-content:center;align-items:center;margin-left:-2vh}#app .fuel-classification>div:nth-child(2) .fuel-classification__subtitle:before,#app .fuel-tank__volume,#app .fuel-volume__text>div:last-child,#app .fuel-volume__value_active{font-size:2.5vh;font-style:normal;color:#e2bd63;text-shadow:.0926vh .1852vh 0 rgba(0,0,0,.25);border-radius:0;box-shadow:none;text-shadow:.463vh .463vh 0 rgb(0 0 0 / 25%);letter-spacing:.463vh}#app .fuel-volume__value_active{display:flex}#app .fuel-volume__value_active:before{content:"\u0412 \u0431\u0430\u043a\u0435:";padding-right:1vh;text-transform:initial;letter-spacing:normal;color:#ebebeb}#app .fuel-volume__text>div:last-child{color:rgb(235 235 235 / 60%)}#app .fuel-classification{flex-direction:column-reverse}#app .fuel-classification>div:nth-child(2) .fuel-classification__subtitle:before{content:"\u0417\u0430\u043f\u0440\u0430\u0432\u043a\u0430 \u043d\u0430:";letter-spacing:normal!important;color:#ebebeb!important}#app .fuel-classification>div:nth-child(2)>div:last-child{height:2vh}#app .fuel-classification__tank{transform:rotate(90deg);width:3vh;position:relative;margin:0;top:2.54vh;left:27.7vh}#app .fuel__tank-empty{width:100%;transform:rotate(-90deg);top:-.8vh;left:-4.55vh;position:relative;background:0 0}#app .fuel-tank{height:36.7vh;background:rgb(255 255 255 / 50%);overflow:visible;width:1vh;margin-top:-7vh}#app .fuel-tank__fill:before{content:'';background:#fff;box-shadow:0 0 .9259vh 0 #000;border-radius:2vh;margin:-1vh;display:flex;width:1.5vh;height:.8vh}#app .fuel-tank__volume{transform:rotate(-90deg);left:-3.7vh;top:-14.5vh;justify-content:flex-end;font-weight:400!important;color:#529541;font-size:2.8vh}#app .fuel-tank__fill{background:rgba(255,121,0,.5)}#app .fuel-classification__content{height:auto;position:absolute;top:9.5vh;left:-2vh;margin-top:0}#app .fuel-classification__column{margin-right:.7vh;width:10vh;height:5vh;border:0;border-top:.5556vh solid transparent;background-color:var(--add-bg);display:flex;flex-direction:row;align-items:center;justify-content:center;padding:0;transition:.25s}#app .fuel-classification__column:last-child,#app .registration-personalization-item:nth-child(4n){margin-right:0}#app .fuel-classification__number{margin:0 .6vh .6vh 0;font-size:4vh;font-weight:400;color:#fff;text-shadow:.463vh .463vh 0 rgb(0 0 0 / 25%)}.report-appeal__list,.report-popularity__list{margin-left:1vh;margin-right:1vh}#app .fuel-classification__column:hover .fuel-classification__number,#app .fuel-classification__column:hover .fuel-classification__title,.report-button:hover .repot-button-title{color:#ffb200}#app .fuel-classification__column.fuel-classification__column_active{border-top:.5556vh solid #ff7900;background:rgb(0 28 0 / 70%)}#app .fuel-classification__column.fuel-classification__column_electro.fuel-classification__column_electro-active{border-top:.5556vh solid #ff7900;background:rgb(0 28 0 / 70%)!important}#app .fuel-button{color:var(--add-text)!important;background-color:var(--add-bg)!important;padding:.4vh 0;text-transform:capitalize;line-height:2.96vh;opacity:1;position:absolute;bottom:-15vh;font-weight:400;font-size:2vh;left:-2vh;width:42vh;letter-spacing:normal}#app .fuel-button__icon{width:2.5vh;margin-left:1vh;margin-top:0}#app .fuel-button:hover{color:#ffb200!important;opacity:1}#app .fuel-message{bottom:5vh;width:42vh;margin-left:2vh}#app .fuel-message .fuel__subtitle{font-style:normal}#app .fuel-classification__icon--electro{margin-bottom:0}#app .fuel-classification__column.fuel-classification__column_electro{width:42vh}#app .fuel-classification__column.fuel-classification__column_electro .fuel-classification__title{display:block;transform:rotate(0);font-size:4vh;font-weight:400;color:#fff;text-shadow:.463vh .463vh 0 rgb(0 0 0 / 25%);margin:0 .6vh 0 0}#app .fuel-tank__battery{background:0 0;mask:none;overflow:visible}#app .manage__container,#app .manage__modal,#app .st-card__container,#app .stall__container{border-radius:.7407vh;background:0 0;background-color:var(--all-bg5)}#app .manage__modal-item:hover{filter:brightness(1);background-color:#303030;box-shadow:0 1.11vh 2.04vh var(--color-30)}#app .manage-item__image,#app .manage-row__text,#app .st-card__item-image{filter:grayscale(1) brightness(3)}#app .manage-card,#app .manage-item,#app .manage-row,#app .manage__banner,#app .st-card__item{background:0 0;background-color:#ffffff40}#app .manage-item:hover,#app .st-card__item:hover,#app .stall__goods{background-color:#ffffff40}#app .manage-card__text,#app .manage__banner-text,#app .manage__banner-title,#app .manage__modal-item .text,#app .stall__back,#app .stall__good-data .data .amount,#app .stall__good-data .data .name,#app .stall__good-data .data .seller{color:var(--color)}#app .manage-row.owner{display:flex;flex-direction:column;align-items:center;justify-content:center}#app .manage__modal button,#app .stall__button{background:#fff;color:#000}#app .manage__modal button:hover{box-shadow:0 0 1.8519vh #ffffff40!important}#app .stall__head{filter:grayscale(1) brightness(1.5)}#app .stall__goods-list__col{transform:scale(1.5);margin-left:6vh}#app .stall__goods-list__row{margin-top:4vh}#app .stall__goods-list__row:first-child{margin:0}#app .stall__goods-list__col:first-child{margin-left:0}#app .stall__back img{filter:invert(1)}#app .stall__goods-container{margin:0;height:25vh}#app .stall__goods-list{padding:4.17vh 0 2.3vh}#app .info-card{background:rgba(0,0,0,.6);border-radius:0;width:41.4815vh;height:22.2222vh}#app .info-card .info-card__head{background:0 0;height:100%;margin-top:.4vh}#app .info-card__head img.icon{top:13vh!important;opacity:.5}#app .info-card__head-data{position:absolute;top:0;left:0;height:100%;margin:0}#app .info-card .biz,#app .info-card .house{height:100%;margin:0}#app .info-card__head-data .title{font-size:1.4815vh;line-height:1.2963vh;font-weight:400;text-transform:lowercase;background:rgb(13 153 204 / 90%);transform:scale(1,1.5);width:42vh;padding:.2vh 0 .2vh 1vh}#app .info-card .biz .text,#app .info-card .house .text,#app .info-card__data-row>div,#app .info-card__head-data .status{background:0 0;font-family:BankGothic;font-style:normal;font-size:2.0370vh;line-height:1.3889vh;text-transform:lowercase;font-weight:400;text-align:left;color:#ebebeb;text-shadow:.0926vh .1852vh 0 rgba(0,0,0,.25);border-radius:0;box-shadow:none}#app .info-card .biz .text,#app .info-card .house .text,#app .info-card__head-data .status{margin-left:1.9vh;position:absolute;bottom:3vh}#app .info-card .info-card__data{background:0 0;padding:4vh 0 0;height:100%;bottom:0;display:flex;align-items:flex-start;justify-content:flex-start}#app .info-card__data-row{width:100%;display:flex;flex-direction:column-reverse;align-items:center}#app .info-card .info-card__data-row .title{color:#e2bd63;font-size:2.3148vh}#app .info-card__data-row>div{margin-bottom:.3704vh;display:flex}#app .info-card .info-card__data-row .text::after{content:':';margin-right:1vh}#app .info-card .params{margin-left:1.9vh;margin-top:2vh}#app .info-card .params .info-card__data-row{flex-direction:row-reverse;justify-content:flex-end;margin-top:0}#app .info-card .params .info-card__data-row .title{margin-top:.6481vh}#app .info-card__head-data .status:before{content:"\u0421\u0442\u0430\u0442\u0443\u0441:";margin-right:1vh;color:#ebebeb}#app .info-card .biz .text>span{color:#ebebeb!important}#app .info-card .house .text>span{margin-top:.7vh}#app .info-card__head-data .status{color:#529541;display:flex}#app .info-card__head-data .status.closed{color:#e23924}#app .info-card .params>div:last-child .title{color:#529541}.capture.iface-centered{justify-content:flex-start}#app .capture-table{bottom:27vh;left:4vh;background:0 0;background-color:#00000080;border-radius:0;align-items:flex-start;flex-direction:column;padding:3.4vh 2vh 1vh}#app .capture-table__col .name,#app .capture-table__col-kills,#app .capture-table__timer{text-shadow:0 -.1852vh 0 #000,0 -.1852vh 0 #000,0 .1852vh 0 #000,0 .1852vh 0 #000,-.1852vh 0 0 #000,.1852vh 0 0 #000,-.1852vh 0 0 #000,.1852vh 0 0 #000,-.0926vh -.1852vh 0 #000,.0926vh -.1852vh 0 #000,-.0926vh .1852vh 0 #000,.0926vh .1852vh 0 #000,-.1852vh -.0926vh 0 #000,.1852vh -.0926vh 0 #000,-.1852vh .0926vh 0 #000,.1852vh .0926vh 0 #000,-.1852vh -.1852vh 0 #000,.1852vh -.1852vh 0 #000,-.1852vh .1852vh 0 #000,.1852vh .1852vh 0 #000,-.1852vh -.1852vh 0 #000,.1852vh -.1852vh 0 #000,-.1852vh .1852vh 0 #000,.1852vh .1852vh 0 #000}.capture-table__col{flex-direction:row-reverse}.capture-table__col-kills{font-style:normal!important;color:red!important;font-size:2.4vh!important;width:auto!important;height:auto!important}.capture-table__col .name,.capture-table__timer{font-style:normal!important;font-size:2vh!important;font-weight:800!important}.capture-table__col .name{color:#dcdddf!important}.capture-table__timer{position:absolute;bottom:6vh;left:2.7vh;color:#09bb09!important}.capture-table__timer:before{content:"\u0412\u0440\u0435\u043c\u044f:";margin-right:.8333vh}#app .cars-shop{text-transform:lowercase;text-shadow:.463vh .463vh 0 rgb(0 0 0 / 25%)}#app .cars-shop__close{background:rgba(226,57,36,.5);border-radius:0;left:auto;right:2vw}#app .cars-shop__help,#app .cars-shop__info{right:4vh;background:rgba(0,0,0,.5);border-radius:0}#app .cars-shop__help{bottom:4vh;height:13vh;align-items:flex-start}#app .cars-shop__info{top:27vh;left:auto}#app .cars-shop__bank{top:auto;bottom:0;right:auto;font-size:2.6vh;line-height:2.3vh;font-weight:500;background:rgba(0,0,0,.5);padding:1vh 2vh 1vh 1vh;color:#ebebeb;text-shadow:none}#app .cars-shop__cars{background:0 0;margin:0;width:54vh;bottom:-13vh;left:53%;transform:translateX(-50%) rotateZ(-90deg)}#app .cars-shop__cars-list .item .item-logo img,#app .cars-shop__help--arrow,#app .cars-shop__info-model .data-meta,#app .cars-shop__info-model .logo{display:none}#app .cars-shop__cars-list{margin-top:0;margin-right:0;height:36vh;width:5vh}#app .cars-shop__cars-list .item{width:100vh;pointer-events:none}#app .cars-shop__cars-list .item.type-2{pointer-events:auto}#app .cars-shop__cars-list .item.type-1,#app .cars-shop__cars-list .item.type-2{filter:none;font-size:2.96vh;color:#fff}#app .cars-shop__cars-list .item .text,#app .cars-shop__help--button{color:transparent;text-shadow:none}#app .cars-shop__cars-list>div:nth-child(2).type-2{padding:3.5vh 0}#app .cars-shop__cars:after,#app .cars-shop__cars:before{position:absolute;top:7.6vh;z-index:-11}#app .cars-shop__cars:after,#app .cars-shop__cars:before,#app .cars-shop__help--button:after,#app .cars-shop__help--button:before{content:"";transform:rotate(90deg);width:5.5vh;height:4.5vh;background:url(/Nelacoste-mods/img/interfaces/arrow-cars-shop.svg) center/cover no-repeat;display:flex;justify-content:center;align-items:center}#app .cars-shop__cars:after{top:18.2vh;transform:rotate(-90deg)}#app .cars-shop__help--button{position:absolute;bottom:2.8vh;right:5vh;display:flex;width:auto;height:auto;background:0 0}#app .cars-shop__help--button:before{height:5.5vh;transform:rotate(0);margin-right:1.5vh}#app .cars-shop__help .text{margin:0;background:rgb(13 153 204 / 90%);padding:0 2vh;text-shadow:none}#app .cars-shop__help--button:after{height:5.5vh;transform:rotate(180deg)}#app .cars-shop__bank img{margin:0 0 .5vh .93vh;width:1.3vh}#app .cars-shop__info-model .data-name:before{content:"\u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435:"}#app .cars-shop__info-model .data-name{font-weight:400;display:flex;flex-direction:column;align-items:center}#app .cars-shop__info-buttons .button,#app .cars-shop__info:before{font-size:2.6vh;line-height:2.3vh;font-weight:500;color:#ebebeb;text-shadow:none}#app .cars-shop__info-buttons .button img,#app .cars-shop__result-buttons>div>img,#app .cars-shop__result-data .position-name,#app .cars-shop__result-data .positions>div:first-child,#app .dice-game__money img:first-child,#app .dice-game__result-roll .roll-img,#app .dice-game__result-roll .text{display:none}#app .cars-shop__info:before{content:"vehicle";width:41vh;background:rgb(13 153 204 / 90%);padding:0 0 .2vh 2vh;position:absolute;left:0;top:0;text-indent:2vh}#app .cars-shop__info-model{justify-content:center}#app .cars-shop__info-model .data{margin-left:0}#app .cars-shop__info--text{font-size:2.96vh;line-height:2.87vh;width:96%;text-align:center;margin-left:.8vh}#app .cars-shop__info-colors{justify-content:center;margin-top:2.3vh}#app .admin-bottom__tabs .tab,#app .admin-menu__item,#app .cars-shop__info-colors .color,#app .cars-shop__info-colors .color-bl{border-radius:0}#app .cars-shop__info-buttons .button{border-radius:0;width:50%;background:rgba(0,0,0,.5);padding:0 0 .2vh;height:3.5vh}#app .cars-shop__info-buttons .button:hover{box-shadow:none;color:#f7c822}#app .cars-shop__info-buttons .button:last-child:before{content:"\u0422\u0435\u0441\u0442-\u0414\u0440\u0430\u0439\u0432"}#app .cars-shop__info-buttons{position:absolute;width:40.85vh;left:0;bottom:-4.5vh}#app .cars-shop__result{background:0 0;font-family:GothamPro;text-transform:initial;font-weight:700;text-shadow:none}#app .cars-shop__result-data{background:0 0;background-color:var(--add-bg);filter:none;padding:5vh 2vh 6vh;height:auto!important;position:relative}#app .cars-shop__result-data .title{position:absolute;top:0;left:0;text-indent:.8vh;font-size:1.5vh;background-color:var(--add-bg-2);padding:.8333vh 0 .8333vh .8333vh;color:transparent;width:36.11vh;text-align:left;height:3.2vh}#app .cars-shop__result-data .positions:before,#app .cars-shop__result-data .positions>div:last-child:before{content:"\u0412\u044b \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043b\u044c\u043d\u043e \u0445\u043e\u0442\u0438\u0442\u0435 \u043a\u0443\u043f\u0438\u0442\u044c \u044d\u0442\u043e\u0442 \u0442\u0440\u0430\u043d\u0441\u043f\u043e\u0440\u0442?";font-size:1.2vh;line-height:100%;color:#fff;margin-bottom:.5vh}#app .cars-shop__result-data .position:last-child{margin-top:0;display:flex;justify-content:flex-start}#app .cars-shop__result-data .positions>div:last-child:before{content:"\u0415\u0433\u043e \u0446\u0435\u043d\u0430 \u0441\u043e\u0441\u0442\u0430\u0432\u043b\u044f\u0435\u0442:";margin-bottom:0;margin-right:.5vh}#app .cars-shop__result-data .position-value{font-size:1.2vh;line-height:100%;text-indent:.5vh}#app .cars-shop__result-buttons{display:flex;align-items:center;justify-content:center;margin-top:-4vh}#app .cars-shop__result-buttons>div{box-shadow:none!important;color:#fff!important;background:#000!important;border:.1852vh solid #fff;opacity:1!important;margin-top:0;padding:.5vh 1vh;height:auto;font-size:1.3vh;border-radius:1vh}#app .cars-shop__result-button.buy{margin-right:.5vh}#app .cars-shop__result-buttons>div:hover{border:.1852vh solid #85171a}#app .cars-shop__result-data .title:before{content:"\u0410\u0432\u0442\u043e\u0441\u0430\u043b\u043e\u043d";color:#ffc600}#app .cars-shop__result-data.long{background-image:none}#app .dice-game.dice-window{border-radius:0;background:#121112;padding:3.33vh 2.69vh 2vh;width:70vh}#app .dice-game.dice-window:before{content:"";position:absolute;width:68vh;height:100%;bottom:1vh;left:1vh;border:.1852vh solid #ffffff2b}#app .dice__title{position:absolute;top:.93vh;margin-left:1.2vh}#app .dice{font-family:BankGothic;font-style:normal}#app .dice__close{top:.5vh}#app .dice-game__result{width:29vh;border:.1852vh solid #ffffff2b;margin-top:2vh;align-items:flex-end;padding:.5vh;height:20vh}#app .dice-game__result-roll .roll{width:28vh;height:3vh;background:green;display:flex;flex-direction:row;font-size:1.7vh;font-weight:400;margin:0 -.2vh 0 0}#app .dice-game__result-roll .roll:before{content:"\u0431\u0440\u043e\u0441\u0438\u0442\u044c ["}#app .dice-game__result-roll .roll:after{content:"\u0441\u0435\u043a. ]"}#app .dice-game__result-roll .roll .value{position:relative;margin:0 1vh}#app .dice-game__money .data .value img{display:block;margin-bottom:0}#app .dice-game__money .data{display:flex;justify-content:flex-start;align-items:center;margin:0}#app .dice-game__player-card .type,#app .dice-game__player-status--money{display:none}#app .dice-game__money .data .value{display:flex;align-items:center;margin:0;color:#30851a;font-size:2.5vh}#app .dice-game__money .data>div,#app .dice-game__player-card .name,#app .dice-game__player-icon,#app .dice-game__player-status--money{font-size:1.5vh;font-weight:400;color:#fff}#app .dice-game__money .data>div{display:flex}#app .dice-game__money .data .text:after{content:":"}#app .dice-game__players>div:first-child .dice-game__player-status--money{position:absolute;top:7vh;left:1.5vh;background:0 0;display:flex;width:auto;color:#30851a;margin-left:.2vh;font-size:2.5vh}#app .dice-game__players>div:first-child .dice-game__player-status--money:before{content:"\u0412\u0430\u0448\u0430 \u0441\u0442\u0430\u0432\u043a\u0430:";color:#fff;font-size:1.5vh}#app .dice-game__player-status--money img{margin-bottom:0}#app .dice-game__block:last-child{margin-top:5vh}#app .dice-game__player-card{display:flex;flex-direction:row-reverse;justify-content:space-between;padding:0;background:0 0;height:auto;width:28vh}#app .dice-game__player-card .name,#app .dice-sa__list{margin:0}#app .dice-game__player-card .name,#app .dice-game__player-icon{font-size:2vh}#app .dice-game__player-icon{background:0 0;display:flex;justify-content:flex-end}#app .dice-game__player-icon:before{margin-right:1.2vh}#app .dice-game__player{margin-top:0}#app .dice-game__result-roll .roll:hover{background:#7d7c7d}#app .dice-game__player-status{margin-left:-6.5vh}#app .dice-game__player-status--text{background:0 0;filter:grayscale(1)}#app .dice-game__result-data .dice{transform:scale(.8)}#app .dice-game__result-data .dice:last-child{right:2.78vh;bottom:4.93vh}#app .dice-game__result-data .dice:first-child{top:-15.39vh;left:2.5vh}#app .dice-game__result-data .number{line-height:normal;width:28vh;height:3vh;background:#7d7c7d;display:flex;flex-direction:row;font-size:1.7vh;font-weight:400;margin:0 -.2vh 0 0;justify-content:center;align-items:center}#app .dice-queries__item-title .icon,#app .dice-queries__item-title .name span,#app .dice-sa__item-price .ruble{display:none}#app .dice-game__result-data .number:before{content:"\u0443 \u0432\u0430\u0441 \u0432\u044b\u043f\u0430\u043b\u043e"}#app .dice-sa .dice__title{top:-3.4vh;transform:none;left:0;background:#121112;width:38.24vh;text-align:center;margin:0!important;font-size:1.5vh;padding:.5vh 0}#app .dice-sa.dice-window{border-radius:0;background:#121112;padding:.5vh}#app .dice-sa__item{border-radius:0;background:0 0;justify-content:center;align-items:center;gap:1vh;border:.1852vh solid transparent}#app .dice-sa__item:hover{border:.1852vh solid #ffffff9c}#app .dice-sa__item:hover .dice-sa__item-name,#app .dice-sa__item:hover .dice-sa__item-price,#app .dice-sa__item:hover .dice-sa__item-text{color:#fff}#app .dice-sa__item-name{color:#ffffff99}#app .dice-sa__item-price,#app .dice-sa__item-text{font-weight:400;display:flex;gap:.5vh;color:#ffffff99}#app .dice-sa__item-price:before,.dice-sa__item-text:before{content:"["}#app .dice-sa__item-price:after,#app .dice-sa__item-text:after{content:"]"}#app .dice-sa__item-price img{margin-bottom:.1vh}#app .dice-queries.dice-window{border-radius:0;background:#121112;padding:1vh;width:70vh}#app .dice-modal__title,#app .dice-queries.dice-window .dice__title{top:-3.4vh;transform:none;left:0;background:#121112;width:70vh;text-align:center;margin:0!important;font-size:1.5vh;padding:.2vh 0;transform:scale(1,1.5)}#app .dice-queries.dice-window .dice__content{justify-content:center;flex-direction:column;align-items:center;display:flex}#app .dice-queries__list-wrapper{width:68vh;margin-left:0;padding-right:1vh}#app .dice-queries.dice-window .dice__close{top:-3.5vh;z-index:2;right:.2vh}#app .dice-queries__list{margin:0;padding:0!important}#app .dice-queries__list .simplebar-content,.report-side,.report-side__content{padding:0!important}#app .dice-queries__item{border-radius:0;background:0 0;border:.3vh solid #ffffff2b;border-left-color:rgb(13 153 204);width:100%;min-height:18vh;padding:1vh 1.85vh;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}#app .dice-game__result-data,#app .dice-queries__item-title .name{margin:0}#app .dice-queries__item-bet{display:flex;justify-content:flex-start;margin:.5vh 0}#app .dice-queries__item-bet .text,#app .dice-queries__item-bet .value,#app .dice-queries__item-player .name,#app .dice-queries__item-players--connect .text,#app .dice-queries__item-players:before,#app .dice-queries__item-title .name,#app .dice__button .text{font-size:1.5vh;font-weight:400;transform:scale(1,1.5)}#app .dice-queries__item-bet .value img{height:1.2vh;width:1.5vh}#app .dice-queries__item-bet .text:after{content:":"}#app .dice-queries__item-bet .value{color:#30851a;margin-top:.1vh;font-size:2.5vh}#app .dice-queries__item-bet .text{color:#fff;display:flex}#app .dice-queries__item-players>div:first-child{position:absolute;display:block;top:5.3vh;left:-100%}#app .dice-queries__item-players>div:first-child .name:before{content:"\u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0438\u043b:";margin-right:1vh}#app .dice-queries__item-players:before{content:"\u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u043b\u0438\u0441\u044c:";color:#fff;margin-bottom:.5vh}#app .dice-modal__content>div,#app .dice-types__item .name{margin:0}#app .dice-queries__item-player{background:0 0;border-radius:0;padding:0;height:auto}#app .dice-queries__item-player:after{content:"/"}#app .connect__background,#app .death-waves,#app .dice-players__item .ok,#app .dice-queries__item-player img.type,#app .dice-queries__item-player img:first-child,#app .dice-queries__item-players--connect img,#app .dice-types__item .icon,#app .dice-types__item .icon-hover,#app .dice-types__item .ok,#app .dice__button img,#app .game-text--background,#app .login-head-icon,#app .login-head__subtitle,#app .login-head__username:before,#app .registration__title,#app .report-button--overlay{display:none}#app .dice-queries__item-player .name{margin:0;display:flex;gap:.5vh;color:#e2bd63}#app .dice-queries__item-players--connect .text,#app .dice-queries__item-players>div:first-child .name{color:#fff}#app .dice-queries__item-players{margin-top:2.6vh;display:flex;align-items:flex-start;flex-direction:column;position:relative;left:50%;top:-8.12vh;width:50%}#app .dice-queries__item-players--connect{position:absolute;top:8vh;left:-31.4vh;border-radius:0;background:0 0;border:.3vh solid #ffffff2b;box-shadow:none;width:77%}#app .dice-queries__item-players--connect:hover{background:green;border:.3vh solid green}#app .dice__button{border-radius:0;background:0 0;border:.3vh solid #ffffff2b;box-shadow:none;padding:1vh;width:40%;position:relative}#app .dice-modal .dice__button{bottom:-6vh}#app .dice__button:hover{border:.3vh solid #fff}#app .dice-modal__container{width:70vh;height:105%;top:0;left:0}#app .dice-modal{border-radius:0;background:#121112;padding:3vh;width:100%;height:100%}#app .dice-modal__title{position:absolute;line-height:1.94vh}#app .dice-modal__content{align-items:center;padding:2vh 0 0}#app .dice-modal__content>div:nth-child(3){padding:3vh 0 0}#app .dice-modal__content>div:nth-child(5){padding:4vh 0 0}#app .dice-modal__content>div:first-child:after,#app .dice-modal__title2:before{content:"";width:100%;background:#ffffff26;position:absolute;top:13.5vh;left:2.5vh;height:.25vh}#app .dice-modal__content>div:first-child:after{top:3.5vh;height:.2vh}#app .dice-modal__content>div:nth-child(3):before{top:23.5vh}#app .dice-modal__content>div:nth-child(5):before{top:31.5vh}#app .dice-players__item,#app .dice-types__item{border-radius:0;background:#262626;justify-content:center;align-items:center}#app .dice-players__item.selected,#app .dice-types__item.selected{background:green}#app .dice-players__item:hover,#app .dice-types__item:hover{background:#646464}#app .dice-players__item,#app .dice-types__item .name{color:#fff;font-size:1.5vh}#app .dice__input{height:4vh;padding:1vh 1.39vh 0;justify-content:space-between;transition-duration:.25s;border-radius:.8vh;background:#000;border:.1852vh solid #ffffffb0;margin:.5vh 0 0}#app .dice__input--placeholder{font-family:GothamPro;height:4vh;padding-top:1.39vh;padding-left:1.6vh;left:0;top:.5vh}#app .casino-rullet-confirm-bet{background-color:var(--bg-60);padding:2vh;border-radius:1vh}#app .roll-prizes__item--icon{filter:grayscale(1) contrast(2)}#app .music,#app .music-modal--container,#app .roll-lever__lever{background:0 0;background-color:var(--bg-80)}#app .roll-lever__lever--main,#app .roll-result__bg{filter:grayscale(1)}#app .music-modal--container{box-shadow:0 0 20vh var(--color-30)}#app .music-modal__button{background-color:var(--color)!important;color:var(--bg)!important}#app .report__content{background:0 0;background-color:var(--add-bg);border-radius:0;border:.3704vh solid #797778;padding:0}.report-main{grid-gap:0!important;grid-template-columns:31.6vh 52vh!important}.report-title{background:#797778;font-size:1.5741vh!important;font-weight:700!important;padding:.8333vh 0 .8333vh .8333vh!important}.report-button,.report-modal__button{font-weight:700;font-size:1.5vh!important}.report-button{background-color:var(--color-buttom-active)!important;border:0!important;border-radius:0!important;border-bottom:.463vh solid!important;bottom:1vh!important;left:1vh;width:93%!important}.report-popularity{margin-top:0!important}.report-popularity__search{border-radius:0!important;border:.3704vh solid #797778!important;width:107%}.report-side__control .button.close{background:#797778!important;border-radius:0!important;height:3.5vh!important;top:0!important}#app .report-chat__messages{height:50.9vh}#app .report-appeal__item{border-radius:0!important;border:0!important;padding:1vh!important;border-left:.463vh solid!important}#app .report-appeal__item:hover{border-radius:0!important;box-shadow:none!important}.report-appeal__item:hover .data-meta .name,.report-appeal__item:hover .data-meta .online,.report-appeal__item:hover .data-time,.report-appeal__item:hover .text{color:#000!important}.report-chat__title{border-bottom:.3704vh solid #797778!important}.report-chat__input{border-top:.3704vh solid #797778!important}.report-popularity__item{border-radius:0!important;border:0!important;padding:1vh!important;border-right:.463vh solid!important}.report-popularity__item.active:hover{box-shadow:none!important}#app .report-popularity__item.active{background:#000!important}.report-popularity__item.active .hint,.report-popularity__item.active .title{color:#fff!important}.report-popularity__item.active .text{color:#ffffff73!important}.report-popularity__item.active .title svg{fill:#fff!important}#app .report-right{border-radius:0;border:0;border-right:.3704vh solid #797778;border-left:.3704vh solid #797778;background:0 0;margin-left:0}.report-modal__button.disable:hover,.report-modal__button:hover{box-shadow:0 0 0 transparent!important}.report-modal--title{border-bottom:.3704vh solid #797778!important}.report-modal__button,.report-modal__categories .button:hover{border-bottom:.463vh solid!important}.report-modal__categories .button{border-radius:0!important;border:0!important;border-bottom:.463vh solid!important}.report-modal textarea,.report-modal__categories .button.active,.report-modal__categories .button:hover{border-radius:0!important}.report-modal__categories .button.active{background-color:var(--color-buttom-active)!important;border-bottom:.463vh solid!important}.report-modal textarea{border:.3704vh solid #797778!important}.report-modal__button{background-color:var(--color-buttom-active)!important;color:var(--add-text)!important;border-radius:0!important}.report-modal__button:hover{color:#ffb200!important}#app .admin-panel{background:0 0;background-color:var(--bg-80);border-radius:0}#app .admin-bottom__tabs .tab:hover,#app .admin-menu__item--overlay{background-color:var(--color-30)!important;color:var(--color)!important}#app .admin-bottom__data .button:hover,#app .admin-bottom__data .data-name .id,#app .admin-bottom__tabs .tab.active,#app .admin-menu__item.active,#app .admin-menu__item.active:hover{background-color:var(--color)!important}#app .admin-bottom__data .data-name .id,#app .admin-bottom__tabs .tab.active,#app .admin-menu__item.active .text,#app .admin-menu__item.active:hover .text{color:var(--bg)!important}#app .admin-bottom__data .button:hover svg,#app .admin-menu__item.active img,#app .admin-menu__item.active svg,#app .admin-menu__item.active:hover img,#app .admin-menu__item.active:hover svg{fill:var(--bg)}#app .auction--container{width:120vh;background:0 0;background-color:var(--bg-80)}#app .auction-content{width:calc(100% - 7%)}#app .auction-lots__card{width:46.35%;flex:none}#app .auction-lots__card:nth-child(n+3){margin-top:1.48vh}#app .black-market__container{background-color:var(--bg-60);padding:2vh;border-radius:1vh;right:3vh}#app .connect__content,#app .game-text--data .title{font-family:BankGothic;font-weight:500;text-shadow:0 -.3704vh 0 rgb(0 0 0 / 50%),0 -.3704vh 0 rgb(0 0 0 / 50%),0 .3704vh 0 rgb(0 0 0 / 50%),0 .3704vh 0 rgb(0 0 0 / 50%),-.3704vh 0 0 rgb(0 0 0 / 50%),.3704vh 0 0 rgb(0 0 0 / 50%),-.3704vh 0 0 rgb(0 0 0 / 50%),.3704vh 0 0 rgb(0 0 0 / 50%),-.0926vh -.3704vh 0 rgb(0 0 0 / 50%),.0926vh -.3704vh 0 rgb(0 0 0 / 50%),-.0926vh .3704vh 0 rgb(0 0 0 / 50%),.0926vh .3704vh 0 rgb(0 0 0 / 50%),-.3704vh -.0926vh 0 rgb(0 0 0 / 50%),.3704vh -.0926vh 0 rgb(0 0 0 / 50%),-.3704vh .0926vh 0 rgb(0 0 0 / 50%),.3704vh .0926vh 0 rgb(0 0 0 / 50%),-.1852vh -.3704vh 0 rgb(0 0 0 / 50%),.1852vh -.3704vh 0 rgb(0 0 0 / 50%),-.1852vh .3704vh 0 rgb(0 0 0 / 50%),.1852vh .3704vh 0 rgb(0 0 0 / 50%),-.3704vh -.1852vh 0 rgb(0 0 0 / 50%),.3704vh -.1852vh 0 rgb(0 0 0 / 50%),-.3704vh .1852vh 0 rgb(0 0 0 / 50%),.3704vh .1852vh 0 rgb(0 0 0 / 50%),-.2778vh -.3704vh 0 rgb(0 0 0 / 50%),.2778vh -.3704vh 0 rgb(0 0 0 / 50%),-.2778vh .3704vh 0 rgb(0 0 0 / 50%),.2778vh .3704vh 0 rgb(0 0 0 / 50%),-.3704vh -.2778vh 0 rgb(0 0 0 / 50%),.3704vh -.2778vh 0 rgb(0 0 0 / 50%),-.3704vh .2778vh 0 rgb(0 0 0 / 50%),.3704vh .2778vh 0 rgb(0 0 0 / 50%),-.3704vh -.3704vh 0 rgb(0 0 0 / 50%),.3704vh -.3704vh 0 rgb(0 0 0 / 50%),-.3704vh .3704vh 0 rgb(0 0 0 / 50%),.3704vh .3704vh 0 rgb(0 0 0 / 50%),-.3704vh -.3704vh 0 rgb(0 0 0 / 50%),.3704vh -.3704vh 0 rgb(0 0 0 / 50%),-.3704vh .3704vh 0 rgb(0 0 0 / 50%),.3704vh .3704vh 0 rgb(0 0 0 / 50%)}#app .game-text--content.bottom{bottom:7.15vh}#app .game-text--data .title>div{font-size:5vh!important}#app .right-type .game-text--data .title>div{font-size:12vh!important}#app .right-type .game-text--data .title{font-family:PricedownRus!important;text-transform:lowercase;text-align:right;letter-spacing:.03em;transform:scale(1,.65);text-shadow:0 -.5556vh 0 rgba(0,0,0,.3),0 -.5556vh 0 rgba(0,0,0,.3),0 .5556vh 0 rgba(0,0,0,.3),0 .5556vh 0 rgba(0,0,0,.3),-.5556vh 0 0 rgba(0,0,0,.3),.5556vh 0 0 rgba(0,0,0,.3),-.5556vh 0 0 rgba(0,0,0,.3),.5556vh 0 0 rgba(0,0,0,.3),-.0926vh -.5556vh 0 rgba(0,0,0,.3),.0926vh -.5556vh 0 rgba(0,0,0,.3),-.0926vh .5556vh 0 rgba(0,0,0,.3),.0926vh .5556vh 0 rgba(0,0,0,.3),-.5556vh -.0926vh 0 rgba(0,0,0,.3),.5556vh -.0926vh 0 rgba(0,0,0,.3),-.5556vh .0926vh 0 rgba(0,0,0,.3),.5556vh .0926vh 0 rgba(0,0,0,.3),-.1852vh -.5556vh 0 rgba(0,0,0,.3),.1852vh -.5556vh 0 rgba(0,0,0,.3),-.1852vh .5556vh 0 rgba(0,0,0,.3),.1852vh .5556vh 0 rgba(0,0,0,.3),-.5556vh -.1852vh 0 rgba(0,0,0,.3),.5556vh -.1852vh 0 rgba(0,0,0,.3),-.5556vh .1852vh 0 rgba(0,0,0,.3),.5556vh .1852vh 0 rgba(0,0,0,.3),-.2778vh -.5556vh 0 rgba(0,0,0,.3),.2778vh -.5556vh 0 rgba(0,0,0,.3),-.2778vh .5556vh 0 rgba(0,0,0,.3),.2778vh .5556vh 0 rgba(0,0,0,.3),-.5556vh -.2778vh 0 rgba(0,0,0,.3),.5556vh -.2778vh 0 rgba(0,0,0,.3),-.5556vh .2778vh 0 rgba(0,0,0,.3),.5556vh .2778vh 0 rgba(0,0,0,.3),-.3704vh -.5556vh 0 rgba(0,0,0,.3),.3704vh -.5556vh 0 rgba(0,0,0,.3),-.3704vh .5556vh 0 rgba(0,0,0,.3),.3704vh .5556vh 0 rgba(0,0,0,.3),-.5556vh -.3704vh 0 rgba(0,0,0,.3),.5556vh -.3704vh 0 rgba(0,0,0,.3),-.5556vh .3704vh 0 rgba(0,0,0,.3),.5556vh .3704vh 0 rgba(0,0,0,.3),-.463vh -.5556vh 0 rgba(0,0,0,.3),.463vh -.5556vh 0 rgba(0,0,0,.3),-.463vh .5556vh 0 rgba(0,0,0,.3),.463vh .5556vh 0 rgba(0,0,0,.3),-.5556vh -.463vh 0 rgba(0,0,0,.3),.5556vh -.463vh 0 rgba(0,0,0,.3),-.5556vh .463vh 0 rgba(0,0,0,.3),.5556vh .463vh 0 rgba(0,0,0,.3),-.5556vh -.5556vh 0 rgba(0,0,0,.3),.5556vh -.5556vh 0 rgba(0,0,0,.3),-.5556vh .5556vh 0 rgba(0,0,0,.3),.5556vh .5556vh 0 rgba(0,0,0,.3),-.5556vh -.5556vh 0 rgba(0,0,0,.3),.5556vh -.5556vh 0 rgba(0,0,0,.3),-.5556vh .5556vh 0 rgba(0,0,0,.3),.5556vh .5556vh 0 rgba(0,0,0,.3)!important}#app .game-text--data .r{color:#b4191d}#app .game-text--data .y{color:#e2bd63}#app .game-text--data .w{color:#e8e6fa}#app .game-text--content.right .game-text--data .title .w,#app .game-text--data .b{color:#4b59be}#app .game-text--data .g{color:#36662c}#app .player-interaction__container{background:0 0;background-color:var(--bg-60)}#app .player-interaction-favorite:hover,#app .player-interaction__inner{background-color:var(--bg)}#app .player-interaction__container:after,#app .player-interaction__container:before{background:0 0!important}#app .player-interaction-favorite,#app .player-interaction-layer{background-color:var(--bg-60)}#app .player-interaction__title{font-weight:500}#app .death-container{position:absolute;bottom:16vh}#app .death-desc{font-size:0}#app .login-auth:before{content:"";background:url(Nelacoste-mods/img/interfaces/auth.png) 0 0/100% no-repeat;position:absolute;bottom:5.4vh;right:-11.65vh;z-index:-2;width:47.4074vh;height:47.4074vh}#app .registration-form:before{content:"";background:url(Nelacoste-mods/img/interfaces/reg-1.png) 0 0/100% no-repeat;position:absolute;top:29vh;left:-8vh;z-index:-2;width:37.6vh;height:58.6vh}#app .registration-personalization:before{content:"";background:url(Nelacoste-mods/img/interfaces/reg-2.png) 0 0/100% no-repeat;position:absolute;top:-8vh;left:-5vh;z-index:-2;width:75vh;height:77vh}#app .registration-bonuses:before{content:"";background:url(Nelacoste-mods/img/interfaces/reg-3.png) 0 0/100% no-repeat;position:absolute;top:-22.2vh;left:-13vh;z-index:-2;width:47.4074vh;height:47.4074vh}#app .login-code:before{content:"";background:url(Nelacoste-mods/img/interfaces/login-code.png) 0 0/100% no-repeat;position:absolute;top:-5.8vh;left:.5vh;z-index:-2;width:47.2vh;height:37vh}#app .login-code{position:absolute;bottom:27vh;left:10vh;display:flex;flex-direction:column;align-items:center}#app .login-auth{position:absolute;bottom:17.1vh;left:22.8vh}#app .registration-personalization{width:64.5vh;position:absolute;bottom:5vh}#app .registration-bonuses{width:23.4vh;position:absolute;bottom:21vh;display:flex;align-items:center}#app .authorization-field,#app .login-head__username{height:5vh;box-sizing:border-box;border:.19vh solid #181923;border-radius:1.5vh;color:#fff;width:23.4vh;position:relative;font-family:var(--font-famaly-all)}#app .authorization-field__input,#app .authorization-field__lang,#app .login-head__title,#app .login-head__username{font-size:1.8vh;font-weight:400}#app .login-head__title{width:50vh;display:flex;justify-content:center}#app .login-head__username{padding-left:4.5vh}#app .login-head{margin:0}#app .login-auth .authorization-field{margin-top:4.5vh}#app .login-form,#app .registration-form{width:23.4vh;display:flex;align-items:center}#app .registration-bonuses__button-background,#app .registration-form__button-background,#app .registration-personalization-switcher__text,#app .registration__title-icon{display:none}#app .login-form__suggestion{margin-top:0;margin-bottom:.6vh;width:13vh;opacity:0}#app .authorization-field__icon{right:1.5vh}#app .authorization-field__box{border:none;border-radius:1.5vh;padding-top:.6vh}#app .login-code .login-head-icon{display:flex;position:absolute;top:8.75vh;left:14.2vh;width:2.5vh;height:2.5vh}#app .login-form__code{width:50vh;bottom:-3vh}#app .authorization-field__lang{line-height:5vh;margin-bottom:0;top:-.2vh;right:-.2vh;width:4.98vh;height:4.98vh;text-align:center;background:#181923;border-radius:1.5vh}#app .authorization-field__input{padding-left:4.5vh;padding-right:5vh;color:#ffffffd6!important;font-size:1.3vh;border:none!important;font-family:var(--font-famaly-all)}#app .authorization-field__input-placeholder{opacity:0}#app .authorization-field__error{bottom:-3.5vh;text-align:center;font-style:normal;width:100%}#app .registration-form__input .authorization-field__error{bottom:-2vh}#app .registration-bonuses__input .authorization-field__input{padding-left:1.2vh}#app .login-form__button,#app .registration-bonuses__button,#app .registration-form__button,#app .registration-personalization__button{width:13.5vh;margin-bottom:1.3vh;border-radius:1.5vh;background:linear-gradient(300deg,#ffc539,#ff7318)!important;color:#fff!important;text-transform:capitalize;height:5vh;font-family:var(--font-famaly-all);font-size:2.04vh;font-weight:500;line-height:1.5vh;opacity:1;transition:.35s}#app .registration-personalization__button{width:20vh}#app .registration-bonuses__button{width:20vh;margin-top:2vh;height:6vh;padding-top:1.3vh;text-transform:inherit}#app .login-form__button,#app .registration-bonuses__button-text,#app .registration-form__button-text{color:#fff!important;opacity:1}#app .login-form__button:hover,#app .registration-bonuses__button:hover,#app .registration-form__button:hover,#app .registration-personalization__button:hover{opacity:1;background:linear-gradient(0deg,rgba(0,0,0,.25),rgba(0,0,0,.25)),linear-gradient(30.58deg,#e9651b 10.45%,#f5be09 100%)!important}#app .login-form__button:hover,#app .registration-bonuses__button:hover .registration-bonuses__button-text,#app .registration-form__button:hover .registration-form__button-text,#app .registration-personalization__button:hover{color:hsla(51,46%,92%,.251)!important;opacity:1}#app .login-form__button_active,#app .registration-bonuses__button_active,#app .registration-form__button_active,#app .registration-personalization__button_active{box-shadow:0 1.11vh 2.04vh rgb(255 146 36 / 70%)!important}#app .registration__title{color:#fff}#app .registration .authorization-field{margin-top:4.8vh;height:auto}#app .registration-form__check{margin-top:3.2vh}#app .registration-form__button{margin-top:2vh}#app .registration{margin-top:-10vh;margin-left:10vh}#app .registration-form__input{margin-top:0}#app .registration-form__confirm{align-items:flex-start;flex-direction:column;line-height:1.5vh}#app .registration-form__term{line-height:1.5vh}.login-form__suggestion-wrapper .login-form-push{background-color:var(--bg-60);border-radius:1vh}.login-form__suggestion-wrapper .login-form-push:before{border-right-width:1.11vh;border-right-style:solid;border-right-color:var(--bg-60);left:.05vh;top:0;opacity:1}#app .registration-personalization-switcher__button{box-sizing:border-box;display:flex;justify-content:center;align-items:center;border-radius:1.5vh;cursor:pointer;margin-left:1.11vh;transition-duration:.25s;padding-top:0;padding-bottom:0;height:5vh;width:31.6vh}#app .registration-personalization-switcher__icon{width:2vh;height:2vh;margin:0;fill:white}#app .registration-personalization-switcher>div.registration-personalization-switcher__button:first-child{border:.19vh solid #527ff1;background:0 0;margin:0}#app .registration-personalization-switcher>div.registration-personalization-switcher__button_active:first-child{background-color:#527ff1!important}#app .registration-personalization-switcher>div.registration-personalization-switcher__button:last-child{border:.19vh solid #d152f1;background:0 0}#app .registration-personalization-switcher>div.registration-personalization-switcher__button_active:last-child{background-color:#d152f1!important}#app .registration-personalization-item{width:15vh;height:16.85vh;border-radius:1.5vh;border:.19vh solid #ffffff69;background:0 0;margin-right:1.48vh}#app .registration-personalization-item:hover{border:.19vh solid #fff;background:0 0!important}#app .registration-personalization-item_active{border:.19vh solid #ffb200!important;background:0 0!important}#app .registration-personalization-item__skin{max-width:unset;max-height:unset}#app .registration-personalization-container{width:100%;margin-top:2vh}#app .registration-personalization-switcher{margin-top:2vh}#app .scrollable-container-thumb_type_2.scrollable-container-thumb_horizontal,#app .scrollable-container-thumb_type_2.scrollable-container-thumb_vertical,#app .scrollable-container-thumb_type_3.scrollable-container-thumb_horizontal,#app .scrollable-container-thumb_type_3.scrollable-container-thumb_vertical,#app .scrollable-container-thumb_type_4.scrollable-container-thumb_horizontal,#app .scrollable-container-thumb_type_4.scrollable-container-thumb_vertical,#app .scrollable-container-thumb_type_5.scrollable-container-thumb_horizontal,#app .scrollable-container-thumb_type_5.scrollable-container-thumb_vertical,#app .scrollable-container-thumb_type_6.scrollable-container-thumb_horizontal,#app .scrollable-container-thumb_type_6.scrollable-container-thumb_vertical,#app .scrollable-container-thumb_type_7.scrollable-container-thumb_horizontal,#app .scrollable-container-thumb_type_7.scrollable-container-thumb_vertical,#app .scrollable-container-thumb_type_8.scrollable-container-thumb_horizontal,#app .scrollable-container-thumb_type_8.scrollable-container-thumb_vertical{background-color:#feb900}#app .scrollable-container_type_3 .scrollable-container__rail .scrollable-container__rail-background{background-color:#260d16}`;

    document.head.appendChild(el);

  },

  init() {

    this.setStyles();

    this.paramsPercentage.init();

    this.hud.init();

    this.speedometer.init();

    this.logoChanger.init();

    jsLoader.showAddedScript(`HUD ${nameMod} v${vol}`, "info");

  }

};



function oldInfoCard() {

  const n = {

    gameTextInterval: null,

    isBusinessOpen: false,

    openOldInfoCard(n, t) {

      if (typeof n == "string") {

        n = JSON.parse(n);

      }

      let o = t == "Business" ? 1 : 0;

      let r = o == 0 ? n[1] : n[2];

      let a = o == 0 ? n[4] : n[6];

      let i = o == 0 ? n[2] : n[3];

      let d = o == 0 ? n[6] : n[5];

      let s = o == 0 ? n[5] : n[4];

      let l = o == 0 ? ["\u042d\u043a\u043e\u043d\u043e\u043c \u043a\u043b\u0430\u0441\u0441", "\u0414\u0435\u0440\u0435\u0432\u0435\u043d\u0441\u043a\u0438 \u0434\u043e\u043c", "\u0421\u0440\u0435\u0434\u043d\u0438 \u043a\u043b\u0430\u0441\u0441", "\u041f\u0440\u0435\u043c\u0438\u0443\u043c \u043a\u043b\u0430\u0441\u0441", "\u042d\u043b\u0438\u0442\u043d\u044b \u0434\u043e\u043c", "\u042d\u043a\u043e\u043d\u043e\u043c \u043a\u043b\u0430\u0441\u0441", "VIP \u043a\u043b\u0430\u0441\u0441", "\u041a\u0432\u0430\u0440\u0442\u0438\u0440\u0430"].indexOf(n[3].replace("\u0438\u0306", "").replace("\u0439", "").replace("+", "")) : n[1];

      n = JSON.stringify([o, r, a, i, d, s, l]);

      window.openInterface("InfoCard", n);

      if (r.toLocaleLowerCase().includes("\u043a\u0438\u043e\u0441\u043a")) {

        jsLoader.runtime.executeFunctionWhen(() => {

          const e = window.interface("InfoCard").$el.querySelector(".biz .status");

          e.classList.remove("status");

          e.classList.add("text");

          e.innerHTML = `<span style="color: hsl(336deg 28% 67%)">\u0421\u0432\u043e\u0431\u043e\u0434\u043d\u044b\u0445 \u043f\u043e\u043b\u043e\u043a: ${a}<span>`;

          window.interface("InfoCard").$el.querySelector(".params .info-card__data-row .text").textContent = "\u041d\u0430\u043b\u043e\u0433 \u043d\u0430 \u043f\u0440\u043e\u0434\u0430\u0436\u0443";

          window.interface("InfoCard").$el.querySelector(".params .info-card__data-row .title").textContent = `${s}%`;

        }, () => window.interface("InfoCard") && window.interface("InfoCard").$el !== undefined, 100);

      } else {

        jsLoader.runtime.executeFunctionWhen(() => {

          window.interface("InfoCard").$el.querySelector(".title .span").textContent = r;

          const e = document.querySelector(".info-card__head > div > div > div.title");

          if (e.textContent.includes("\u0414\u043e\u043c")) {

            e.innerHTML = e.children[0].innerHTML;

          }

          if (i === "\u0413\u043e\u0441\u0443\u0434\u0430\u0440\u0441\u0442\u0432\u043e") {

            e.style.color = "green";

            window.interface("InfoCard").$el.querySelector(".info-card__data-row .title").style.color = "green";

          }

        }, () => window.interface("InfoCard") && window.interface("InfoCard").$el !== undefined, 100);

      }

    },

    onCloseInterface() {

      clearInterval(n.gameTextInterval);

      window.interface("GameText").add("[3,\"~w~\u0414\u043b\u044f \u0432\u0437\u0430\u0438\u043c\u043e\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044f \u043d\u0430\u0436\u043c\u0438\u0442\u0435 ~g~alt\",500,0,0,0]");

      window.closeInterface("InfoCard");

    },

    hookAndReplaceNewInfoCard() {

      window.App.$refs.Appartament = [{

        close: () => this.onCloseInterface()

      }];

      window.App.$refs.Business = [{

        close: () => this.onCloseInterface()

      }];

      window.openInterface = new Proxy(window.openInterface, {

        apply: (e, t, o) => {

          try {

            if (o[0] === "Business") {

              this.isBusinessOpen = true;

            }

            if (o[0] === "Business" || o[0] === "Appartament") {

              window.interface("GameText").add("[3,\"~w~\u0414\u043b\u044f \u0432\u0437\u0430\u0438\u043c\u043e\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044f \u043d\u0430\u0436\u043c\u0438\u0442\u0435 ~g~alt\",3000,0,0,0]");

              n.gameTextInterval = setInterval(() => window.interface("GameText").add("[3,\"~w~\u0414\u043b\u044f \u0432\u0437\u0430\u0438\u043c\u043e\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044f \u043d\u0430\u0436\u043c\u0438\u0442\u0435 ~g~alt\",3000,0,0,0]"), 2000);

              n.openOldInfoCard(o[1], o[0]);

              return 0;

            }

          } catch (e) { }

          return Reflect.apply(e, t, o);

        }

      });

      this.onKeyDown();

      jsLoader.showConnectedScript("info", "\u0421\u0442\u0430\u0440\u0430\u044f \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0430 \u0431\u0438\u0437\u043e\u0432/\u0434\u043e\u043c\u043e\u0432");

    },

    onKeyDown() {

      document.addEventListener("keydown", e => {

        if (!e.repeat) {

          if (this.isBusinessOpen && e.keyCode === 18) {

            window.sendClientEvent(0, "Business_OnPlayerEnter");

          }

        }

      });

    }

  };

  return {

    init() {

      n.hookAndReplaceNewInfoCard();

    },

    pluginId: "oldInfoCard"

  };

}



function pageSize() {

  const e = {

    chatPageSizeLimits: {

      max: 40,

      min: 5

    },

    chatFontSizeLimits: {

      max: 5,

      min: -3

    },

    chatPageSize: 10,

    chatFontSize: 0,

    applyPageAndFontSizes() {

      window.sendChatInput(`/fontsize ${this.chatFontSize}`);

      window.sendChatInput(`/pagesize ${this.chatPageSize}`);

      this.updateInputTop();

    },

    updateInputTop() {

      const t = document.querySelector(".radmir-chat");

      if (this.chatFontSize >= 0) {

        t.style.top = 10 + this.chatPageSize * 20 + 10 + this.chatFontSize * this.chatPageSize + "px";

      } else {

        t.style.top = 5 + this.chatPageSize * 20 + 10 + this.chatFontSize * this.chatPageSize - this.chatPageSize + "px";

      }

    },

    registerCommand() {

      jsLoader.chat.registerCommand("/pagesize", t => {

        if (!(+t[0] > this.chatPageSizeLimits.max) && !(+t[0] < this.chatPageSizeLimits.min)) {

          this.chatPageSize = +t[0];

          this.saveConfig();

          this.updateInputTop();

        }

      });

      jsLoader.chat.registerCommand("/fontsize", t => {

        if (!(+t[0] > this.chatFontSizeLimits.max) && !(+t[0] < this.chatFontSizeLimits.min)) {

          this.chatFontSize = +t[0];

          this.saveConfig();

          this.updateInputTop();

        }

      });

    },

    async loadConfig() {

      return new Promise(e => {

        jsLoader.socket.sendEvent("readFile|chat.config.json", (t) => {

          if (!t.length) {

            console.log("no data");

            this.saveConfig();

            e();

            return;

          }

          const n = JSON.parse(t);

          this.chatPageSize = n.chatPageSize;

          this.chatFontSize = n.chatFontSize;

          console.log("loaded", n);

          e();

        });

      });

    },

    saveConfig() {

      const e = {

        chatPageSize: this.chatPageSize,

        chatFontSize: this.chatFontSize

      };

      jsLoader.socket.sendEvent(`writeFile|chat.config.json|${JSON.stringify(e, null, "  ")}`);

    },

    setStyles() {

      jsLoader.runtime.createStyleTag("#app .scrolling-container{display:none}#app .radmir-chat-input{margin-top:0}", document.head);

    },

    async init() {

      await this.loadConfig();

      this.setStyles();

      this.registerCommand();

      this.applyPageAndFontSizes();

      jsLoader.runtime.createStyleTag(".connect {\n          display: none !important;\n          }\n          \n          body .radmir-chat_opened:before {\n          opacity: 0;\n          }", document.head);

      jsLoader.showConnectedScript("info", "Page Size for nelacoste-mods", "\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043d!");

    }

  };

  return {

    init() {

      jsLoader.socket.sendEvent("existsFile|chat.asi", (t) => {

        if (t === "1") {

          e.init();

        }

      });

    },

    pluginId: "pageSize"

  };

}



setTimeout(() => {

  window.openInterface = new Proxy(window.openInterface, {

    apply: (e, a, s) => {

      Reflect.apply(e, a, s);

      if (s[0] === "Trade") {

        jsLoader.runtime.executeFunctionWhen(() => {

          const e = window.interface("Trade").firstPlayerImages;

          e["/src/assets/images/trade/player1/business.svg"] = "Nelacoste-mods/img/interfaces/trade/business.png";

          e["/src/assets/images/trade/player1/car.svg"] = "Nelacoste-mods/img/interfaces/trade/car.png";

          e["/src/assets/images/trade/player1/family.svg"] = "Nelacoste-mods/img/interfaces/trade/family.png";

          e["/src/assets/images/trade/player1/football.svg"] = "Nelacoste-mods/img/interfaces/trade/football.png";

          e["/src/assets/images/trade/player1/garage.svg"] = "Nelacoste-mods/img/interfaces/trade/garage.png";

          e["/src/assets/images/trade/player1/home.svg"] = "Nelacoste-mods/img/interfaces/trade/home.png";

          e["/src/assets/images/trade/player1/kiosk.svg"] = "Nelacoste-mods/img/interfaces/trade/kiosk.png";

          e["/src/assets/images/trade/player1/kitchen-garden.svg"] = "Nelacoste-mods/img/interfaces/trade/kitchen-garden.png";

          e["/src/assets/images/trade/player1/money.svg"] = "Nelacoste-mods/img/interfaces/trade/money.png";

          e["/src/assets/images/trade/player1/none.svg"] = "Nelacoste-mods/img/interfaces/trade/none.png";

          e["/src/assets/images/trade/player1/sim.svg"] = "Nelacoste-mods/img/interfaces/trade/sim.png";

          const a = window.interface("Trade").secondPlayerImages;

          a["/src/assets/images/trade/player2/business.svg"] = "Nelacoste-mods/img/interfaces/trade/business.png";

          a["/src/assets/images/trade/player2/car.svg"] = "Nelacoste-mods/img/interfaces/trade/car.png";

          a["/src/assets/images/trade/player2/family.svg"] = "Nelacoste-mods/img/interfaces/trade/family.png";

          a["/src/assets/images/trade/player2/football.svg"] = "Nelacoste-mods/img/interfaces/trade/football.png";

          a["/src/assets/images/trade/player2/garage.svg"] = "Nelacoste-mods/img/interfaces/trade/garage.png";

          a["/src/assets/images/trade/player2/home.svg"] = "Nelacoste-mods/img/interfaces/trade/home.png";

          a["/src/assets/images/trade/player2/kiosk.svg"] = "Nelacoste-mods/img/interfaces/trade/kiosk.png";

          a["/src/assets/images/trade/player2/kitchen-garden.svg"] = "Nelacoste-mods/img/interfaces/trade/kitchen-garden.png";

          a["/src/assets/images/trade/player2/money.svg"] = "Nelacoste-mods/img/interfaces/trade/money.png";

          a["/src/assets/images/trade/player2/none.svg"] = "Nelacoste-mods/img/interfaces/trade/none.png";

          a["/src/assets/images/trade/player2/sim.svg"] = "Nelacoste-mods/img/interfaces/trade/sim.png";

          if (window.interface("Trade").player1.item == -1) {

            document.querySelector(".trade__card-image.player1 img").src = "Nelacoste-mods/img/interfaces/trade/none.png";

          }

          if (window.interface("Trade").player2.item == -1) {

            document.querySelector(".trade__card_player .trade__card-image img").src = "Nelacoste-mods/img/interfaces/trade/none.png";

          }

        }, () => window.interface("Trade") !== false);

      }

    }

  });

  window.openInterface = new Proxy(window.openInterface, {

    apply: (e, a, s) => {

      Reflect.apply(e, a, s);

      if (s[0] === "CasinoDice") {

        jsLoader.runtime.executeFunctionWhen(() => {

          const e = window.interface("CasinoDice").imagesDice;

          e["/src/assets/images/casino/dice/dices/1.svg"] = "Nelacoste-mods/img/interfaces/dice/1.svg";

          e["/src/assets/images/casino/dice/dices/2.svg"] = "Nelacoste-mods/img/interfaces/dice/2.svg";

          e["/src/assets/images/casino/dice/dices/3.svg"] = "Nelacoste-mods/img/interfaces/dice/3.svg";

          e["/src/assets/images/casino/dice/dices/4.svg"] = "Nelacoste-mods/img/interfaces/dice/4.svg";

          e["/src/assets/images/casino/dice/dices/5.svg"] = "Nelacoste-mods/img/interfaces/dice/5.svg";

          e["/src/assets/images/casino/dice/dices/6.svg"] = "Nelacoste-mods/img/interfaces/dice/6.svg";

        }, () => window.interface("CasinoDice") !== false);

      }

    }

  });

  window.openInterface = new Proxy(window.openInterface, {

    apply: (e, a, s) => {

      Reflect.apply(e, a, s);

      if (s[0] === "Fuel") {

        jsLoader.runtime.executeFunctionWhen(() => {

          window.interface("Fuel")._.components.FuelTank.methods.calcFill = function (e) {

            let a = e.x - this.$refs.container.getBoundingClientRect().left;

            if (e.touches) {

              let s = e.touches[e.touches.length - 1];

              const t = s.target.getBoundingClientRect().left;

              if (s) {

                a = s.clientX - t;

              }

            }

            const s = this.$el.offsetHeight;

            const t = Math.ceil(a / s * 100);

            if (t > 100) {

              return 100;

            } else if (t < 0) {

              return 0;

            } else {

              return t;

            }

          };

        }, () => window.interface("Fuel") !== false);

      }

    }

  });

  const conditionsOfWindowType = [2, 4, 5];

  window.addDialogInQueue = new Proxy(window.addDialogInQueue, {

    apply: (e, a, s) => {

      let t = typeof s == "string" ? JSON.parse(s) : s;

      let i = typeof t[0] == "string" ? JSON.parse(t[0]) : t[0];

      if (!conditionsOfWindowType.includes(i[1])) {

        return Reflect.apply(e, a, s);

      }

      {

        if (document.querySelector(".window__content-container")) {

          document.querySelector(".window").remove();

        }

        Reflect.apply(e, a, s);

        const t = setInterval(() => {

          if (document.querySelector(".window__content-container")) {

            clearInterval(t);

            document.querySelector(".window").setAttribute("data-dialog-type", "2");

          }

        }, 50);

      }

    }

  });



  nelacosteMods.init();

  oldInfoCard().init();

  pageSize().init();

}, 1000);
  }

  // ---------- \u0437\u0430\u043f\u0443\u0441\u043a, \u043a\u043e\u0433\u0434\u0430 \u0438\u0433\u0440\u0430 \u0433\u043e\u0442\u043e\u0432\u0430 ----------
  function missing() {
    const m = [];
    try {
      if (typeof window.interface !== "function") return ["window.interface"];
      ["openInterface", "addDialogInQueue", "sendChatInput"].forEach((n) => { if (typeof window[n] !== "function") m.push("window." + n); });
      const Hud = window.interface("Hud");
      if (!Hud) m.push('interface("Hud")');
      else {
        if (!Hud.info) m.push("Hud.info");
        if (!Hud.speedometer) m.push("Hud.speedometer");
      }
    } catch (e) { m.push("\u043e\u0448\u0438\u0431\u043a\u0430: " + e.message); }
    return m;
  }

  // marks game dialogs (.window) with data-samp = msgbox | input | list | tablist | image, the interface css uses it
  function classifyDialogs() {
    try {
      document.querySelectorAll("#app .window").forEach((w) => {
        let k = "msgbox";
        if (w.querySelector(".window__image")) k = "image";
        else if (w.querySelector(".window-input, .input-field")) k = "input";
        else if (w.querySelector(".window-table__item, .window-table__head, .window-list__item")) k = w.querySelector(".window-table__head") ? "tablist" : "list";
        if (w.getAttribute("data-samp") !== k) w.setAttribute("data-samp", k);
      });
    } catch (e) {}
  }
  let dlgTimer = 0;
  function watchDialogs() {
    const run = () => { dlgTimer = 0; classifyDialogs(); };
    new MutationObserver(() => { if (!dlgTimer) dlgTimer = setTimeout(run, 30); }).observe(document.body, { childList: true, subtree: true });
    classifyDialogs();
  }

  function start() {
    try {
      const st = document.createElement("style");
      st.id = "nelacoste-mods-css";
      st.textContent = CSS;
      document.head.appendChild(st);
      if (USE_OLD_INTERFACE_STYLE) {
        const st2 = document.createElement("style");
        st2.id = "nelacoste-mods-interface-css";
        st2.textContent = INTERFACE_CSS;
        document.head.appendChild(st2);
        watchDialogs();
      }
      hookChat();
      commands["/nmods"] = nmodsCommand;
      commands["/logosize"] = showSizeDialog;
      loadLogoSize();
      main();
      setTimeout(() => { const it = menuItems.find((x) => x.type === 1); if (it) applyValues(!!it.opts.initialVar()); }, 2000);
      notify("HUD \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043d. \u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438: /nmods, \u0440\u0430\u0437\u043c\u0435\u0440 \u043b\u043e\u0433\u043e: /logosize");
    } catch (e) {
      notify("\u041e\u0448\u0438\u0431\u043a\u0430 \u0437\u0430\u043f\u0443\u0441\u043a\u0430: " + (e && e.message ? e.message : e), { error: true, ms: 15000 });
      console.error(e);
    }
  }

  if (!missing().length) start();
  else {
    let tries = 0;
    const iv = setInterval(() => {
      const m = missing();
      if (!m.length) { clearInterval(iv); start(); }
      else if (++tries > 1200) { clearInterval(iv); notify("\u041d\u0435 \u0437\u0430\u043f\u0443\u0441\u0442\u0438\u043b\u0441\u044f, \u043d\u0435\u0442: " + m.join(", "), { error: true, ms: 20000 }); }
    }, 100);
  }
})();

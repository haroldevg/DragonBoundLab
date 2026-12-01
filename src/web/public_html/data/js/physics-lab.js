/* DragonBound Physics Lab - local live practice.
 * Mirrors src/game/game.js launch preparation and src/game/lib/shoot.js
 * Vector2/getPosAtTime/setWindEfect. Does not send game commands.
 */
(function () {
  "use strict";

  var MOBILE_SHOT_CONFIGS = [{"id":0,"name":"Armor","shots":[[{"w":398,"f":0,"t":0,"s":[]}],[{"w":398,"f":0,"t":0,"s":[]},{"w":398,"f":0,"t":0,"s":[]}],[{"w":398,"f":0,"t":0,"s":["addAtMaxT"]}]]},{"id":1,"name":"Ice","shots":[[{"w":398,"f":0,"t":0,"s":[]}],[{"w":398,"f":0,"t":0,"s":[]}],[{"w":398,"f":0,"t":0,"s":[]}]]},{"id":2,"name":"Aduka","shots":[[{"w":392,"f":0,"t":0,"s":[]}],[{"w":392,"f":0,"t":200,"s":["addAtEnd"]},{"w":392,"f":0,"t":400,"s":["addAtEnd"]},{"w":392,"f":0,"t":600,"s":["addAtEnd"]}],[{"w":392,"f":0,"t":0,"s":["addAtCollide"]}]]},{"id":3,"name":"Lightning","shots":[[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}],[{"w":393,"f":0,"t":1000,"s":["addAtEnd"]}]]},{"id":4,"name":"Bigfoot","shots":[[{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":200,"s":[]},{"w":396,"f":0,"t":300,"s":[]}],[{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":100,"s":[]}],[{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":50,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":150,"s":[]},{"w":396,"f":0,"t":200,"s":[]},{"w":396,"f":0,"t":250,"s":[]},{"w":396,"f":0,"t":300,"s":[]},{"w":396,"f":0,"t":350,"s":[]}]]},{"id":5,"name":"J.D","shots":[[{"w":387,"f":0,"t":0,"s":[]}],[{"w":387,"f":0,"t":0,"s":[]}],[{"w":387,"f":0,"t":0,"s":[]}]]},{"id":6,"name":"A.Sate","shots":[[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}]]},{"id":7,"name":"Random","shots":[[],[],[]]},{"id":8,"name":"Knight","shots":[[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}]]},{"id":9,"name":"Fox","shots":[[{"w":398,"f":0,"t":0,"s":[]}],[{"w":398,"f":0,"t":0,"s":[]}],[{"w":398,"f":0,"t":0,"s":[]}]]},{"id":10,"name":"Barney","shots":[[{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":200,"s":[]},{"w":396,"f":0,"t":300,"s":[]}],[{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":100,"s":[]}],[{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":50,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":150,"s":[]},{"w":396,"f":0,"t":200,"s":[]},{"w":396,"f":0,"t":250,"s":[]},{"w":396,"f":0,"t":300,"s":[]},{"w":396,"f":0,"t":350,"s":[]}]]},{"id":11,"name":"Nak","shots":[[{"w":360,"f":0,"t":0,"s":[]}],[{"w":360,"f":0,"t":0,"s":["addAtEnd"]}],[{"w":360,"f":0,"t":100,"s":[]}]]},{"id":12,"name":"Trico","shots":[[{"w":395,"f":0,"t":0,"s":[]}],[{"w":395,"f":0,"t":0,"s":[]},{"w":395,"f":0,"t":0,"o":[180,[150,-150],0.5,45],"s":[]},{"w":395,"f":0,"t":0,"o":[0,[150,-150],0.5,45],"s":[]}],[{"w":395,"f":0,"t":0,"s":[]}]]},{"id":13,"name":"Mage","shots":[[{"w":360,"f":0,"t":0,"s":[]}],[{"w":360,"f":0,"t":0,"s":[]},{"w":360,"f":0,"t":0,"s":[]}],[{"w":360,"f":0,"t":0,"s":[]}]]},{"id":14,"name":"Turtle","shots":[[{"w":389,"f":0,"t":0,"s":[]}],[{"w":389,"f":0,"t":0,"s":[]},{"w":389,"f":0,"t":0,"s":[]}],[{"w":389,"f":0,"t":0,"s":["addAtMaxT","bulets"]}]]},{"id":15,"name":"Boomer","shots":[[{"w":244,"f":0,"t":0,"s":[]}],[{"w":244,"f":0,"t":0,"s":[]},{"w":244,"f":0,"t":100,"s":[]},{"w":244,"f":0,"t":200,"s":[]},{"w":244,"f":0,"t":300,"s":[]}],[{"w":244,"f":0,"t":0,"s":["addAtMaxT"]}]]},{"id":16,"name":"Electrico","shots":[[{"w":393,"f":0,"t":0,"s":["addAtEnd"]},{"w":393,"f":0,"t":0,"s":["addAtEnd"]},{"w":393,"f":0,"t":0,"s":["addAtEnd"]}],[{"w":393,"f":0,"t":1000,"s":["addAtEnd"]},{"w":393,"f":0,"t":1000,"o":[180,150,0.5,45],"s":["addAtEnd"]},{"w":393,"f":0,"t":1000,"o":[0,150,0.5,45],"s":["addAtEnd"]}],[{"w":393,"f":0,"t":1000,"s":[]}]]},{"id":17,"name":"Grub","shots":[[],[],[]]},{"id":18,"name":"Dragon","shots":[[{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":200,"s":[]},{"w":396,"f":0,"t":300,"s":[]}],[{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":100,"s":[]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}]]},{"id":19,"name":"Raon Launcher","shots":[[{"w":398,"f":0,"t":0,"s":[]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd","walk"]},{"w":398,"f":0,"t":100,"s":["addAtEnd","walk"]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd","walk"]}]]},{"id":20,"name":"Randomizer","shots":[[],[],[]]},{"id":21,"name":"Frog","shots":[[{"w":393,"f":0,"t":0,"s":["addAtEnd","walk"]}],[{"w":393,"f":0,"t":0,"s":["addAtEnd","walk"]}],[{"w":393,"f":0,"t":0,"s":["addAtEnd","walk"]}]]},{"id":22,"name":"Kalsiddon","shots":[[{"w":398,"f":[-165,165],"t":0,"s":["addAtEnd","addAtMaxT","addAtTime","bulets"]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd","addAtMaxT","addAtTime","bulets"]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd","addAtMaxT","addAtTime","bulets"]}]]}];
  var MOBILE_SHOT_CONFIGS_BY_NAME = {"Armor":{"id":0,"name":"Armor","shots":[[{"w":398,"f":0,"t":0,"s":[]}],[{"w":398,"f":0,"t":0,"s":[]},{"w":398,"f":0,"t":0,"s":[]}],[{"w":398,"f":0,"t":0,"s":["addAtMaxT"]}]]},"Ice":{"id":1,"name":"Ice","shots":[[{"w":398,"f":0,"t":0,"s":[]}],[{"w":398,"f":0,"t":0,"s":[]}],[{"w":398,"f":0,"t":0,"s":[]}]]},"Aduka":{"id":2,"name":"Aduka","shots":[[{"w":392,"f":0,"t":0,"s":[]}],[{"w":392,"f":0,"t":200,"s":["addAtEnd"]},{"w":392,"f":0,"t":400,"s":["addAtEnd"]},{"w":392,"f":0,"t":600,"s":["addAtEnd"]}],[{"w":392,"f":0,"t":0,"s":["addAtCollide"]}]]},"Lightning":{"id":3,"name":"Lightning","shots":[[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}],[{"w":393,"f":0,"t":1000,"s":["addAtEnd"]}]]},"Bigfoot":{"id":4,"name":"Bigfoot","shots":[[{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":200,"s":[]},{"w":396,"f":0,"t":300,"s":[]}],[{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":100,"s":[]}],[{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":50,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":150,"s":[]},{"w":396,"f":0,"t":200,"s":[]},{"w":396,"f":0,"t":250,"s":[]},{"w":396,"f":0,"t":300,"s":[]},{"w":396,"f":0,"t":350,"s":[]}]]},"J.D":{"id":5,"name":"J.D","shots":[[{"w":387,"f":0,"t":0,"s":[]}],[{"w":387,"f":0,"t":0,"s":[]}],[{"w":387,"f":0,"t":0,"s":[]}]]},"A.Sate":{"id":6,"name":"A.Sate","shots":[[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}]]},"Random":{"id":7,"name":"Random","shots":[[],[],[]]},"Knight":{"id":8,"name":"Knight","shots":[[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}]]},"Fox":{"id":9,"name":"Fox","shots":[[{"w":398,"f":0,"t":0,"s":[]}],[{"w":398,"f":0,"t":0,"s":[]}],[{"w":398,"f":0,"t":0,"s":[]}]]},"Barney":{"id":10,"name":"Barney","shots":[[{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":200,"s":[]},{"w":396,"f":0,"t":300,"s":[]}],[{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":100,"s":[]}],[{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":50,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":150,"s":[]},{"w":396,"f":0,"t":200,"s":[]},{"w":396,"f":0,"t":250,"s":[]},{"w":396,"f":0,"t":300,"s":[]},{"w":396,"f":0,"t":350,"s":[]}]]},"Nak":{"id":11,"name":"Nak","shots":[[{"w":360,"f":0,"t":0,"s":[]}],[{"w":360,"f":0,"t":0,"s":["addAtEnd"]}],[{"w":360,"f":0,"t":100,"s":[]}]]},"Trico":{"id":12,"name":"Trico","shots":[[{"w":395,"f":0,"t":0,"s":[]}],[{"w":395,"f":0,"t":0,"s":[]},{"w":395,"f":0,"t":0,"o":[180,[150,-150],0.5,45],"s":[]},{"w":395,"f":0,"t":0,"o":[0,[150,-150],0.5,45],"s":[]}],[{"w":395,"f":0,"t":0,"s":[]}]]},"Mage":{"id":13,"name":"Mage","shots":[[{"w":360,"f":0,"t":0,"s":[]}],[{"w":360,"f":0,"t":0,"s":[]},{"w":360,"f":0,"t":0,"s":[]}],[{"w":360,"f":0,"t":0,"s":[]}]]},"Turtle":{"id":14,"name":"Turtle","shots":[[{"w":389,"f":0,"t":0,"s":[]}],[{"w":389,"f":0,"t":0,"s":[]},{"w":389,"f":0,"t":0,"s":[]}],[{"w":389,"f":0,"t":0,"s":["addAtMaxT","bulets"],"b":[{"spawn":"apex","p":"parent","w":389,"f":0,"a":[-10,10]},{"spawn":"apex","p":"parent","w":389,"f":0,"a":[-20,20]},{"spawn":"apex","p":"parent","w":389,"f":0,"a":[-30,30]},{"spawn":"apex","p":"parent","w":389,"f":0,"a":[-40,40]}]}]]},"Boomer":{"id":15,"name":"Boomer","shots":[[{"w":244,"f":0,"t":0,"s":[]}],[{"w":244,"f":0,"t":0,"s":[]},{"w":244,"f":0,"t":100,"s":[]},{"w":244,"f":0,"t":200,"s":[]},{"w":244,"f":0,"t":300,"s":[]}],[{"w":244,"f":0,"t":0,"s":["addAtMaxT"]}]]},"Electrico":{"id":16,"name":"Electrico","shots":[[{"w":393,"f":0,"t":0,"s":["addAtEnd"]},{"w":393,"f":0,"t":0,"s":["addAtEnd"]},{"w":393,"f":0,"t":0,"s":["addAtEnd"]}],[{"w":393,"f":0,"t":1000,"s":["addAtEnd"]},{"w":393,"f":0,"t":1000,"o":[180,150,0.5,45],"s":["addAtEnd"]},{"w":393,"f":0,"t":1000,"o":[0,150,0.5,45],"s":["addAtEnd"]}],[{"w":393,"f":0,"t":1000,"s":[]}]]},"Grub":{"id":17,"name":"Grub","shots":[[],[],[]]},"Dragon":{"id":18,"name":"Dragon","shots":[[{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":200,"s":[]},{"w":396,"f":0,"t":300,"s":[]}],[{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":0,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":100,"s":[]},{"w":396,"f":0,"t":100,"s":[]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd"]}]]},"Raon Launcher":{"id":19,"name":"Raon Launcher","shots":[[{"w":398,"f":0,"t":0,"s":[]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd","walk"]},{"w":398,"f":0,"t":100,"s":["addAtEnd","walk"]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd","walk"]}]]},"Randomizer":{"id":20,"name":"Randomizer","shots":[[],[],[]]},"Frog":{"id":21,"name":"Frog","shots":[[{"w":393,"f":0,"t":0,"s":["addAtEnd","walk"]}],[{"w":393,"f":0,"t":0,"s":["addAtEnd","walk"]}],[{"w":393,"f":0,"t":0,"s":["addAtEnd","walk"]}]]},"Kalsiddon":{"id":22,"name":"Kalsiddon","shots":[[{"w":398,"f":[-165,165],"t":0,"s":["addAtEnd","addAtMaxT","addAtTime","bulets"],"b":[{"spawn":"end","p":120,"w":0,"f":0,"a":[225,315]},{"spawn":"end","p":120,"w":0,"f":0,"a":[135,45]}]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd","addAtMaxT","addAtTime","bulets"],"b":[{"spawn":"end","p":120,"w":0,"f":0,"a":[255,285]},{"spawn":"end","p":120,"w":0,"f":0,"a":[195,345]},{"spawn":"end","p":120,"w":0,"f":0,"a":[165,15]},{"spawn":"end","p":120,"w":0,"f":0,"a":[105,75]}]}],[{"w":398,"f":0,"t":0,"s":["addAtEnd","addAtMaxT","addAtTime","bulets"],"b":[{"spawn":"end","p":120,"w":0,"f":0,"a":[255,285],"nested":true}]}]]}}


  function init() {
    var gameUi = document.getElementById("gameui");
    if (!gameUi || document.getElementById("physicsLabToggle")) return;

    var state = { open: false, active: false, visible: true, angleOverridden: false, practiceAngle: null, followPower: true, practicePower: 234, game: null, player: null,
      windPower: null, windAngle: null, frame: 0, canvas: null, ctx: null };

    var style = document.createElement("style");
    style.textContent = [
      "#physicsLabToggle{position:absolute;right:12px;top:12px;z-index:9000;padding:8px 12px;border:1px solid #73c7ff;border-radius:6px;background:#102b42;color:#fff;font:bold 12px Arial;cursor:pointer;box-shadow:0 2px 8px #0009}",
      "#physicsLabOverlay{display:none;position:fixed;inset:0;z-index:200000;background:transparent;align-items:flex-start;justify-content:flex-end;padding:65px 12px 12px;pointer-events:none;font:13px Arial,sans-serif;color:#eaf4ff}",
      "#physicsLabOverlay.open{display:flex}#physicsLabPanel{pointer-events:auto;box-sizing:border-box;width:min(360px,94vw);max-height:calc(100vh - 80px);overflow:auto;background:#101b29ee;border:1px solid #47718e;border-radius:12px;padding:14px;box-shadow:0 15px 60px #000}",
      "#physicsLabPanel *{box-sizing:border-box}#physicsLabHeader{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}#physicsLabHeader h2{font-size:20px;margin:0;color:#fff}",
      "#physicsLabClose{background:#26394b;color:#fff;border:0;border-radius:6px;padding:8px 12px;cursor:pointer}",
      "#physicsLabMeta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}",
      ".pl-meta{background:#0a1420;border:1px solid #293f53;border-radius:6px;padding:8px;color:#9db6ca;font-size:11px}.pl-meta b{display:block;color:#fff;font-size:14px;margin-top:4px}",
      "#physicsLabFields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:14px 0}",
      "#physicsLabFields label{display:block;color:#b7cce0;font-size:12px}#physicsLabFields input{display:block;width:100%;margin-top:8px;accent-color:#42b9f2}",
      ".pl-value{float:right;color:#fff;font-weight:bold}#physicsLabActions{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}",
      "#physicsLabActions button{border:0;border-radius:5px;padding:9px 14px;background:#1677b9;color:white;font-weight:bold;cursor:pointer}",
      "#physicsLabInfo{margin-top:9px;color:#b7cce0;line-height:1.5}#physicsLabNote{font-size:11px;color:#8fa9bd;margin-top:10px;line-height:1.45}",
      "#physicsLabVisibility{display:flex;align-items:center;gap:8px;color:#c9d9e6;font-size:12px;margin-top:8px}",
      "@media(max-width:520px){#physicsLabFields{grid-template-columns:1fr}#physicsLabOverlay{padding:54px 6px 6px}}"
    ].join("");
    document.head.appendChild(style);

    var toggle = document.createElement("button");
    toggle.id = "physicsLabToggle";
    toggle.type = "button";
    toggle.textContent = "⚙ Physics Lab";
    toggle.title = "Abrir simulador local de trayectorias";
    gameUi.appendChild(toggle);

    var overlay = document.createElement("div");
    overlay.id = "physicsLabOverlay";
    overlay.innerHTML =
      '<section id="physicsLabPanel" role="dialog" aria-modal="true" aria-label="Physics Lab">' +
        '<header id="physicsLabHeader"><h2>DragonBound Physics Lab</h2><button id="physicsLabClose" type="button">Cerrar ✕</button></header>' +
        '<div id="physicsLabMeta">' +
          '<div class="pl-meta">Móvil<b id="plMobile">Esperando partida…</b></div>' +
          '<div class="pl-meta">Disparo<b id="plShot">—</b></div>' +
          '<div class="pl-meta">Viento<b id="plWind">Sincronizando…</b></div>' +
          '<div class="pl-meta">Posición<b id="plPosition">—</b></div>' +
          '<div class="pl-meta">Ángulo del móvil<b id="plAngleValue">—</b></div>' +
          '<div class="pl-meta">Turno<b id="plTurn">—</b></div><div class="pl-meta">Clima<b id="plWeather">—</b></div>' +
        '</div>' +
        '<div id="physicsLabFields">' +
          '<label>Ángulo <span class="pl-value" id="plAngleText">—</span><input id="plAngle" type="range" min="0" max="180" value="45" step="1"></label>' +
          '<label>Potencia <span class="pl-value" id="plPowerText">234</span><input id="plPower" type="range" min="0" max="400" value="234" step="1"></label>' +
        '</div>' +
        '<div id="physicsLabActions"><button id="plReset" type="button">Restablecer ángulo</button><button id="plRefresh" type="button">Sincronizar</button><button id="plDisable" type="button">Desactivar</button></div>' +
        '<label id="physicsLabVisibility"><input id="plVisible" type="checkbox" checked> Mostrar trayectoria sobre el mapa</label><label id="physicsLabFollowPowerLabel" style="display:flex;align-items:center;gap:7px;margin-top:7px;color:#c9d9e6"><input id="plFollowPower" type="checkbox" checked> Seguir potencia de carga del juego</label>' +
        '<div id="physicsLabInfo">La trayectoria se actualiza al mover los controles.</div>' +
        '<div id="physicsLabNote">Práctica local: el trazo se dibuja sobre el mapa del juego. Se lee tu móvil, posición, orientación, disparo y ángulo actuales. Los cálculos usan la conversión de potencia (×234/100), el origen del proyectil, el viento y la fórmula Shoot (t/485, Math.ceil). El simulador no envía disparos ni consume turnos. El viento se sincroniza al recibir una actualización del juego.</div>' +
      '</section>';
    document.body.appendChild(overlay);

    function el(id) { return document.getElementById(id); }
    function num(v, fallback) { return typeof v === "number" && isFinite(v) ? v : fallback; }
    function currentGame() {
      try { var game = window.__dragonboundPhysicsGame || (window.DN && window.DN.game) || null; return game && !game.destructed ? game : null; }
      catch (_) { return null; }
    }

    function hookGame(game) {
      if (!game || game.__physicsLabHooks) return;
      game.__physicsLabHooks = true;
      if (typeof game.DrawWind === "function") {
        var drawWind = game.DrawWind;
        game.DrawWind = function (power, angle) {
          state.windPower = num(power, state.windPower);
          state.windAngle = num(angle, state.windAngle);
          return drawWind.apply(this, arguments);
        };
      }
      if (typeof game.SetWeather === "function") {
        var setWeather = game.SetWeather;
        game.SetWeather = function () {
          var result = setWeather.apply(this, arguments);
          return result;
        };
      }
    }

    function readLiveState() {
      var game = currentGame();
      if (!game) return null;
      hookGame(game);
      var index = game.my_player_index;
      var player = index >= 0 && game.players ? game.players[index] : null;
      if (!player) return null;
      state.game = game;
      state.player = player;

      if (typeof game.wind_power === "number") state.windPower = game.wind_power;
      if (typeof game.wind_angle === "number") state.windAngle = game.wind_angle;
      if (Array.isArray(window.__dragonboundPhysicsWind)) {
        state.windPower = num(window.__dragonboundPhysicsWind[0], state.windPower);
        state.windAngle = num(window.__dragonboundPhysicsWind[1], state.windAngle);
      }
      if (Array.isArray(game.next_wind)) {
        state.windPower = num(game.next_wind[0], state.windPower);
        state.windAngle = num(game.next_wind[1], state.windAngle);
      }

      var mobile = num(player.mobile, -1);
      var mobileName = player.mobile_data && player.mobile_data.name || "";
      var shot = num(game.selectedShot, num(player.selected_shot, 0));
      var mobileConfig = MOBILE_SHOT_CONFIGS_BY_NAME[mobileName] || MOBILE_SHOT_CONFIGS[mobile];
      var projectileConfigs = mobileConfig && mobileConfig.shots[Math.max(0, Math.min(2, shot))] || [];
      var hasProjectileConfig = projectileConfigs.length > 0;
      var weatherObjects = (game.weathers && game.weathers.length ? game.weathers :
        (game.dragon2d && game.dragon2d.weathers) || []);
      var weatherNames = { 0: "Thor", 1: "Wind change", 2: "No items", 3: "Force", 4: "Lightning", 5: "Black", 6: "Random", 7: "Mirror", 8: "Tornado", 9: "None", 10: "Moon", 11: "Land" };
      var weatherSummary = weatherObjects.map(function (w) {
        var id = typeof w.weather_type === "number" ? w.weather_type : w.type;
        return (weatherNames[id] || ("Weather " + id)) + (typeof w.x === "number" ? " @" + Math.round(w.x) : "");
      }).join(", ");
      var isAdukaNak = mobile === 2 || mobile === 11;
      var dis = player.look === 0 ? (isAdukaNak ? 26 : -11) : (isAdukaNak ? -26 : 11);
      var angle = player.look === 0 ? 180 - player.ang : player.ang;
      angle -= num(player.body, 0);
      var origin = {
        x: num(player.x, 0) + dis,
        y: num(player.y, 0) - (isAdukaNak ? 31 : 28)
      };
      var radBody = num(player.body, 0) * Math.PI / 180;
      var dx = origin.x - player.x, dy = origin.y - player.y;
      origin = {
        x: Math.floor(Math.cos(radBody) * dx - Math.sin(radBody) * dy + player.x),
        y: Math.floor(Math.sin(radBody) * dx + Math.cos(radBody) * dy + player.y)
      };
      return {
        game: game, player: player, mobile: mobile, mobileName: mobileName || ("Móvil " + mobile),
        shot: shot, shotName: ["S1", "S2", "SS"][shot] || "S1",
        angle: angle, playerAngle: player.ang, origin: origin,
        projectileConfigs: projectileConfigs, hasProjectileConfig: hasProjectileConfig, weatherSummary: weatherSummary, hasWeather: weatherObjects.length > 0,
        windPower: state.windPower, windAngle: state.windAngle,
        isMyTurn: game.turn === game.my_player_number
      };
    }

    function makeTrajectory(live, rawPower) {
      var power = parseInt((rawPower * 234) / 100, 10);
      var angle = live.angle * Math.PI / 180;
      var configs = live.projectileConfigs;
      if (!configs.length) return { projectiles: [], unsupported: ["mobileConfigUnavailable"], count: 0 };
      var ground = live.game.ground || (live.game.dragon2d && live.game.dragon2d.ground);
      var projectiles = [];
      var unsupported = {};

      function trace(start, launchAngle, launchPower, weight, friction, applyWind, invertG) {
        if (applyWind && live.windPower !== null && live.windPower !== 0) {
          var b0 = Math.round(parseInt(Math.cos(live.windAngle * Math.PI / 180) * live.windPower * weight, 10)) / 100;
          var b1 = Math.round(parseInt(Math.sin(live.windAngle * Math.PI / -180) * live.windPower * weight - friction, 10)) / 100;
          friction = Math.round(friction - b0);
          weight = Math.round(weight - b1);
        }
        if (invertG) { var swap = friction; friction = weight; weight = swap; }
        var radians = launchAngle * Math.PI / 180;
        var vx = Math.cos(radians) * launchPower;
        var vy = -Math.sin(radians) * launchPower;
        var points = [], hit = null;
        for (var frame = 0; frame <= 2400; frame++) {
          var t = frame / 485;
          var point = {
            x: Math.ceil(start.x + vx * t + (friction * t * t) / 2),
            y: Math.ceil(start.y + vy * t + (weight * t * t) / 2)
          };
          points.push(point);
          if (frame > 1 && ground && typeof ground.IsPixel === "function" &&
              ground.IsPixel(Math.round(point.x), Math.round(point.y))) {
            hit = point; break;
          }
          if (ground && (point.x < 0 || point.x >= ground.w || point.y >= ground.h)) break;
        }
        return { points: points, hit: hit, power: launchPower, weight: weight, friction: friction, vx: vx, vy: vy };
      }

      configs.forEach(function (config) {
        (config.s || []).forEach(function (flag) { unsupported[flag] = true; });
        if (config.o) unsupported.orbit = true;
        var friction = Array.isArray(config.f) ?
          config.f[live.angle > 90 && live.angle < 270 ? 0 : 1] : num(config.f, 0);
        var weight = num(config.w, 398);
        var parent = trace(live.origin, live.angle, power, weight, friction, true, !!config.i);
        projectiles.push(parent);

        (config.b || []).forEach(function (child) {
          var apexFrame = Math.max(0, Math.ceil(-parent.vy / (parent.weight || 1)) * 488 / 2);
          if (child.spawn === "apex" && parent.hit && apexFrame >= parent.points.length - 1) return;
          var spawnFrame = child.spawn === "apex" ?
            Math.max(0, Math.min(parent.points.length - 1, apexFrame)) :
            Math.max(0, parent.points.length - 1);
          var spawn = parent.points[spawnFrame] || parent.points[parent.points.length - 1] || live.origin;
          var childAngle;
          var childPower;
          var directionIndex = live.angle > 90 && live.angle < 270 ? 0 : 1;
          if (child.p === "parent") {
            var elapsed = spawnFrame / 485;
            var pvx = Math.ceil(parent.vx + parent.friction * elapsed);
            var pvy = Math.ceil(parent.vy + parent.weight * elapsed);
            var parentAngle = Math.atan2(-pvy, pvx) * 180 / Math.PI;
            childAngle = parentAngle - child.a[directionIndex];
            childPower = pvx / Math.cos(childAngle * Math.PI / 180);
          } else {
            childAngle = child.a[directionIndex];
            childPower = child.p;
          }
          var childFriction = Array.isArray(child.f) ?
            child.f[directionIndex] : num(child.f, 0);
          var childWeight = num(child.w, 0);
          var secondary = trace(spawn, childAngle, childPower, childWeight, childFriction, false, false);
          secondary.secondary = true;
          projectiles.push(secondary);
          if (child.nested) unsupported.nestedBulets = true;
        });
      });
      return { projectiles: projectiles, unsupported: Object.keys(unsupported), count: projectiles.length };
    }

    function ensureWorldCanvas(game) {
      if (!game.ground) return null;
      var camera = document.getElementById("camara");
      var dragon2d = game.dragon2d;
      var pixiMode = !camera && dragon2d && dragon2d.renderer && dragon2d.renderer.view;
      var parent = camera || (pixiMode ? document.getElementById("Dragon2D") : null);
      if (!parent) return null;
      if (!state.canvas || !state.canvas.isConnected || state.canvas.parentNode !== parent) {
        if (state.canvas && state.canvas.parentNode) state.canvas.parentNode.removeChild(state.canvas);
        state.canvas = document.createElement("canvas");
        state.canvas.id = "physicsLabWorldTrace";
        state.canvas.style.cssText = "position:absolute;left:0;top:0;z-index:900;pointer-events:none;display:none;";
        parent.appendChild(state.canvas);
      }
      state.renderMode = pixiMode ? "pixi" : "dom";
      var width = pixiMode ? dragon2d.renderer.view.width : game.ground.w;
      var height = pixiMode ? dragon2d.renderer.view.height : game.ground.h;
      if (width && height && (state.canvas.width !== width || state.canvas.height !== height)) {
        state.canvas.width = width;
        state.canvas.height = height;
      }
      if (pixiMode) {
        var view = dragon2d.renderer.view;
        state.canvas.style.width = (view.clientWidth || 800) + "px";
        state.canvas.style.height = (view.clientHeight || 600) + "px";
      } else {
        state.canvas.style.width = width + "px";
        state.canvas.style.height = height + "px";
      }
      state.ctx = state.canvas.getContext("2d");
      return state.ctx;
    }

    function toScreenPoint(point, game) {
      if (state.renderMode !== "pixi") return point;
      var d2d = game.dragon2d;
      var zoom = num(d2d.cameraScale, 1);
      var scale = num(d2d.stage_scaled && d2d.stage_scaled.scale && d2d.stage_scaled.scale.x, 1);
      return {
        x: ((point.x - num(d2d.camera_x, 0)) * zoom + 400) * scale,
        y: ((point.y - num(d2d.camera_y, 0)) * zoom + 300) * scale
      };
    }

    function render() {
      if (!state.active) return;
      var live = readLiveState();
      if (!live) {
        el("plMobile").textContent = "Esperando partida…";
        el("physicsLabInfo").textContent = "Entra a una partida para sincronizar el móvil y los parámetros.";
        requestAnimationFrame(render);
        return;
      }
      var angleInput = el("plAngle");
      var powerInput = el("plPower");
      angleInput.min = num(live.player.minang, 0);
      angleInput.max = num(live.player.maxang, 180);
      var angleValue = Number(angleInput.value);
      if (state.followPower && typeof live.game.curUIPower === "number" && isFinite(live.game.curUIPower)) {
        state.practicePower = Math.max(0, Math.min(400, Math.round(live.game.curUIPower)));
        powerInput.value = state.practicePower;
      }
      var powerValue = state.followPower ? state.practicePower : Number(powerInput.value);

      // The practice angle changes only the local player's aiming state.
      if (!state.angleOverridden) {
        state.practiceAngle = Math.round(live.playerAngle);
        angleInput.value = state.practiceAngle;
      } else {
        angleInput.value = state.practiceAngle;
      }
      angleValue = Number(angleInput.value);

      live.angle = live.player.look === 0 ? 180 - angleValue : angleValue;
      live.angle -= num(live.player.body, 0);

      var trajectory = makeTrajectory(live, powerValue);
      var primaryTrajectory = trajectory.projectiles[0];
      var ctx = ensureWorldCanvas(live.game);
      if (ctx) {
        ctx.clearRect(0, 0, state.canvas.width, state.canvas.height);
        state.canvas.style.display = state.visible ? "block" : "none";
        if (state.visible && trajectory.projectiles.length) {
          ctx.save();
          ctx.lineWidth = 2.2;
          ctx.shadowColor = "#48d5ff";
          ctx.shadowBlur = 5;
          trajectory.projectiles.forEach(function (projectile, index) {
            if (!projectile.points.length) return;
            ctx.strokeStyle = index === 0 ? "#48d5ff" : "#8bd7ff";
            ctx.globalAlpha = index === 0 ? 0.95 : 0.58;
            ctx.beginPath();
            projectile.points.forEach(function (p, i) {
              var screenPoint = toScreenPoint(p, live.game);
              if (i === 0) ctx.moveTo(screenPoint.x, screenPoint.y);
              else ctx.lineTo(screenPoint.x, screenPoint.y);
            });
            ctx.stroke();
            if (projectile.hit && index === 0) {
              ctx.shadowBlur = 0;
              ctx.fillStyle = "#ffd166";
              ctx.beginPath();
              var hitPoint = toScreenPoint(projectile.hit, live.game);
              ctx.arc(hitPoint.x, hitPoint.y, 5, 0, Math.PI * 2);
              ctx.fill();
            }
          });
          ctx.globalAlpha = 1;
          ctx.shadowBlur = 0;
          ctx.fillStyle = "#8dffb1";
          ctx.beginPath();
          var originPoint = toScreenPoint(live.origin, live.game);
          ctx.arc(originPoint.x, originPoint.y, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      el("plMobile").textContent = live.mobileName;
      el("plShot").textContent = live.shotName;
      el("plWind").textContent = live.windPower === null ? "Esperando actualización" :
        live.windPower + " · " + live.windAngle + "°";
      el("plPosition").textContent = Math.round(live.player.x) + ", " + Math.round(live.player.y);
      el("plAngleValue").textContent = Math.round(angleValue) + "°";
      el("plTurn").textContent = live.isMyTurn ? "Tu turno" : "Vista de práctica";
      el("plWeather").textContent = live.weatherSummary || "Sin fuerzas visibles";
      el("plAngleText").textContent = Math.round(angleValue) + "°";
      el("plPowerText").textContent = powerValue;
      var info = primaryTrajectory ?
        "Proyectiles: " + trajectory.count + " · Peso: " + primaryTrajectory.weight +
        " · Fricción: " + primaryTrajectory.friction +
        (primaryTrajectory.hit ? " · Impacto estimado: " + Math.round(primaryTrajectory.hit.x) + ", " + Math.round(primaryTrajectory.hit.y) :
          " · Sin colisión de terreno detectada") : "No hay configuración de disparo disponible para este móvil.";
      if (trajectory.unsupported.length) info += " · Efectos pendientes: " + trajectory.unsupported.join(", ");
      if (live.hasWeather) info += " · Clima activo no aplicado a la trayectoria";
      el("physicsLabInfo").textContent = info;
      requestAnimationFrame(render);
    }

    function open() {
      state.open = true;
      if (!state.active) state.angleOverridden = false;
      state.active = true;
      overlay.classList.add("open");
      requestAnimationFrame(render);
    }
    function close() {
      state.open = false;
      overlay.classList.remove("open");
      if (state.canvas) state.canvas.style.display = state.active && state.visible ? "block" : "none";
    }
    function disable() {
      state.active = false;
      close();
      if (state.canvas && state.ctx) {
        state.ctx.clearRect(0, 0, state.canvas.width, state.canvas.height);
        state.canvas.style.display = "none";
      }
    }

    toggle.addEventListener("click", function () { if (state.active) disable(); else open(); });
    el("physicsLabClose").addEventListener("click", close);
    overlay.addEventListener("click", function (event) { if (event.target === overlay) close(); });
    el("plAngle").addEventListener("input", function () {
      state.practiceAngle = Number(this.value);
      state.angleOverridden = true;
    });
    el("plPower").addEventListener("input", function () {
      el("plPowerText").textContent = this.value;
    });
    el("plReset").addEventListener("click", function () {
      var live = readLiveState();
      if (!live) return;
      state.practiceAngle = Math.round(live.playerAngle);
      state.angleOverridden = false;
      el("plAngle").value = state.practiceAngle;
    });
    el("plRefresh").addEventListener("click", function () {
      state.game = null;
      var live = readLiveState();
      if (live) {
        state.practiceAngle = Math.round(live.playerAngle);
        state.angleOverridden = false;
        el("plAngle").value = state.practiceAngle;
        el("plMobile").textContent = live.mobileName;
      }
    });
    el("plDisable").addEventListener("click", disable);
    el("plVisible").addEventListener("change", function () {
      state.visible = this.checked;
      if (state.canvas) state.canvas.style.display = state.active && state.visible ? "block" : "none";
    });
    document.addEventListener("keydown", function (event) { if (event.key === "Escape") close(); });
  }

  function waitForGameUi() {
    if (document.getElementById("gameui")) init();
    else setTimeout(waitForGameUi, 500);
  }
  waitForGameUi();
})();

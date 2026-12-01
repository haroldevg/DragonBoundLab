/* DragonBound Physics Lab - local live practice.
 * Mirrors src/game/game.js launch preparation and src/game/lib/shoot.js
 * Vector2/getPosAtTime/setWindEfect. Does not send game commands.
 */
(function () {
  "use strict";

  var MOBILE_SHOT_PHYSICS = {
    0: [398, 398, 398], 1: [398, 398, 398], 2: [392, 398, 398],
    3: [393, 393, 393], 4: [396, 396, 396], 5: [387, 387, 387],
    6: [398, 398, 398], 7: [398, 398, 398], 8: [398, 398, 398],
    9: [398, 398, 398], 10: [396, 396, 398], 11: [360, 398, 360],
    12: [395, 395, 395], 13: [360, 360, 360], 14: [389, 389, 398],
    15: [244, 244, 398], 16: [393, 393, 398], 17: [398, 398, 398],
    18: [396, 396, 398], 19: [398, 398, 398], 20: [398, 398, 398],
    21: [398, 398, 398], 22: [398, 398, 398]
  };

  var MOBILE_SHOT_PHYSICS_BY_NAME = {
    "Armor": [398, 398, 398], "Ice": [398, 398, 398], "Aduka": [392, 398, 398],
    "Lightning": [393, 393, 393], "Bigfoot": [396, 396, 396], "J.D": [387, 387, 387],
    "A.Sate": [398, 398, 398], "Knight": [398, 398, 398], "Fox": [398, 398, 398],
    "Barney": [396, 396, 398], "Nak": [360, 398, 360], "Trico": [395, 395, 395],
    "Mage": [360, 360, 360], "Turtle": [389, 389, 398], "Boomer": [244, 244, 398],
    "Electrico": [393, 393, 398], "Dragon": [396, 396, 398], "Raon Launcher": [398, 398, 398],
    "Frog": [398, 398, 398], "Kalsiddon": [398, 398, 398]
  };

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
          '<div class="pl-meta">Turno<b id="plTurn">—</b></div>' +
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
      var shot = num(game.selectedShot, 0);
      var weights = MOBILE_SHOT_PHYSICS_BY_NAME[mobileName] || MOBILE_SHOT_PHYSICS[mobile] || [398, 398, 398];
      var weight = weights[Math.max(0, Math.min(2, shot))];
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
        weight: weight, friction: 0,
        windPower: state.windPower, windAngle: state.windAngle,
        isMyTurn: game.turn === game.my_player_number
      };
    }

    function makeTrajectory(live, rawPower) {
      var power = parseInt((rawPower * 234) / 100, 10);
      var angle = live.angle * Math.PI / 180;
      var vx = Math.cos(angle) * power;
      var vy = -Math.sin(angle) * power;
      var friction = live.friction;
      var weight = live.weight;

      if (live.windPower !== null && live.windPower !== 0) {
        var b0 = Math.round(parseInt(Math.cos(live.windAngle * Math.PI / 180) * live.windPower * weight, 10)) / 100;
        var b1 = Math.round(parseInt(Math.sin(live.windAngle * Math.PI / -180) * live.windPower * weight - friction, 10)) / 100;
        friction = Math.round(friction - b0);
        weight = Math.round(weight - b1);
      }

      var points = [];
      var ground = live.game.ground;
      for (var frame = 0; frame <= 2400; frame++) {
        var t = frame / 485;
        var point = {
          x: Math.ceil(live.origin.x + vx * t + (friction * t * t) / 2),
          y: Math.ceil(live.origin.y + vy * t + (weight * t * t) / 2)
        };
        points.push(point);
        if (frame > 1 && ground && typeof ground.IsPixel === "function" &&
            ground.IsPixel(Math.round(point.x), Math.round(point.y))) {
          return { points: points, hit: point, power: power, weight: weight, friction: friction };
        }
        if (ground && (point.x < 0 || point.x >= ground.w || point.y >= ground.h)) break;
      }
      return { points: points, hit: null, power: power, weight: weight, friction: friction };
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
      var ctx = ensureWorldCanvas(live.game);
      if (ctx) {
        ctx.clearRect(0, 0, state.canvas.width, state.canvas.height);
        state.canvas.style.display = state.visible ? "block" : "none";
        if (state.visible && trajectory.points.length) {
          ctx.save();
          ctx.lineWidth = 2.2;
          ctx.strokeStyle = "#48d5ff";
          ctx.shadowColor = "#48d5ff";
          ctx.shadowBlur = 5;
          ctx.beginPath();
          trajectory.points.forEach(function (p, i) {
            var screenPoint = toScreenPoint(p, live.game);
            if (i === 0) ctx.moveTo(screenPoint.x, screenPoint.y);
            else ctx.lineTo(screenPoint.x, screenPoint.y);
          });
          ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.fillStyle = "#8dffb1";
          ctx.beginPath();
          var originPoint = toScreenPoint(live.origin, live.game);
          ctx.arc(originPoint.x, originPoint.y, 4, 0, Math.PI * 2);
          ctx.fill();
          if (trajectory.hit) {
            ctx.fillStyle = "#ffd166";
            ctx.beginPath();
            var hitPoint = toScreenPoint(trajectory.hit, live.game);
            ctx.arc(hitPoint.x, hitPoint.y, 5, 0, Math.PI * 2);
            ctx.fill();
          }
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
      el("plAngleText").textContent = Math.round(angleValue) + "°";
      el("plPowerText").textContent = powerValue;
      el("physicsLabInfo").textContent =
        "Potencia del motor: " + trajectory.power +
        " · Peso: " + trajectory.weight +
        " · Fricción: " + trajectory.friction +
        (trajectory.hit ? " · Impacto estimado: " + Math.round(trajectory.hit.x) + ", " + Math.round(trajectory.hit.y) :
          " · Sin colisión de terreno detectada");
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

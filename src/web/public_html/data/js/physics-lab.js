/* DragonBound Physics Lab
 * Ballistic equations mirrored from src/game/lib/shoot.js:
 * Vector2, Shoot.getPosAtTime() and Shoot.setWindEfect().
 * This tool is client-side only and never changes the live shot.
 */
(function () {
  "use strict";

  function initPhysicsLab() {
    var gameUi = document.getElementById("gameui");
    if (!gameUi || document.getElementById("physicsLabToggle")) return;

    var style = document.createElement("style");
    style.textContent = [
      "#physicsLabToggle{position:absolute;right:12px;top:12px;z-index:9000;padding:8px 12px;border:1px solid #73c7ff;border-radius:6px;background:#102b42;color:#fff;font:bold 12px Arial;cursor:pointer;box-shadow:0 2px 8px #0009}",
      "#physicsLabOverlay{display:none;position:fixed;inset:0;z-index:200000;background:#000b;align-items:center;justify-content:center;font:13px Arial,sans-serif;color:#eaf4ff}",
      "#physicsLabOverlay.open{display:flex}",
      "#physicsLabPanel{box-sizing:border-box;width:min(940px,96vw);max-height:94vh;overflow:auto;background:#101b29;border:1px solid #47718e;border-radius:12px;padding:18px;box-shadow:0 15px 60px #000}",
      "#physicsLabPanel *{box-sizing:border-box}#physicsLabHeader{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}",
      "#physicsLabHeader h2{font-size:20px;margin:0;color:#fff}#physicsLabClose{background:#26394b;color:#fff;border:0;border-radius:6px;padding:8px 12px;cursor:pointer}",
      "#physicsLabFields{display:grid;grid-template-columns:repeat(4,minmax(110px,1fr));gap:10px;margin:12px 0}",
      "#physicsLabFields label{display:block;color:#b7cce0;font-size:11px}#physicsLabFields input{display:block;width:100%;margin-top:5px;padding:8px;border:1px solid #425c72;border-radius:5px;background:#07121d;color:#fff}",
      "#physicsLabActions{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}#physicsLabActions button{border:0;border-radius:5px;padding:9px 14px;background:#1677b9;color:white;font-weight:bold;cursor:pointer}",
      "#physicsLabCanvas{display:block;width:100%;height:360px;background:#07111b;border:1px solid #31495e;border-radius:6px}",
      "#physicsLabInfo{margin-top:9px;color:#b7cce0;line-height:1.5}#physicsLabNote{font-size:11px;color:#8fa9bd;margin-top:10px}",
      "@media(max-width:650px){#physicsLabFields{grid-template-columns:repeat(2,minmax(100px,1fr))}#physicsLabCanvas{height:260px}}"
    ].join("");
    document.head.appendChild(style);

    var toggle = document.createElement("button");
    toggle.id = "physicsLabToggle";
    toggle.type = "button";
    toggle.textContent = "⚙ Physics Lab";
    toggle.title = "Abrir simulador balístico";
    gameUi.appendChild(toggle);

    var overlay = document.createElement("div");
    overlay.id = "physicsLabOverlay";
    overlay.innerHTML =
      '<section id="physicsLabPanel" role="dialog" aria-modal="true" aria-label="Physics Lab">' +
        '<header id="physicsLabHeader"><h2>DragonBound Physics Lab</h2><button id="physicsLabClose" type="button">Cerrar ✕</button></header>' +
        '<div id="physicsLabFields">' +
          '<label>Origen X<input id="plX" type="number" value="500" step="1"></label>' +
          '<label>Origen Y<input id="plY" type="number" value="300" step="1"></label>' +
          '<label>Ángulo (°)<input id="plAngle" type="number" value="45" min="0" max="360" step="1"></label>' +
          '<label>Potencia<input id="plPower" type="number" value="234" min="0" step="1"></label>' +
          '<label>Fricción (ax)<input id="plFriction" type="number" value="0" step="0.01"></label>' +
          '<label>Peso (ay)<input id="plWeight" type="number" value="398" step="0.01"></label>' +
          '<label>Viento (fuerza)<input id="plWindPower" type="number" value="0" min="0" step="1"></label>' +
          '<label>Viento (ángulo °)<input id="plWindAngle" type="number" value="90" step="1"></label>' +
        '</div>' +
        '<div id="physicsLabActions"><button id="plSimulate" type="button">Simular trayectoria</button><button id="plClear" type="button">Limpiar</button></div>' +
        '<canvas id="physicsLabCanvas" width="900" height="360"></canvas>' +
        '<div id="physicsLabInfo">Configura los parámetros y ejecuta la simulación.</div>' +
        '<div id="physicsLabNote">Modelo de trayectoria basado en Shoot: t/485, Vector2(angle, power), Math.ceil y ajuste de viento setWindEfect(). Los coeficientes de fricción/peso deben corresponder al proyectil seleccionado. La simulación es independiente y no envía disparos al servidor.</div>' +
      '</section>';
    document.body.appendChild(overlay);

    function value(id) {
      var n = Number(document.getElementById(id).value);
      return Number.isFinite(n) ? n : 0;
    }

    function simulate() {
      var x0 = value("plX");
      var y0 = value("plY");
      var angle = value("plAngle");
      var power = value("plPower");
      var friction = value("plFriction");
      var weight = value("plWeight");
      var windPower = value("plWindPower");
      var windAngle = value("plWindAngle");

      // Exact vector convention used by src/game/lib/vect.js / Shoot.
      var radians = angle * Math.PI / 180;
      var vx = Math.cos(radians) * power;
      var vy = -Math.sin(radians) * power;

      // Exact wind adjustment from Shoot.setWindEfect().
      if (windPower !== 0) {
        var b0 = Math.round(parseInt(Math.cos(windAngle * Math.PI / 180) * windPower * weight, 10)) / 100;
        var b1 = Math.round(parseInt(Math.sin(windAngle * Math.PI / -180) * windPower * weight - friction, 10)) / 100;
        friction = Math.round(friction - b0);
        weight = Math.round(weight - b1);
      }

      var points = [];
      var last = { x: x0, y: y0 };
      var hitGround = false;
      for (var frame = 0; frame <= 2400; frame += 1) {
        // Exact Shoot.getPosAtTime() time scale and rounding.
        var t = frame / 485;
        var p = {
          x: Math.ceil(x0 + vx * t + (friction * t * t) / 2),
          y: Math.ceil(y0 + vy * t + (weight * t * t) / 2)
        };
        points.push(p);
        if (frame > 0 && p.y >= 350) { last = p; hitGround = true; break; }
        last = p;
        if (p.x < -500 || p.x > 1400 || p.y > 1200) break;
      }

      var canvas = document.getElementById("physicsLabCanvas");
      var ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "#29465d";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 350);
      ctx.lineTo(900, 350);
      ctx.stroke();

      var minX = Math.min.apply(null, points.map(function (p) { return p.x; }));
      var maxX = Math.max.apply(null, points.map(function (p) { return p.x; }));
      var minY = Math.min.apply(null, points.map(function (p) { return p.y; }));
      var maxY = Math.max.apply(null, points.map(function (p) { return p.y; }));
      var rangeX = Math.max(1, maxX - minX);
      var rangeY = Math.max(1, maxY - minY);
      var scale = Math.min(850 / rangeX, 300 / rangeY);
      var offsetX = 25 - minX * scale;
      var offsetY = 20 - minY * scale;

      ctx.strokeStyle = "#57d3ff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      points.forEach(function (p, index) {
        var px = offsetX + p.x * scale;
        var py = offsetY + p.y * scale;
        if (index === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.fillStyle = "#8dffb1";
      ctx.beginPath();
      ctx.arc(offsetX + x0 * scale, offsetY + y0 * scale, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffce73";
      ctx.beginPath();
      ctx.arc(offsetX + last.x * scale, offsetY + last.y * scale, 4, 0, Math.PI * 2);
      ctx.fill();

      document.getElementById("physicsLabInfo").textContent =
        "Punto final: X " + last.x + " · Y " + last.y +
        " · Frames: " + (points.length - 1) +
        " · Fricción aplicada: " + friction +
        " · Peso aplicado: " + weight +
        (hitGround ? " · Fin: nivel de suelo de referencia (Y=350)" : "");
    }

    function close() { overlay.classList.remove("open"); }
    toggle.addEventListener("click", function () {
      overlay.classList.add("open");
      simulate();
    });
    document.getElementById("physicsLabClose").addEventListener("click", close);
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) close();
    });
    document.getElementById("plSimulate").addEventListener("click", simulate);
    document.getElementById("plClear").addEventListener("click", function () {
      var ctx = document.getElementById("physicsLabCanvas").getContext("2d");
      ctx.clearRect(0, 0, 900, 360);
      document.getElementById("physicsLabInfo").textContent = "Lienzo limpio.";
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") close();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPhysicsLab);
  } else {
    initPhysicsLab();
  }
})();

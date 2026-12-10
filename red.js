// Conexión entre visores (salas de hasta 3 jugadores).
// Usa un servidor MQTT público por WebSocket seguro (wss). No hay que instalar nada.
// Si no hay internet, el juego sigue funcionando solo, como antes.
(function () {
  'use strict';

  var PREFIJO = 'posada-sectei-iems-2026/pinata-v2';
  var params = new URLSearchParams(location.search);
  var BROKERS = params.get('broker')
    ? [params.get('broker')]
    : [
        'wss://broker.emqx.io:8084/mqtt',
        'wss://broker.hivemq.com:8884/mqtt',
        'wss://test.mosquitto.org:8081/mqtt'
      ];

  var enc = new TextEncoder();
  var dec = new TextDecoder();

  function cadena(s) {
    var b = enc.encode(s);
    var out = new Uint8Array(b.length + 2);
    out[0] = b.length >> 8; out[1] = b.length & 255; out.set(b, 2);
    return out;
  }
  function unir(partes) {
    var n = 0, i, o = 0;
    for (i = 0; i < partes.length; i++) n += partes[i].length;
    var out = new Uint8Array(n);
    for (i = 0; i < partes.length; i++) { out.set(partes[i], o); o += partes[i].length; }
    return out;
  }
  function largo(n) {
    var bytes = [];
    do { var d = n % 128; n = Math.floor(n / 128); if (n > 0) d |= 128; bytes.push(d); } while (n > 0);
    return new Uint8Array(bytes);
  }
  function paquete(tipo, cuerpo) {
    return unir([new Uint8Array([tipo]), largo(cuerpo.length), cuerpo]);
  }

  function crear(opciones) {
    // opciones: { temas: [..], alMensaje(tema, obj), alEstado(texto, conectado) }
    var yo = {
      uid: Math.random().toString(36).slice(2, 10),
      conectado: false,
      broker: '',
      enviar: enviar,
      tema: tema
    };
    var ws = null, iBroker = 0, buffer = new Uint8Array(0), ping = null, vigia = null, pid = 1, cerrandoAdrede = false;

    function tema(sala) { return PREFIJO + '/sala-' + sala; }

    function estado(txt) { try { opciones.alEstado && opciones.alEstado(txt, yo.conectado); } catch (e) {} }

    function conectar() {
      var url = BROKERS[iBroker % BROKERS.length];
      yo.broker = url.replace(/^wss?:\/\//, '').split(/[:/]/)[0];
      estado('Conectando con ' + yo.broker + '…');
      try { ws = new WebSocket(url, 'mqtt'); } catch (e) { siguiente(); return; }
      ws.binaryType = 'arraybuffer';
      buffer = new Uint8Array(0);
      clearTimeout(vigia);
      vigia = setTimeout(function () { if (!yo.conectado) { try { ws.close(); } catch (e) {} } }, 7000);
      ws.onopen = function () {
        var cuerpo = unir([
          cadena('MQTT'), new Uint8Array([4, 2, 0, 30]),
          cadena('pinata-' + yo.uid)
        ]);
        ws.send(paquete(0x10, cuerpo));
      };
      ws.onmessage = function (ev) {
        var datos = new Uint8Array(ev.data);
        var junto = new Uint8Array(buffer.length + datos.length);
        junto.set(buffer); junto.set(datos, buffer.length);
        buffer = junto;
        leer();
      };
      ws.onclose = function () {
        var estaba = yo.conectado;
        yo.conectado = false;
        clearInterval(ping);
        if (cerrandoAdrede) return;
        if (!estaba) iBroker++;
        estado('Sin conexión. Reintentando…');
        setTimeout(conectar, estaba ? 1000 : 1500);
      };
      ws.onerror = function () {};
    }
    function siguiente() { iBroker++; setTimeout(conectar, 1500); }

    function leer() {
      while (buffer.length >= 2) {
        var mult = 1, valor = 0, i = 1, b;
        do {
          if (i >= buffer.length) return;
          b = buffer[i++]; valor += (b & 127) * mult; mult *= 128;
        } while (b & 128);
        if (buffer.length < i + valor) return;
        var tipo = buffer[0] >> 4;
        var cuerpo = buffer.subarray(i, i + valor);
        procesar(tipo, buffer[0], cuerpo);
        buffer = buffer.slice(i + valor);
      }
    }

    function procesar(tipo, flags, cuerpo) {
      if (tipo === 2) { // CONNACK
        if (cuerpo[1] !== 0) { try { ws.close(); } catch (e) {} return; }
        yo.conectado = true;
        clearTimeout(vigia);
        var subs = [];
        for (var k = 0; k < opciones.temas.length; k++) subs.push(cadena(opciones.temas[k]), new Uint8Array([0]));
        var id = pid++;
        ws.send(paquete(0x82, unir([new Uint8Array([id >> 8, id & 255])].concat(subs))));
        clearInterval(ping);
        ping = setInterval(function () { try { ws.send(new Uint8Array([0xc0, 0])); } catch (e) {} }, 20000);
        estado('Conectado (' + yo.broker + ')');
      } else if (tipo === 3) { // PUBLISH
        var lt = (cuerpo[0] << 8) | cuerpo[1];
        var t = dec.decode(cuerpo.subarray(2, 2 + lt));
        var off = 2 + lt;
        if ((flags >> 1) & 3) off += 2; // QoS > 0 trae id
        var txt = dec.decode(cuerpo.subarray(off));
        var obj;
        try { obj = JSON.parse(txt); } catch (e) { return; }
        if (!obj || obj.uid === yo.uid) return; // ignora mis propios mensajes
        try { opciones.alMensaje(t, obj); } catch (e) { console.error(e); }
      }
    }

    function enviar(sala, obj) {
      if (!yo.conectado || !ws || ws.readyState !== 1) return false;
      obj.uid = yo.uid;
      var cuerpo = unir([cadena(tema(sala)), enc.encode(JSON.stringify(obj))]);
      try { ws.send(paquete(0x30, cuerpo)); return true; } catch (e) { return false; }
    }

    yo.cerrar = function () { cerrandoAdrede = true; try { ws.close(); } catch (e) {} };
    conectar();
    return yo;
  }

  window.RedPinata = { crear: crear, PREFIJO: PREFIJO };
})();

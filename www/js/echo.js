var ipServeur = 'localhost'     // Adresse ip du serveur  
var ws;                             // Variable pour l'instance de la WebSocket.

window.onload = function () {
    if (TesterLaCompatibilite()) {
        ConnexionAuServeurWebsocket();
    }
    ControleIHM();
}

function TesterLaCompatibilite() {
    let estCompatible = true;
    if (!('WebSocket' in window)) {
        window.alert('WebSocket non supporté par le navigateur');
        estCompatible = false;
    }
    return estCompatible;
}

/*  ***************** Connexion au serveur WebSocket ********************   */
function ConnexionAuServeurWebsocket() {
    ws = new WebSocket('ws://' + ipServeur + '/echo');

    ws.onclose = function (evt) {
        window.alert('WebSocket close');
        document.getElementById('Envoyer').disabled = true;
    };

    ws.onopen = function () {
        console.log('WebSocket open');
        document.getElementById('Envoyer').disabled = false;
    };

    ws.onmessage = function (evt) {
        document.getElementById('messageRecu').value = evt.data;
    };
}

function ControleIHM() {
    document.getElementById('Envoyer').onclick = BPEnvoyer;
    document.getElementById('Envoyer').disabled = true;
}

function BPEnvoyer() {
    if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(document.getElementById('messageEnvoi').value);
    } else {
        window.alert("La connexion WebSocket n'est pas encore ouverte.");
    }
}

/*  ****************** Broadcast clients WebSocket  **************   */
var aWss = expressWs.getWss('/echo'); 
var WebSocket = require('ws');
aWss.broadcast = function broadcast(data) {
    console.log("Broadcast aux clients navigateur : %s", data);
    message = ws._socket._peername.address + ws._socket._peername.port + ' : ' + message; 
    aWss.clients.forEach(function each(client) {
        if (client.readyState == WebSocket.OPEN) {
            client.send(data, function ack(error) {
                console.log("    -  %s-%s", client._socket.remoteAddress,
                    client._socket.remotePort);
                if (error) {
                    console.log('ERREUR websocket broadcast : %s', error.toString());
                }
            });
        }
    });
}; 
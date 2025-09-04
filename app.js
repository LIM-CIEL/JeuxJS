'use strict';

console.log('TP-CIEL');

var port = 80;

var express = require('express');

var exp = express(); 

exp.use(express.static(__dirname + '/www'));

exp.get('/', function (req, res) {
    console.log('Reponse a un client'); 
    res.sendFile(__dirname + '/www/index.html');
}); 

exp.listen(port, function () {
    console.log('Serveur en ecoute' + port);
});
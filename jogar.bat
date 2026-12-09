@echo off
title Gabinete 97 - Servidor Local
echo Iniciando Gabinete 97 em http://localhost:3097 ...
start "" http://localhost:3097
node "%~dp0server.js"

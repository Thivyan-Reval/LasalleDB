@echo off
title La Salle DB Launcher

set "ROOT=%~dp0"
set "MONGO_URL=mongodb+srv://Demo_user:Lasalle.123@testforgrouppro.tqngmgy.mongodb.net/lasalle_db"

echo Starting La Salle DB Backend (Spring Boot)...
start "La Salle DB - Backend" cmd /k "cd /d "%ROOT%demo" && set MONGO_URL=%MONGO_URL% && .\mvnw.cmd spring-boot:run"

echo Starting La Salle DB Frontend (React)...
start "La Salle DB - Frontend" cmd /k "cd /d "%ROOT%lasalle-frontend" && npm run dev"

echo Waiting for servers to start...
timeout /t 8 /nobreak >nul

echo Opening La Salle DB in your browser...
start "" "http://localhost:5173"

exit
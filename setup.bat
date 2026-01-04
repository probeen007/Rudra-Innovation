@echo off
echo ====================================
echo Rudra Innovation Website Setup
echo ====================================
echo.

echo [1/5] Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Error: Backend installation failed
    pause
    exit /b %errorlevel%
)
echo Backend dependencies installed successfully!
echo.

echo [2/5] Installing Frontend Dependencies...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo Error: Frontend installation failed
    pause
    exit /b %errorlevel%
)
echo Frontend dependencies installed successfully!
echo.

echo [3/5] Setting up environment files...
cd ..\backend
if not exist .env (
    copy .env.example .env
    echo Created backend .env file - PLEASE UPDATE WITH YOUR SETTINGS!
) else (
    echo Backend .env already exists
)

cd ..\frontend
if not exist .env.local (
    copy .env.local.example .env.local
    echo Created frontend .env.local file
) else (
    echo Frontend .env.local already exists
)
echo.

echo [4/5] Checking MongoDB connection...
echo Make sure MongoDB is running on your system!
echo If not installed, download from: https://www.mongodb.com/try/download/community
echo.
pause

echo [5/5] Seeding database with admin user...
cd ..\backend
call npm run seed
if %errorlevel% neq 0 (
    echo Warning: Database seeding failed. Make sure MongoDB is running!
    echo You can run 'npm run seed' manually later from the backend folder.
) else (
    echo Database seeded successfully!
)
echo.

cd ..
echo ====================================
echo Setup Complete!
echo ====================================
echo.
echo Next steps:
echo 1. Update backend\.env with your MongoDB URI and JWT secret
echo 2. Start backend: cd backend ^&^& npm run dev
echo 3. Start frontend: cd frontend ^&^& npm run dev
echo 4. Visit: http://localhost:3000
echo 5. Admin panel: http://localhost:3000/admin
echo.
echo Default Admin Credentials:
echo Email: admin@rudrainnovation.com
echo Password: admin123
echo.
echo IMPORTANT: Change the admin password after first login!
echo.
pause

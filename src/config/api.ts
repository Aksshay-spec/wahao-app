// G:\wahano-driver\src\config\api.ts
//
// Address of the Wahano backend (the Express server in G:\Wahano_Insurance, port 5000).
//
//  - Android EMULATOR : http://10.0.2.2:5000   (10.0.2.2 = your PC, seen from the emulator)
//  - REAL phone (same WiFi as the PC) : http://<your PC IP>:5000, e.g. http://192.168.29.48:5000
//  - After deployment : your live https:// API address
export const API_BASE_URL = 'http://10.0.2.2:5000';
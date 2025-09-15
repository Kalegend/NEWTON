# 📱 Newton School APK Build Guide

## 🚀 Quick Start (Easiest Method)

### **Method 1: Automatic Build Script**
1. **Double-click** `build-apk.bat` in your project folder
2. **Wait** for the build process to complete
3. **Find your APK** at: `newton-school-app\platforms\android\app\build\outputs\apk\debug\app-debug.apk`

---

## 🔧 Manual Setup (If Automatic Fails)

### **Prerequisites:**
1. **Node.js** - Download from [nodejs.org](https://nodejs.org/)
2. **Android Studio** - Download from [developer.android.com](https://developer.android.com/studio)
3. **Java JDK** - Usually comes with Android Studio

### **Step 1: Install Cordova**
```bash
npm install -g cordova
```

### **Step 2: Create Project**
```bash
cordova create newton-school-app com.newtonschool.app "Newton School"
cd newton-school-app
```

### **Step 3: Add Android Platform**
```bash
cordova platform add android
```

### **Step 4: Copy Your Files**
```bash
# Copy all your web files to www folder
# Replace "path-to-your-files" with your actual path
xcopy /E /I /Y "C:\Users\a\Desktop\newton - Copy\*" "www\"
```

### **Step 5: Build APK**
```bash
cordova build android
```

---

## 📱 Alternative: PWA (Progressive Web App)

### **What is PWA?**
- Works like a native app on phones
- Can be installed from browser
- Works offline
- No app store needed

### **How to Use PWA:**
1. **Open** your website in Chrome/Edge on phone
2. **Look for** "Install App" button or menu option
3. **Tap** "Add to Home Screen"
4. **App appears** on your phone like a native app!

### **PWA Features Added:**
- ✅ App manifest for installation
- ✅ Service worker for offline support
- ✅ Install prompt button
- ✅ App icons and splash screen
- ✅ Works on Android and iPhone

---

## 🎯 Recommended Approach

### **For Quick Testing: PWA**
- **Easiest** to implement
- **Works immediately** on any phone
- **No build process** needed
- **Perfect** for testing and demo

### **For Distribution: APK**
- **True Android app**
- **Can be shared** as .apk file
- **More professional** appearance
- **Better performance**

---

## 📋 APK Installation Instructions

### **On Android Phone:**
1. **Enable Developer Options:**
   - Go to Settings > About Phone
   - Tap "Build Number" 7 times
   - Go back to Settings > Developer Options
   - Enable "USB Debugging"

2. **Install APK:**
   - Transfer APK to phone
   - Open file manager
   - Tap APK file
   - Allow installation from unknown sources
   - Install

### **Via USB (Advanced):**
```bash
adb install app-debug.apk
```

---

## 🔧 Troubleshooting

### **Build Errors:**
- **"cordova not found"** → Install Node.js and run `npm install -g cordova`
- **"Android SDK not found"** → Install Android Studio
- **"Java not found"** → Install Java JDK

### **PWA Not Working:**
- **Use HTTPS** (required for PWA)
- **Check browser** supports PWA (Chrome, Edge, Safari)
- **Clear cache** and reload page

### **APK Won't Install:**
- **Enable "Unknown Sources"** in Android settings
- **Check Android version** (requires Android 5.0+)
- **Try different phone** if possible

---

## 🎉 Success!

Once built, you'll have:
- **APK file** ready for Android installation
- **PWA version** that works in browsers
- **Full school management system** on mobile
- **Offline support** for attendance tracking
- **Native app experience** on phones

---

## 📞 Support

If you encounter issues:
1. **Check** the error messages carefully
2. **Verify** all prerequisites are installed
3. **Try** the PWA method first (easier)
4. **Use** the automatic build script

**Your Newton School app is ready to go! 🚀**

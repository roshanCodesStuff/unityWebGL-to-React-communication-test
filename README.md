# Unity WebGL to React Communication Test

This repository contains a simple clicker game built entirely with Unity and exported using the WebGL build option. The game is embedded into a React app using the `react-unity-webgl` package, allowing seamless communication between Unity and React.

## Caution 

Works best when full-screen mode is toggled (F11).

## Overview

- The clicker game logic and visuals are created in Unity
- Unity WebGL build files are loaded and rendered inside a React component via `react-unity-webgl`
- Real-time communication is implemented where Unity sends score updates to React using custom browser events
- React listens to these score updates to display the current score and update UI elements accordingly
- The UI dynamically changes colors, fonts, background gradients, and shows achievement images based on score milestones
- This project includes a demonstration of how Unity and React can interact efficiently via WebGL builds

## Purpose

This project serves as a **test / prototype** for a larger upcoming project named **Space Trooper**, where more complex Unity-to-React communication and game integration will be needed.

## Features

- ✨ Unity WebGL game embedded inside React
- 🔄 React listens to custom events (`ScoreUpdate`) dispatched by Unity to update the UI
- 🎨 Dynamic UI effects including color changes, animations, and achievement unlocking based on score
- 📱 Responsive layout with achievements displayed alongside the game
- 🌈 Background gradients and fonts change according to player progress
- 🧩 Clean and modular React component using hooks

## How to Run

1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/unityWebGL-to-React-communication-test.git
   cd unityWebGL-to-React-communication-test
   ```

2. Ensure the Unity WebGL build files (`.loader.js`, `.data`, `.framework.js`, `.wasm`) are located in the `public/Build` folder

3. Start the React app:
   ```bash
   npm install
   npm start
   ```

4. The app will open in your browser. Play the Unity clicker game on the left, and watch the React UI update with your score and achievements!

## Dependencies

- React
- react-unity-webgl

## Folder Structure

```
/public
  /Build
    - newClickerBuild.loader.js
    - newClickerBuild.data
    - newClickerBuild.framework.js
    - newClickerBuild.wasm
/src
  - App.js
  - App.css
  - ...
```

## Technical Implementation

The communication between Unity and React works through:

1. **Unity Side**: Custom C# scripts dispatch browser events with score data
2. **React Side**: Event listeners capture Unity events and update component state
3. **Real-time Updates**: Score changes trigger immediate UI updates without page refresh

## Screenshot
<img width="1365" height="697" alt="image" src="https://github.com/user-attachments/assets/9b826319-2fa3-4a45-9dcb-95e357b46f35" />


## Notes

- This is a minimal proof-of-concept demo to validate communication between Unity WebGL builds and React
- The game itself is a simple clicker made in Unity
- The next goal is to apply this integration technique to the larger **Space Trooper** project

## Contributing

If you have any questions or want to contribute, feel free to open an issue or a pull request!

:) 

---

**Made with ❤️ by alter weak**

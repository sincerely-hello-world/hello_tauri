import { createApp } from "vue";
import App from "./App.vue";

createApp(App).mount("#app");

// import { appWindow } from "@tauri-apps/api/window"; // tauri 1 api
 
import { getCurrentWindow } from "@tauri-apps/api/window";




// 1. 获取当前窗口实例
const appWindow = getCurrentWindow();

// 2. 编写监听函数
function handleEscKey(e: KeyboardEvent) { 
    if (e.key === "Escape") {
        console.log("Escape key pressed");
        // 直接在内部获取并关闭
        appWindow.close();
    }
}


// 3. 挂载到全局 window //按下esc 关闭窗口
window.addEventListener("keydown", handleEscKey);


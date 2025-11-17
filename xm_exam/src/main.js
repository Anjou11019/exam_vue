// 代码配置文件，引入第三方组件
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/css/global.css'
import ElementPlus from 'element-plus'//引入element-plus组件库
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'//注册中文语言包
import * as ElementPlusIconsVue from '@element-plus/icons-vue'//引入element-plus图标组件库



const app = createApp(App)

app.use(router)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}

app.use(ElementPlus, { locale: zhCn })

app.mount('#app')

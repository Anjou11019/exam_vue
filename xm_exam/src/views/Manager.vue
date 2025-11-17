<template>
    <div>
        <!-- 头部区域 -->
        <div style="height: 60px;background-color: #f5f5f5;display: flex;">
            <!-- 标题区域 -->
            <div style="display: flex;align-items: center;width: 240px;border-bottom: 1px solid #ddd;">
                <img style="width : 90px;height: 70px;" src="@/assets/img/logo.png" alt="">
                <span style="font-size: 20px;color: red;font-weight: bold;">考试管理系统</span>
            </div>

            <!-- 顶部标题导航 -->
            <div style="flex:1;border-bottom: 1px solid #ddd;display: flex;align-items: center;padding-left: 20px;">
                <span style="margin-right: 5px;cursor: pointer;color: blue;" @click="router.push('/manager/home')">首页</span>
                /
                <span style="margin-left: 5px;">{{ route.meta.name }}</span>
            </div>

            <!-- 用户下拉菜单 -->
            <div style="width:fit-content;padding-right: 20px;display: flex;border-bottom: 1px solid #ddd;">
                <el-dropdown>
                    <div style="display: flex;align-items: center;">
                        <img style="width: 40px;height: 40px;margin-right: 5px;"
                            src="https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png" alt="">
                        <span>{{data.user? data.user.name : '未登录'}}</span>
                    </div>
                    <template #dropdown>
                        <el-dropdown-menu>
                            <el-dropdown-item>个人信息</el-dropdown-item>
                            <el-dropdown-item>修改密码</el-dropdown-item>
                            <el-dropdown-item @click = "logout()">退出系统</el-dropdown-item>
                        </el-dropdown-menu>
                    </template>
                </el-dropdown>
            </div>
        </div>
        <!-- 头部区域结束 -->

        <!-- 下方区域开始 -->
        <div style="display: flex;">
            <!-- 菜单区域 -->
            <div style="width: 240px;">
                <el-menu router :default-openeds="['1']" :default-active="route.path"
                    style="min-height: calc(100vh - 60px);">
                    <el-menu-item index="/manager/home">
                        <el-icon>
                            <house />
                        </el-icon>
                        <span>首页</span>
                    </el-menu-item>

                    <el-sub-menu index="1">
                        <template #title>
                            <el-icon>
                                <location />
                            </el-icon>
                            <span>用户管理</span>
                        </template>
                        <el-menu-item index="1-1">二级菜单1</el-menu-item>
                        <el-menu-item index="/manager/admin">管理员信息</el-menu-item>
                        <el-menu-item index="/manager/user">普通用户信息</el-menu-item>
                    </el-sub-menu>
                </el-menu>
            </div>

            <!-- 内容区域 -->
            <div style="flex:1;width:0;padding:10px;background-color: #fff6f6fe;">
                <RouterView />
            </div>
        </div>
        <!-- 下方区域结束 -->
    </div>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'
import { reactive } from 'vue'
import { House, Location } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

const data = reactive({
    user: JSON.parse(localStorage.getItem('code_user')||"{}")
})

const logout = () => {
    // 退出系统
    localStorage.removeItem('code_user')
    location.href = '/login'

}

if (!data.user?.id) {
    location.href = '/login'
}


</script>

<style scoped>
.el-menu {
    background-color: #f6f6f6;
    border: none;
    min-height: calc(100vh - 60px);
}

.el-sub-menu__title {
    background-color: #f6f6f6;
    height: 50px;
    color: #333;
}

.el-menu-item {
    height: 50px;
    color: #333;
}

.el-menu .is-active {
    background-color: #fff;
    color: blue;
}

.el-sub-menu__title:hover {
    background-color: #fff;
}

.el-menu-item:not(.is-active):hover {
    background-color: #fff;
}

.el-dropdown {
    cursor: pointer;
}

.el-tooltip__trigger {
    outline: none;
}

.el-menu--inline .el-menu-item {
    padding-left: 50px !important;
}
</style>

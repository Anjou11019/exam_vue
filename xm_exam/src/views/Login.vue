<template>
    <div class = "bg">
        <div style="width:350px;background-color: #f1f2e5;border-radius: 5px;box-shadow: 0 0 10px rgba(0,0,0,0.1); padding:40px 20px;">
            <el-form ref="formRef" :model="data.form" :rules="data.rules">
                <div style="margin-bottom:40px; text-align: center; font-weight: bold; font-size: 24px; color:#003152 ;">欢 迎 登 录</div>
                <el-form-item label="" prop="username" >
                <el-input size="large" v-model="data.form.username" autocomplete="off" prefix-icon="User" placeholder="请输入用户名"/>
                </el-form-item>
                <el-form-item label="" prop="password" >
                <el-input size="large" show-password v-model="data.form.password" autocomplete="off" prefix-icon="Lock" placeholder="请输入密码"/>
                </el-form-item>
                <el-form-item porp="role">
                    <el-select size="large" style="width: 100%;" v-model="data.form.role">
                        <el-option label="管理员" value="ADMIN"></el-option>
                        <el-option label="普通用户" value="USER"></el-option>
                    </el-select>
                </el-form-item>
                <div style="margin-bottom:20px;">
                    <el-button size="large" type="primary" style="width: 100%;" @click="login">登 录</el-button>
                </div>
                <div style="text-align: right; color:#003152">
                    还没有账号？请<a style="color:#8babda" href="/register">注册</a>
                </div>
            </el-form>
        </div>
    </div>
</template>

<script setup>

import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { reactive,ref } from 'vue';
import request from "../utils/request.js"



const router = useRouter();
const formRef = ref();
const data = reactive({
    form:{ role:'ADMIN'},
    rules: {
        username: [
            { required: true, message: '请输入账号', trigger: 'blur' },
            { min: 6, message: '请最少输入六位账号', trigger: 'blur' }
        ],
        password: [
            { required: true, message: '请输入密码', trigger: 'blur' },
            { min: 6, message: '请最少输入六位密码', trigger: 'blur' }
        ],
    },
});

const login = () => {
    formRef.value.validate((valid) => {
        if (valid) {
            request.post('/login', data.form).then(res => {
                if (res.code == 200) {
                    // 登录成功 存储用户信息
                    localStorage.setItem("code_user", JSON.stringify(res.data || {}));
                    ElMessage.success('登录成功');
                    router.push('/');
                } else {
                    ElMessage.error(res.msg);
                }
            })
        }
    });
}

</script>

<style scoped>
.bg {
    height: 100vh;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    background-image: url('../assets/img/login1.png');
    background-size: cover;
}
</style>
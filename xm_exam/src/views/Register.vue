<template>
    <div class = "bg">
        <div style="width:350px;background-color: #f0e9db;border-radius: 5px;box-shadow: 0 0 10px rgba(0,0,0,0.1); padding:40px 20px;">
            <el-form status-icon ref="formRef" :model="data.form" :rules="data.rules">
                <div style="margin-bottom:40px; text-align: center; font-weight: bold; font-size: 24px; color:#003152 ;">欢 迎 注 册</div>
                <el-form-item label="" prop="username" >
                <el-input size="large" v-model="data.form.username" autocomplete="off" prefix-icon="User" placeholder="请输入用户名"/>
                </el-form-item>
                <el-form-item label="" prop="password" >
                <el-input size="large" show-password v-model="data.form.password" autocomplete="off" prefix-icon="Lock" placeholder="请输入密码"/>
                </el-form-item>
                <el-form-item label="" prop="confirmPassword" >
                <el-input size="large" show-password v-model="data.form.confirmPassword" autocomplete="off" prefix-icon="Lock" placeholder="请确认密码"/>
                </el-form-item>
                <div style="margin-bottom:20px;">
                    <el-button  size="large" type="primary" style="width: 100%;" @click="register">注 册</el-button>
                </div>
                <div style="text-align: right; color:#003152">
                    已有账号？请<a style="color:#8babda" href="/login">登录</a>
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


const validatePass = (rule, value, callback) => {
    if (value !== data.form.password) {
        callback(new Error("两次输入不一致!"))
    } else {
        callback()
    }
}

const router = useRouter();

const formRef = ref();

const data = reactive({
    form:{},
    rules: {
        username: [
            { required: true, message: '请输入账号', trigger: 'blur' },
            { min: 6, message: '请最少输入六位账号', trigger: 'blur' }
        ],
        password: [
            { required: true, message: '请输入密码', trigger: 'blur' },
            { min: 6, message: '请最少输入六位密码', trigger: 'blur' }
        ],
        confirmPassword: [
            { required: true, message: '请确认密码', trigger: 'blur' },
            { validator: validatePass, trigger: 'blur' }
        ],
    },
});


const register = () => {
    formRef.value.validate((valid) => {
        if (valid) {
            request.post('/register', data.form).then(res => {
                if (res.code == 200) {
                    // 注册成功
                    ElMessage.success('注册成功');
                    router.push('/login');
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
    background-image: url('../assets/img/signIn1.png');
    background-size: cover;
}
</style>
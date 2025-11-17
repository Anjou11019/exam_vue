import router from '@/router';
import axios from 'axios';
import { ElMessage } from 'element-plus';

const request = axios.create({
    baseURL: 'http://localhost:9999',
    timeout: 30000 //超时时间
})

//request拦截器
request.interceptors.request.use(config => {
    config.headers['Content-Type'] = 'application/json;charset=utf-8';
    let user = JSON.parse(localStorage.getItem('code_user') || '{}');
    config.headers['token'] = user.token
    return config;
}, error => {
    return Promise.reject(error);
})

//response拦截器
request.interceptors.response.use(response => {
    let res = response.data;
    //兼容服务端返回的字符串数据
    if (typeof res == 'string') {
        res = res ? JSON.parse(res) : res;
    }
    if(res.code === '401'){
        ElMessage.error(res.msg);
        router.push('/login');
    }else {
        return res;
    }
}, error => {
    if (error.response.status === 404) {
        ElMessage.error('未找到请求接口');
    } else if (error.response.status === 500) {
        ElMessage.error('系统异常')
    } else {
        console.error(error.message);
    }
    return Promise.reject(error);
})

//导出request
export default request;
<template>
  <div>
    <div class = "card" style="margin-bottom: 5px;">
      <el-input clearable @clear="load" style="width: 240px;" v-model="data.username" placeholder = "请输入账号" :prefix-icon="Search"></el-input>
      <el-input clearable @clear="load" style="width: 240px;" v-model="data.name" placeholder = "请输入内容" :prefix-icon="Search"></el-input>
      <el-button style="margin-left: 5px;" type="primary" @click="load">搜 索</el-button>
      <el-button style="margin-left: 5px;" type="info" @click="reset">重 置</el-button>
    </div>

    <div class = "card" style="margin-bottom: 5px;">
      <el-button type="primary" @click="handleAdd" >新 增</el-button>
      <el-button type="danger" @click="deleteBatch">批量删除</el-button>
      <el-button type="info" @click="exportData">批量导出</el-button>
      <el-upload 
        style="display: inline-block; margin-left: 10px;"
        action = "http://localhost:9999/admin/import"
        :show-file-list = false
        :on-success = "handleImportSuccess"
      >
        <el-button type="success" >批量导入</el-button>
      </el-upload>
    </div>

    <div class = "card" style="margin-bottom: 5px;">
      <el-table :data="data.tableData" style="width: 100%" @selection-change="handleSelectionChange" :header-cell-style="{fontWeight: 'bold',color:'#333'}">
        <el-table-column type="selection" width="50"></el-table-column>
        <el-table-column prop="username" label="账号"  />
        <el-table-column prop="name" label="名称"  />
        <el-table-column prop="phone" label="电话"  />
        <el-table-column prop="email" label="邮箱"  />
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <el-button type="primary" icon="Edit" circle @click="handleEdit(scope.row)"></el-button>
            <el-button type="danger" icon="Delete" circle @click="del(scope.row.id)"></el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="card">
      <el-pagination
        v-model:current-page="data.pageNum"
        v-model:page-size="data.pageSize"
        :page-size="data.pageSize"
        layout="total,sizes, prev, pager, next,jumper"
        :page-sizes="[5, 10, 20, 30, 40, 50]"
        :total="data.total"
        @current-change = "load"
        @size-change = "load"
      />
    </div>

    <el-dialog title="管理员信息" v-model="data.formVisible"  width="500" destroy-on-close>
        <el-form ref="formRef" :model="data.form" :rules="data.rules" label-width="80px" style="padding:20px 30px 20px 0;">
          <el-form-item label="账 号" prop="username" >
            <el-input v-model="data.form.username" autocomplete="off" placeholder="请输入账号" />
          </el-form-item>
          <el-form-item label="名 称" prop="name" >
            <el-input v-model="data.form.name" autocomplete="off" placeholder="请输入名称" />
          </el-form-item>
          <el-form-item label="电 话" prop="phone" >
            <el-input v-model="data.form.phone" autocomplete="off" placeholder="请输入电话"  />
          </el-form-item>
          <el-form-item label="邮 箱" prop="email" >
            <el-input v-model="data.form.email" autocomplete="off" placeholder="请输入邮箱"  />
          </el-form-item>
        </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="data.formVisible = false">取 消</el-button>
          <el-button type="primary" @click="save">保 存</el-button>
        </div>
      </template>
    </el-dialog>

  </div>
</template>

<script setup>

import {ref} from 'vue'
import {reactive} from 'vue'
import {Search} from "@element-plus/icons-vue"
import request from "../utils/request.js"
import {ElMessage, ElMessageBox} from 'element-plus'


const data = reactive({
  user: JSON.parse(localStorage.getItem('code_user') || '{}'),
  username:'',
  name:'',
  pageNum:1,
  pageSize:5,
  total:0,
  tableData:[],
  formVisible:false,
  form:{},
  rules:{
    username:[
      {required:true,message:'请输入账号',trigger:'blur'}
    ],
    name:[
      {required:true,message:'请输入名称',trigger:'blur'}
    ],
    phone:[
      {required:true,message:'请输入电话',trigger:'blur'}
    ],
    email:[
      {required:true,message:'请输入邮箱',trigger:'blur'}
    ],
  },
  rows:[],
  ids:[],
})

const formRef = ref()

// request.get('/admin/selectAll').then(res => {
//   if(res.code === '200'){
//     console.log(res);
//   }else{
//     ElMessage.error(res.msg);
//   }
// })

const load = ( ) => {
  request.get('/admin/selectPage',{
    params: {
      pageNum: data.pageNum,
      pageSize: data.pageSize,
      username: data.username,
      name: data.name
    }
  }).then(res => {
    if(res.code === '200'){
      console.log(res.data);
      data.tableData = res.data.list;
      data.total = res.data.total;
    }else{
      ElMessage.error(res.msg);
    }
  })
}
load()

const reset = ( ) => {
  data.username = '';
  data.name = '';
  load();
}

const handleAdd = ( ) => {
  data.formVisible = true;
  data.form = {};
}

const add = () => {
  formRef.value.validate((valid) => {
    if (valid) { //验证通过就新增
        request.post('/admin/add', data.form).then(res => {
        if (res.code === '200') {
          ElMessage.success('添加成功');
          load();
          data.formVisible = false;
        } else {
          ElMessage.error(res.msg);
        }
      })
    }else{
      ElMessage.error('请检查输入内容');
    }
  })
}

const handleEdit = (row) => { //必须深拷贝row，否则修改后会影响到data.tableData
  data.form = JSON.parse(JSON.stringify(row));
  data.formVisible = true;
}

const update = () => {
  formRef.value.validate((valid) => {
    if (valid) { //验证通过就新增
      request.put('/admin/update', data.form).then(res => {
        if (res.code === '200') {
          ElMessage.success('修改成功');
          load();
          data.formVisible = false;
        } else {
          ElMessage.error(res.msg);
        }
      })
    } 
  })
}

const save = () => {
  data.form.id ? update() : add();
}

const del = (id) => {
  ElMessageBox.confirm('您确定要删除该管理员吗？','删除确认',{ type: 'warning' }).then(res => {
    request.delete('/admin/delete/' + id).then(res => {
        if (res.code === '200') {
          ElMessage.success('删除成功');
          load();
        } else {
          ElMessage.error(res.msg);
        }
    }).catch(err => {});
  })
}

const handleSelectionChange = (rows) => {//实际选择的数组
  data.rows = rows;
  data.ids = rows.map(v => v.id);//实际选择的id数组,把对象数组传化成纯数字数组
}

const deleteBatch = () => {
  if(data.rows.length === 0){
    ElMessage.warning('请先选择要删除的管理员');
    return;
  }
  ElMessageBox.confirm('您确定要删除该管理员吗？', '删除确认', { type: 'warning' }).then(res => {
    request.delete('/admin/deleteBatch',{data:data.rows}).then(res => {
      if (res.code === '200') {
        ElMessage.success('批量删除成功');
        load();
      } else {
        ElMessage.error(res.msg);
      }
    }).catch(err => { });
  })
}

const exportData = () => {
  let idsStr = data.ids.join(",")//数组转化成字符串[1,2,3] -> "1,2,3"
  let url = `http://localhost:9999/admin/export?username=${data.username}&name=${data.name}&ids=${idsStr}&token=${data.user.token}`
  window.open(url)
}

const handleImportSuccess = (res) => {
  if(res.code === '200'){
      ElMessage.success('导入成功');
      load();
  }else{
    ElMessage.error(res.msg);
  } 
}

</script>

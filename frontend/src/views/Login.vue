<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <h1>Point System</h1>
        <p>เข้าสู่ระบบเพื่อแลกรับสิทธิพิเศษ</p>
      </div>
      
      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <label for="username">ชื่อผู้ใช้</label>
          <input
            id="username"
            v-model="form.username"
            type="text"
            placeholder="กรอกชื่อผู้ใช้"
            required
          />
        </div>
        
        <div class="form-group">
          <label for="password">รหัสผ่าน</label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            placeholder="กรอกรหัสผ่าน"
            required
          />
        </div>
        
        <button 
          type="submit" 
          class="btn btn-login"
          :disabled="loading"
        >
          <span v-if="loading">กำลังเข้าสู่ระบบ...</span>
          <span v-else>เข้าสู่ระบบ</span>
        </button>
      </form>
      
      <div class="demo-credentials">
        <p>ข้อมูลสำหรับทดสอบ:</p>
        <p><strong>Username:</strong> admin</p>
        <p><strong>Password:</strong> password</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useToast } from 'vue-toastification'

export default {
  name: 'Login',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()
    const toast = useToast()
    
    const form = ref({
      username: '',
      password: ''
    })
    
    const loading = ref(false)
    
    const handleLogin = async () => {
      loading.value = true
      
      try {
        const result = await authStore.login(form.value)
        
        if (result.success) {
          toast.success('เข้าสู่ระบบสำเร็จ!')
          router.push('/home')
        } else {
          toast.error(result.message)
        }
      } catch (error) {
        toast.error('เกิดข้อผิดพลาดในการเข้าสู่ระบบ')
      } finally {
        loading.value = false
      }
    }
    
    return {
      form,
      loading,
      handleLogin
    }
  }
}
</script>

<style lang="scss" scoped>
@import '../assets/styles/main.scss';

.login-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  @include flex-center;
  padding: 20px;
}

.login-card {
  background: $white;
  border-radius: 20px;
  padding: 40px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  
  .login-header {
    text-align: center;
    margin-bottom: 30px;
    
    h1 {
      color: $primary-color;
      font-size: 2rem;
      margin-bottom: 10px;
      font-weight: 700;
    }
    
    p {
      color: $text-light;
      font-size: 1rem;
    }
  }
  
  .login-form {
    margin-bottom: 30px;
    
    .form-group {
      margin-bottom: 20px;
      
      label {
        display: block;
        margin-bottom: 8px;
        font-weight: 600;
        color: $text-color;
        font-size: 0.9rem;
      }
      
      input {
        width: 100%;
        padding: 14px 16px;
        border: 2px solid $border-color;
        border-radius: 10px;
        font-size: 1rem;
        transition: all 0.3s ease;
        
        &:focus {
          outline: none;
          border-color: $primary-color;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
        }
      }
    }
    
    .btn-login {
      width: 100%;
      padding: 16px;
      font-size: 1.1rem;
      font-weight: 600;
      margin-top: 10px;
    }
  }
  
  .demo-credentials {
    background: #f8f9fa;
    border-radius: 10px;
    padding: 20px;
    text-align: center;
    
    p {
      margin: 5px 0;
      font-size: 0.9rem;
      
      &:first-child {
        font-weight: 600;
        color: $text-color;
        margin-bottom: 10px;
      }
      
      strong {
        color: $primary-color;
      }
    }
  }
}

@media (max-width: 480px) {
  .login-container {
    padding: 10px;
  }
  
  .login-card {
    padding: 30px 20px;
    
    .login-header h1 {
      font-size: 1.5rem;
    }
  }
}
</style>

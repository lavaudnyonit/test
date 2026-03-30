<template>
  <div class="login-container">
    <div class="login-card">
      <h1>Login</h1>
      <form @submit.prevent="handleLogin">
        <!-- Username Input -->
        <div class="form-group">
          <label for="username">Username</label>
          <input
            id="username"
            v-model="username"
            type="text"
            placeholder="Enter your username"
            class="form-input"
          />
        </div>

        <!-- Password Input -->
        <div class="form-group">
          <label for="password">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="Enter your password"
            class="form-input"
          />
          <div v-if="password" class="password-requirements">
            <p :class="{ valid: hasMinLength, invalid: !hasMinLength }">
              ✓ At least 8 characters
            </p>
            <p :class="{ valid: hasCapitalLetter, invalid: !hasCapitalLetter }">
              ✓ At least one capital letter
            </p>
            <p :class="{ valid: hasNumber, invalid: !hasNumber }">
              ✓ At least one number
            </p>
            <p :class="{ valid: hasSpecialChar, invalid: !hasSpecialChar }">
              ✓ At least one special character
            </p>
          </div>
        </div>

        <!-- Login Button -->
        <button
          type="submit"
          :disabled="!isFormValid"
          class="login-button"
        >
          Login
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const username = ref('');
const password = ref('');

const emit = defineEmits(['login']);

// Password validation checks
const hasMinLength = computed(() => password.value.length >= 8);
const hasCapitalLetter = computed(() => /[A-Z]/.test(password.value));
const hasNumber = computed(() => /[0-9]/.test(password.value));
const hasSpecialChar = computed(() => /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password.value));

const isPasswordValid = computed(() =>
  hasMinLength.value &&
  hasCapitalLetter.value &&
  hasNumber.value &&
  hasSpecialChar.value
);

const isFormValid = computed(() =>
  username.value.trim() !== '' &&
  password.value.trim() !== '' &&
  isPasswordValid.value
);

const handleLogin = () => {
  console.log('Username:', username.value);
  console.log('Password:', password.value);
  emit('login', { username: username.value, password: password.value });
};
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-card {
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  width: 100%;
  max-width: 400px;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
  font-size: 28px;
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 8px;
  color: #555;
  font-weight: 600;
  font-size: 14px;
}

.form-input {
  width: 100%;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.3s;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
}

.password-requirements {
  margin-top: 10px;
  font-size: 12px;
}

.password-requirements p {
  margin: 5px 0;
  padding-left: 20px;
  position: relative;
}

.password-requirements p::before {
  content: '';
  position: absolute;
  left: 0;
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.password-requirements p.valid {
  color: #27ae60;
}

.password-requirements p.valid::before {
  background-color: #27ae60;
}

.password-requirements p.invalid {
  color: #e74c3c;
}

.password-requirements p.invalid::before {
  background-color: #e74c3c;
}

.login-button {
  width: 100%;
  padding: 12px;
  background-color: #667eea;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s;
  margin-top: 20px;
}

.login-button:hover:not(:disabled) {
  background-color: #5568d3;
}

.login-button:disabled {
  background-color: #bdc3c7;
  cursor: not-allowed;
}
</style>

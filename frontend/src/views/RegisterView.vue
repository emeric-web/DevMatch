<script setup lang="ts">
import { ref, computed } from "vue"
import AuthLayout from "@/components/auth/AuthLayout.vue"

const email = ref("")
const password = ref("")
const confirmPassword = ref("")
const errorMessage = ref("")
const loading = ref(false)

const isEmailValid = computed(() => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email.value)
})
const isPasswordValid = computed(() => {
    return password.value.trim().length >= 6
})

const isFormValid = computed(() => {
    return isEmailValid.value && isPasswordValid.value
})

const handleRegister = async () => {
    if (loading.value) return

    errorMessage.value = ""
    loading.value = true

    try {
        const response: { ok: boolean } = await fakeAuthService(email.value, password.value)

        if (!response.ok) {
            throw new Error("Incorrect email or password")
        }
        alert("Registration successful!")
            
    } catch (error) {
        errorMessage.value = "An error occurred while trying to create an account."
    } finally {
        loading.value = false
    }
}
async function fakeAuthService(email: string, password: string): Promise<{ ok: boolean }> {
    // Simulate API call with a delay
    if (email === "user@example.com" && password === "password") {
        return await new Promise(resolve => setTimeout(() => resolve({ ok: true }), 1000))
    } else {
        return await new Promise(resolve => setTimeout(() => resolve({ ok: false }), 1000))
    }
}
</script>

<template>
    <AuthLayout title="Create an account" subtitle="Join us and find your next job!">
        <form class="auth-form" @submit.prevent="handleRegister">

            <div class="field">
                <label for="email">E-mail</label>
                <input
                    id="email"
                    type="email"
                    autocomplete="email"
                    v-model="email"
                    :disabled="loading"
                />
            </div>

            <div class="field">
                <label for="password">Password</label>
                <input
                    id="password"
                    type="password"
                    autocomplete="current-password"
                    v-model="password"
                    :disabled="loading"
                />
            </div>

            <div class="field">
                <label for="confirmPassword">Confirmation</label>
                <input
                    v-model="confirmPassword"
                    type="password"
                    id="confirmPassword"
                    :disabled="loading"
                />
            </div>

            <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

            <button
                type="submit"
                class="btn"
                :class="{ 'btn-disabled': (loading || !isFormValid) }"
                :disabled='loading || !isFormValid'
            >
                <span>{{ loading ? "Creating account..." : "Register" }}</span>
            </button>

        </form>
    </AuthLayout>
</template>

<style scoped>
.auth-form {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

input {
    padding: 10px;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
}

button {
    padding: 10px;
    background: #4f46e5;
    color: white;
    border-radius: 8px;
    border: none;
}
.btn-disabled {
    background: #a5b4fc;
    cursor: not-allowed;
}
</style>
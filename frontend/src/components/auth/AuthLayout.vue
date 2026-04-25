<script setup>
defineProps({
    title: String,
    subtitle: String
})
</script>

<template>
    <div class="auth-wrapper">
        <div class="auth-card">

            <div class="auth-header">
                <h1>{{ title }}</h1>
                <p>{{ subtitle }}</p>
            </div>

            <slot />

        </div>
    </div>
</template>

<style scoped>
.auth-wrapper {
    min-height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 40px 20px;
    background: #f6f7fb;
}

.auth-card {
    width: 100%;
    max-width: 400px;
    background: white;
    border-radius: 14px;
    padding: 32px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
}

.auth-header {
    text-align: center;
    margin-bottom: 24px;
}

.auth-header h1 {
    font-size: 22px;
    margin-bottom: 6px;
}

.auth-header p {
    font-size: 14px;
    color: #6b7280;
}
</style>
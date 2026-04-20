<script setup lang="ts"></script>

<template>
    <header>
        <nav class="bg-gray-800 p-4">
            <div class="container mx-auto flex justify-between items-center">
                <div class="text-white text-lg font-bold">DevMatch</div>
                <div>
                    <router-link to="/" class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Home</router-link>
                    <router-link to="/login" class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Login</router-link>
                    <router-link to="/register" class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Register</router-link>
                </div>
            </div>
        </nav>
    </header>
    <router-view />
</template>

<style scoped></style>

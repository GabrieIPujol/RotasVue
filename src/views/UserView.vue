<script setup>
    import UserCard from '@/components/UserCard.vue';
    import { onMounted, ref } from 'vue';

    async function fetchUser(){
        try {
            loading.value = true
            const response = await fetch('https://jsonplaceholder.typicode.com/users')
            users.value = await response.json()
        } catch(error){
            error.value = 'Erro ao carregar o user'
        }finally{
            loading.value = false
        }
    } onMounted(() => {
        fetchUser()
    })

    const users = ref([])
    const loading = ref(true)
    const error = ref(null)
</script>

<template>
    <h2>Lista de usuários</h2>
    <p v-if="loading">Carregando...</p>
    <p v-else-if="error">{{ error }}</p>
    <ul v-else>
        <li v-for="user in users" :key="user.id">
            <UserCard :user="user"></UserCard>
        </li>
    </ul>
</template>
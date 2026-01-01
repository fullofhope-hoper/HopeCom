import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                login: resolve(__dirname, 'login.html'),
                signup: resolve(__dirname, 'signup.html'),
                notFound: resolve(__dirname, '404.html'),
                admin: resolve(__dirname, 'admin.html'),
                settings: resolve(__dirname, 'settings.html'),
            },
        },
    },
})

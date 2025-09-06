export default defineEventHandler(async () => {
    return await $fetch('https://fakeapi.extendsclass.com/books')
})
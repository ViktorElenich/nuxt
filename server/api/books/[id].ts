export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, 'id')
    return await $fetch(`https://fakeapi.extendsclass.com/books/${id}`);
})
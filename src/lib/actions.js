export const createATask = async (FormData) => {
    'use server'
    const name = FormData.get('name');

    console.log("Adding a task with name:", FormData);
}
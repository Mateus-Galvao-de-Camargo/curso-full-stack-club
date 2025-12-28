const loginUser = (email, password) => {

    return new Promise(function (resolve, reject) {
        setTimeout(() => {
            const error = false;

            if (error) {
                return reject('Erro ao fazer login')
            }

            resolve({ email, password })
        }, 3000)
    })
}

const getUserVideos = () => {
    return new Promise((resolve, reject) => {
        const error = false;

        if (error) {
            return reject('Erro ao buscar vídeos do usuário')
        }

        setTimeout(() => {
            resolve(['video1', 'video2', 'video3'])
        }, 2000)
    })
}

const getUserVideoDetails = () => {
    return new Promise((resolve, reject) => {
        const error = false;

        if (error) {
            return reject('Erro ao buscar detalhes do vídeo')
        }

        setTimeout(() => {
            resolve({ id: 1, title: 'Video sobre Promises', duration: 1 })
        }, 2000)
    })
}

// async function getUserData() {}

const getUserData = async () => {
    try 
    {
        const user = await loginUser("teste@teste.com", "password") // salva o resolve na variável user

        console.log("Usuário logado com sucesso!")

        console.log("dados do usuário:", user)

        const videos = await getUserVideos()

        console.log("Vídeos do usuário:", videos)

        const videoDetails = await getUserVideoDetails()

        console.log("Detalhes do vídeo:", videoDetails)
        
    } 
    catch (error) 
    {
        console.log(error)
    }
}

// simulando um main rodando

console.log("Coletando dados do usuário...")

getUserData().then(() => {
    console.log("Dados do usuário recuperados com sucesso!")
}) // como a função é assíncrona, ela também retorna uma Promise

// ou

// const main = async () => {
//     console.log("Coletando dados do usuário...")

//     await getUserData()

//     console.log("Dados do usuário recuperados com sucesso!")
// }

// main()
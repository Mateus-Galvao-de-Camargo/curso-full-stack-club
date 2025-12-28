const loginUser = (email, password) => {

    return new Promise(function (resolve, reject) {
        setTimeout(() => {
            const error = false;

            if (error) {
                return reject('Erro ao fazer login')
            }

            console.log('Usuário logado')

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

const user = loginUser("teste@teste.com", "password")
.then((user) => {
    console.log(user)

    return getUserVideos()
}) // o .then funciona sobre o resolve() da Promise anterior
.then((videos) => {
    console.log("Vídeos do usuário:", videos)
    return getUserVideoDetails()
}) // retorna uma função que retorna uma Promise, podemos encadear outro .then
.then((videoDetails) => {
    console.log("Detalhes do vídeo:", videoDetails)
})
.catch((err) => {
    console.log(err)
})
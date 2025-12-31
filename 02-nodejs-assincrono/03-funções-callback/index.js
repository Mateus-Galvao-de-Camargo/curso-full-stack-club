const loginUser = (email, password, funcaoCallbackSeDerCerto, funcaoCallbackDoErro) => {

    // Simula uma chamada assíncrona para um banco de dados
    setTimeout(() => {
        const error = true // Math.random() < 0.5; // Simula erro aleatório

        if (error) {
            funcaoCallbackDoErro(new Error('Usuário ou senha inválidos!'));
            return;
        }

        console.log(`Usuário logado com sucesso!`);
        funcaoCallbackSeDerCerto({ email });
    }, 3000);
}

const getUserVideos = (onSuccess) => {
    // Simula uma chamada assíncrona para buscar vídeos do usuário no banco de dados
    setTimeout(() => {
        onSuccess(['video1', 'video2', 'video3']);
    }, 2000);
}

const user = loginUser('test@test.com', 'minhaSenha123', (user) => {
    console.log(user);

    getUserVideos((videos) => {
        console.log('Vídeos do usuário:', videos);
    });
}, (error) => {
    console.error(error.message);
});
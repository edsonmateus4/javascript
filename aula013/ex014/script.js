function carregar(){
var msg = window.document.getElementById('msg')
var img = window.document.getElementById('imagem')
var data = new Date()
var hora = data.getHours()
msg.innerHTML = `Agora são ${hora} horas.`
}

if (hora < 12) {
        img.src = 'imagens/manha.360.png';
}   
    else if (hora <18){
        img.src = 'imagens/tarde360.png';
    }
    else {
        img.src = 'imagens/noite360.png'
    }
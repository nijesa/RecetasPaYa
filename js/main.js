let tiempoLimite = 10;
window.onload=init;

function init(){
    setInterval(cargando,1000);
}
function cargando(){
    console.log(tiempoLimite);
    tiempoLimite--;
    if(--tiempoLimite==0){
        location.href="home.html";
    }
}
//contador con JS
//
const contador = {
  valor: 0,
  elemento: document.getElementById('contador'),
  incrementar: function () {
    this.actualizar(1);
  },
  decrementar: function () {
    if(this.valor === 0){
      alert("No se permiten números negativos");
      return;
    }
    this.actualizar(-1);
  },
  actualizar: function (cambio) {
    this.valor += cambio;
    this.elemento.textContent = this.valor;
    this.elemento.style.color = this.valor >= 10 ? 'red' : 'blue';
  },
  reiniciar: function () {
    this.valor = 0;
    this.actualizar(0);
  }

};
document.getElementById('btnIncrementar').addEventListener('click', () => contador.incrementar());
document.getElementById('btnDecrementar').addEventListener('click', () => contador.decrementar());
document.getElementById('btnReiniciar').addEventListener('click', () => contador.reiniciar());
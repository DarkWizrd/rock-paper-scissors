document.addEventListener('DOMContentLoaded', () => {
  function getComputerChoice() {
    let eleccion = Math.floor(Math.random() * 3);
    eleccion += 1;
    return eleccion
  }
  function getHumanChoice() {
    let numero = parseInt(prompt('Ingresa un numero: piedra (1), papel (2), tijera (3)'))
    if (numero > 0 && numero < 4) {
      return numero
    } else {
      return getHumanChoice()
    }

  }


  function playRound(human, computer) {
    let mensaje
    /*  PIEDRA 1 
        PAPEL 2
        TIJERA 3
    */

    if ((human === 1 && computer === 3) || (human === 2 && computer === 1) || (human === 3 && computer === 2)) {
      mensaje = "GANASTE"
    } else if (human === computer) {
      mensaje = "EMPATE"
    } else {
      mensaje = "PERDISTE"
    }
    return mensaje
  }
  /* ****************************************************************************************************************** */
  let humanScore = 0, computerScore = 0
  for (let i = 0; i < 5; i++) {
    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();
    let mensaje = playRound(humanSelection, computerSelection)
    alert(mensaje)

    if (mensaje == "GANASTE") {
      humanScore += 1
    } else {
      computerScore += 1
    }
  }
  mensaje = "RONDAS GANDAS: " + humanScore + "\nRONDAS PERDIDAS: " + computerScore
  if (humanScore == computerScore) {
    mensaje += "\nEMPATE"
  } else if (humanScore > computerScore) {
    mensaje += "\nGANASTE"
  } else {
    mensaje += "\nPERDISTE"
  }
  alert(mensaje)


  /* piedra 0, papel 1, tijera 2 */

});
function showValues() {
    const ism = document.querySelector('.inp1').value;
    const familya = document.querySelector('.inp2').value;
    const tel = document.querySelector('.inp3').value;
    const email = document.querySelector('.inp4').value;

    alert(
      "Ism: " + ism + "\n" +
      "Familya: " + familya + "\n" +
      "Telefon: " + tel + "\n" +
      "Email: " + email
    );
  }
function verif() {
  n = document.getElementById("n").value;
  p = document.getElementById("p").value;
  an = document.getElementById("an").value;
  age = document.getElementById("age").value;
  s1 = document.getElementById("s1").checked;
  s2 = document.getElementById("s2").checked;
  ec = document.getElementById("ec").selectedIndex;
  cn = document.getElementById("cn").value;
  adr = document.getElementById("adr").value;
  ar = document.getElementById("ar").checked;
  fr = document.getElementById("fr").checked;
  ang = document.getElementById("ang").checked;
  au = document.getElementById("au").checked;
  log = document.getElementById("log").value;
  mtp = document.getElementById("mtp").value;
  cnf = document.getElementById("cnf").value;
  if (n == "" || p == "") {
    alert("nom et prenom sont des champs obligatoires");
    return false;
  }
  if (alpha(n) == false || alpha(p) == false) {
    alert("nom ou prenom invalide");
    return false;
  }
  if (an <= 0 || chiffre(an) == false) {
    alert("annee incorect");
    return false;
  }
  if (s1 == false && s2 == false) {
    alert("choix obligatoire d'un sexe");
    return false;
  }
  if (ec == 0) {
    alert("choix obligatoire d'un etat civil");
    return false;
  }
  if (adr == "" || adr.indexOf("@") == -1 || adr.indexOf(".") == -1) {
    alert("email invalide");
    return false;
  }
  function chiffre(ch) {
    for (i = 0; i < ch.length; i++) {
      if (!(ch[i] >= "0" && ch[i] <= "9")) {
        return false;
      }
    }
    return true;
  }
}

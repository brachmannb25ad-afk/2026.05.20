function fv1() {
    // 1. hozz létre egy tombot
    var tomb = [];
    var jegyek = document.getElementById("jegyek");

    // 2. tolsd fel a tombot véletlen számmal
    for (var i = 0; i < 7; i++) {
        tomb[i] = Math.ceil(Math.random() * 5);
    }

    // 3. ird ki a tomb elemeit
    for (var i = 0; i < tomb.length; i++) {
        //document.write(tomb[i] + "<br>");
        jegyek.innerHTML = jegyek.innerHTML + tomb[i] + ", ";
    }

    // Összegzés
    var osszeg = 0;
    for (var i = 0; i < tomb.length; i++) {
        osszeg = osszeg + tomb[i];
    }
    var osszegElem = document.getElementById("osszeg");
    osszegElem.innerHTML = osszeg;

    //document.write("A jegyek összege: " + osszeg + "<br>");

    // Átlagszámitás
    //var atlag = osszeg / tomb.length;
    //var atlagElem = document.getElementById("atlag");
    //atlagElem.innerHTML = atlag;
    document.getElementById("atlag").innerHTML = osszeg / tomb.length;
}



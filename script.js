let wykonajUkrycie = true;
let wykonajPokazanie = true;
let zliczaniePytan = 1;
let sumujWynik = 0;
let ostatniePytanie = 0;
let pakiet;

const wynik = document.createElement("h1");

const header = document.getElementById("header");

const pytania = [
    {
            "numer": "1",
            "tresc": "Która litera jest pierwsza w alfabecie",
            "odpowiedzi": [
                "k",
                "l",
                "j",
                "h"
            ],
            "poprawna": 3
    },
    {
            "numer": "2",
            "tresc": "Stolica Sri Lanki",
            "odpowiedzi": [
                "Bandar Seri Begawan",
                "Sri Dźajawardanapura Kotte",
                "Wientian",
                "Phnom Penh"
            ],
            "poprawna": 1
    },
    {
            "numer": "3",
            "tresc": "Który z krajów ma największe PKB na osobę",
            "odpowiedzi": [
                "Katar",
                "Bahrajn",
                "Arabia Saudyjska",
                "Oman"
            ],
            "poprawna": 0
    },
    {
            "numer": "4",
            "tresc": "Przez ile pokoleń trwał romantyzm w muzyce?",
            "odpowiedzi": [
                "1",
                "2",
                "3",
                "4"
            ],
            "poprawna": 3
    },
    {
            "numer": "5",
            "tresc": "Co robi polecenie kill w terminalu linuks",
            "odpowiedzi": [
                "zabija urzytkownika",
                "usuwa proces",
                "odinstalowywuje system",
                "wyłącza program"
            ],
            "poprawna": 1
    },
    {
            "numer": "6",
            "tresc": "Data bitwy pod płowcami",
            "odpowiedzi": [
                "1410",
                "1622",
                "1331",
                "1535"
            ],
            "poprawna": 2
    },
    {
            "numer": "7",
            "tresc": "Co nie jest maszyną prostą?",
            "odpowiedzi": [
                "klin",
                "równia pochyła",
                "dźwignia",
                "młotek"
            ],
            "poprawna": 3
    },
    {
            "numer": "8",
            "tresc": "W którym roku będzie można powiedzieć, że III RP trwała ponad dwa razy dłużej, niż II RP ",
            "odpowiedzi": [
                "2039",
                "2029",
                "2031",
                "2041"
            ],
            "poprawna": 2  
    },
    {
            "numer": "9",
            "tresc": "Który szachista pozostawał najdłużej mistrzem świata",
            "odpowiedzi": [
                "Alekhine",
                "Lasker",
                "Kasparov",
                "Carlsen"
            ],
            "poprawna": 1
    },
    {
            "numer": "10",
            "tresc": "Strategia czasu rzeczywistego to",
            "odpowiedzi": [
                "RTS",
                "FPS",
                "UPS",
                "GPS"
            ],
            "poprawna": 0
    }
];

for (ostatniePytanie;ostatniePytanie < pytania.length; ostatniePytanie++){
    pakiet = pytania[ostatniePytanie];
    let name = nazwa(ostatniePytanie);    
    let {numer, tresc, odpowiedzi, poprawna} = pakiet;

    formularzPytania = document.createElement("div");
    formularzPytania.id = name;
    numerP = document.createElement("h1");
    numerP.innerText = numer;
    trescP = document.createElement("h2");
    trescP.innerText = tresc;

    odpowiedzA = document.createElement("button");
    odpowiedzA.innerText = odpowiedzi[0];
    odpowiedzA.onclick = () => odpowiedz(0, poprawna, ostatniePytanie, name);

    odpowiedzB = document.createElement("button");
    odpowiedzB.innerText = odpowiedzi[1];
    odpowiedzB.onclick = () => odpowiedz(1, poprawna, ostatniePytanie, name);

    odpowiedzC = document.createElement("button");
    odpowiedzC.innerText = odpowiedzi[2];
    odpowiedzC.onclick = () => odpowiedz(2, poprawna, ostatniePytanie, name);

    odpowiedzD = document.createElement("button");
    odpowiedzD.innerText = odpowiedzi[3];
    odpowiedzD.onclick = () => odpowiedz(3, poprawna, ostatniePytanie, name);

    formularzPytania.appendChild(numerP);
    formularzPytania.appendChild(trescP);
    formularzPytania.appendChild(odpowiedzA);
    formularzPytania.appendChild(odpowiedzB);
    formularzPytania.appendChild(odpowiedzC);
    formularzPytania.appendChild(odpowiedzD);


    const nieZ = document.createElement("p");
    nieZ.innerText = "Nie zaznaczyłeś szanowny użytkowniku";
    nieZ.style.backgroundColor = "rgba(0, 0, 255, 0.149)";
    nieZ.style.color = "rgb(0, 0, 255)";
    nieZ.style.display = "none";
    formularzPytania.appendChild(nieZ);

    document.querySelector("main").appendChild(formularzPytania);
    console.log(poprawna);
}

odsylacz = document.createElement("button");
odsylacz.innerText = "Zobacz swój wynik";
odsylacz.onclick = zakoncz;
odsylacz.id = "odsylacz";
document.querySelector("main").appendChild(odsylacz);

function odpowiedz(literka, poprawna, numer, slownieNumer){    

    const blok = document.querySelector('#' + slownieNumer);
    blok.querySelector("p").remove();
    blok.style.display = "none";

    const btnWBlok = blok.querySelectorAll("button");
    const zobOdp = document.createElement("p");
    zobOdp.innerText = "Poprawna odpowiedź to: " + nazwa(poprawna + 1);

    if (literka == poprawna){
        sumujWynik++; 
        blok.classList.add("popr");  
        zobOdp.classList.add("popr");       
    }
    else {
        blok.classList.add("blad");
        zobOdp.classList.add("blad");
    }

    blok.appendChild(zobOdp);
    btnWBlok.forEach(btn => {btn.disabled = true;});

    if (zliczaniePytan == pytania.length){
        zakoncz();
    }
    zliczaniePytan++;
    } 

    const odp = document.createElement("button");
    odp.innerText = "Zobacz odpowiedzi.";
    odp.onclick = odpShow;  
    const powtorz = document.createElement("button");
    powtorz.innerText = "Powtórz test.";
    powtorz.onclick = powt;  

    function zakoncz(){

    odpHide();

    wynik.style.color = "blue";
    wynik.innerText = "Twój wynik: " + sumujWynik + "/" + pytania.length;
    document.querySelector("main").appendChild(wynik);

    header.innerText = "Test rozwiązany!";
    document.getElementById("odsylacz").style.display = "none";

    document.querySelector("main").appendChild(odp);
    document.querySelector("main").appendChild(powtorz);
    }

    function nazwa(id){
    switch(id) {
        case 0:
            id = "zero";
            break;
        case 1:
            id = "jeden";
            break;
        case 2:
            id = "dwa";
            break;
        case 3:
            id = "trzy";
            break;    
        case 4:
            id = "cztery";
            break;
        case 5:
            id = "piec";
            break; 
        case 6:
            id = "szesc";
            break;
        case 7:
            id = "siedem";
            break; 
        case 8:
            id = "osiem";
            break;   
        case 9:
            id = "dziewiec";
            break; 
        default:
            id = "dziesiec";
            break;             
    }
    return id; 
    }

    function odpShow(){
    if (wykonajPokazanie){    
        let elementy = document.querySelector("main").querySelectorAll("div")
        elementy.forEach(btn => {btn.style.display = "block"; btn.querySelector("p").style.display = "block";});
        odp.style.display = false;   
    }
    }

    function odpHide(){
    if (wykonajUkrycie){    
        let elementy = document.querySelector("main").querySelectorAll("div")
        elementy.forEach(el => {el.style.display = "none";});
        wykonajUkrycie = false;
    }
    }

    function powt(){
        location.reload();
    }
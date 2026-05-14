const ek = document.getElementById("gameCanvas");
const k = ek.getContext("2d");
let misket, halat, imlec, sonuc, bloklar, tuzaklar, cikis;

function oyunuBaslat() {
    misket = { x: 60, y: 60, yatayHiz: 0, dikeyHiz: 0, yercekimi: 0.20, surtunme: 0.98, r: 11 }; 
    //surtunmeyı ve yercekımını koydum cunku top daha gercekcı dursun ıstedım
    halat = { aktif: false, x: 0, y: 0 };
    imlec = { x: 0, y: 0 };
    sonuc = "oyun";
    tuzaklar = [];
    for(let a=0; a<5; a++) 
        {
        tuzaklar.push({
            x: 100 + Math.random() * 600,
            y: 100 + Math.random() * 400,
            r: 16
        });
    }
    bloklar = [];
    for(let a=0; a<6; a++) 
        {
        bloklar.push({
            y: 150 + Math.random() * 300,
            x: 200 + Math.random() * 400,
            
            genislik: 90,
            yukseklik: 20
        });
    }
    cikis = { x: 720, y: 520, genislik: 70, yukseklik: 70 };
}
// kontrol yapma kısmı
ek.addEventListener("mousedown", (e) => { 
    if(sonuc === "oyun") {
        halat.aktif = true; 
        halat.x = imlec.x; 
        halat.y = imlec.y; 
    } else {
        oyunBaslat();
    }
});
window.addEventListener("mouseup", () => halat.aktif = false);
// tıklamayı bırakınca kanca iptal
ek.addEventListener("mousemove", (e) => {
    const alan = ek.getBoundingClientRect();
    imlec.x = e.clientX - alan.left;
    imlec.y = e.clientY - alan.top;
    // farenin yeri
});
window.addEventListener("keydown", (e) => {
    if (sonuc !== "oyun" && (e.key === "r" || e.key === "R")) {
        location.reload();
    }
});

function guncelle() {
    if (sonuc !== "oyun") return;
//bu kısımın matematiğini gemini yapay zekadan öğrendim.
    if (halat.aktif) {
        let dYatay = halat.x - misket.x;
        let dDikey = halat.y - misket.y;
        let mesafe = Math.sqrt(dYatay * dYatay + dDikey * dDikey); //dYatay gulle ıle farenın x mesafesi, digerı de y mesafesı
        misket.yatayHiz += (dYatay / mesafe) * 0.80; //güllenın hızı
        misket.dikeyHiz += (dDikey / mesafe) * 0.80;
    } else {
        misket.dikeyHiz += misket.yercekimi;
    }

    // surtunme gulleyi yavaslatıyor
    misket.yatayHiz *= misket.surtunme;
    misket.x += misket.yatayHiz;

    misket.dikeyHiz *= misket.surtunme;
    misket.y += misket.dikeyHiz;

for (let i = 0; i < tuzaklar.length; i++) {
    let bombalar = tuzaklar[i]; 
    
    let dYatay = misket.x - bombalar.x;
    let dDikey = misket.y - bombalar.y;
    
    let aradakiMesafe = Math.sqrt(dYatay * dYatay + dDikey * dDikey);
    if (aradakiMesafe < misket.r + bombalar.r) {
        sonuc = "oyunu kaybettin";
        console.log("Bombaya çarptın");
        break;
    }
}

    bloklar.forEach(e => {
         //bu kısımın matematiğini gemini yapay zekadan öğrendim.
        if (misket.x + misket.r > e.x && misket.x - misket.r < e.x + e.genislik &&
            misket.y + misket.r > e.y && misket.y - misket.r < e.y + e.yukseklik) 
            {
            if (Math.abs(misket.yatayHiz) > Math.abs(misket.dikeyHiz)) {
                misket.yatayHiz *= -0.85;
                misket.x += misket.yatayHiz * 2;
            } else 
                {
                misket.dikeyHiz *= -0.85;
                misket.y += misket.dikeyHiz * 2;
            }

        }
    });
    if (misket.x > cikis.x){
        if (misket.y > cikis.y)
            sonuc = "oyunu kazandin";
        }

    if (misket.y > ek.height || misket.x > ek.width)
         {
        sonuc = "oyunu kaybettin";
    }
    if(misket.y < 0 || misket.x < 0 )
        sonuc = "oyunu kaybettin";

}


function ciz() {
    k.clearRect(0, 0, ek.width, ek.height);
    k.fillStyle = "#100400ff";

    k.fillRect(0, 0, ek.width, ek.height);
    if (halat.aktif)  {
        k.beginPath();
        k.strokeStyle = "#daf5a5ff";
        k.moveTo(misket.x, misket.y);
        k.lineTo(halat.x, halat.y);
        k.stroke();
    }

    k.fillStyle = "#320e7bff";

    bloklar.forEach(e => { 
        k.fillRect(e.x, e.y, e.genislik, e.yukseklik); 
    });

    k.fillStyle = "#ff1900ff";
    tuzaklar.forEach(b => 
        {
        k.beginPath();
        k.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        k.fill();
    });

    k.fillStyle = "#03ff03ff";
    k.fillRect(cikis.x, cikis.y, cikis.genislik, cikis.yukseklik);



    k.beginPath();
    k.arc(misket.x, misket.y, misket.r, 0, Math.PI * 2);
    k.fillStyle = "#3498db";
    k.fill();


    if (sonuc !== "oyun") {
    k.fillStyle = "rgba(0, 0, 0, 0.7)"; 
    k.fillRect(0, 0, ek.width, ek.height);
    k.fillStyle = "white"; 
    k.font = "bold 40px Arial";
    k.textAlign = "center";
    let mesaj = ""; 
    if (sonuc === "oyunu kazandin") {
        mesaj = "bolum gecıldı";
    } else {
        mesaj = "basaramadın";
    }
    k.fillText(mesaj, ek.width / 2, ek.height / 2);
    k.font = "20px Arial";
    k.fillText("Yeniden başlamak için R tuşuna bas", ek.width/2, ek.height/2 + 50);
}
    guncelle();
    requestAnimationFrame(ciz);
}
oyunuBaslat();
ciz();
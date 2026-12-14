// [Görev 1] Nesnedeki tüm string değerleri trimler
function nesneyiTrimle(obj) {
  const sonuc = {}
  for (const anahtar in obj) {
    sonuc[anahtar] = obj[anahtar].trim()
  }
  return sonuc
}

// [Görev 2] Sadece verilen propu trimler
function verileniTrimle(obj, prop) {
  return { ...obj, [prop]: obj[prop].trim() }
}

// [Görev 3] En büyük tamsayıyı bulur
function enBuyukTamsayiyiBul(tamsayilar) {
  return Math.max(...tamsayilar.map(item => item.tamsayi))
}

// [Görev 4] Sıfıra doğru sayan sayaç
function Sayici(ilkSayi) {
  this.sayi = ilkSayi

  this.asagiSay = () => {
    return this.sayi > 0 ? this.sayi-- : 0
  }
}

// [Görev 5] Mevsimleri sırayla döndürür
function Mevsimler() {
  this.mevsimler = ['yaz', 'sonbahar', 'kış', 'ilkbahar']
  this.sira = 0

  this.sonraki = () => {
    const mevsim = this.mevsimler[this.sira % this.mevsimler.length]
    this.sira++
    return mevsim
  }
}

// [Görev 6] Araba
function Araba(isim, depoBenzin, kml) {
  this.odometer = 0
  this.depo = depoBenzin
  this.isim = isim
  this.depoKapasitesi = depoBenzin
  this.kml = kml

  this.sur = (gidilecekyol) => {
    const gidilebilecekYol = Math.min(gidilecekyol, this.depo * this.kml)
    this.odometer += gidilebilecekYol
    this.depo -= gidilebilecekYol / this.kml
    return this.odometer
  }

  this.benzinal = (litre) => {
    this.depo = Math.min(this.depo + litre, this.depoKapasitesi)
    return this.depo * this.kml
  }
}

// [Görev 7] Sayının çift olup olmadığını asenkron çözümler
function asenkronCiftSayi(sayi) {
  return Promise.resolve(sayi % 2 === 0)
}

module.exports = {
  nesneyiTrimle,
  verileniTrimle,
  enBuyukTamsayiyiBul,
  asenkronCiftSayi,
  Sayici,
  Mevsimler,
  Araba,
}
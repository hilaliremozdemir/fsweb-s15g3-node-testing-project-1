const utils = require('./index')

describe('[Görev 1] nesneyiTrimle', () => {
  test('[1] propları trimlenmiş bir nesne döndürüyor', () => {
    const input = { foo: '  foo ', bar: 'bar ', baz: ' baz' }
    const expected = { foo: 'foo', bar: 'bar', baz: 'baz' }
    expect(utils.nesneyiTrimle(input)).toEqual(expected)
  })
})

describe('[Görev 2] verileniTrimle', () => {
  test('[3] verilen propu trimliyor', () => {
    const actual = utils.verileniTrimle({ isim: '  jane  ' }, 'isim')
    expect(actual.isim).toBe('jane')
  })
  test('[4] verilen dışındaki proplar trimlenmeden döndürülüyor', () => {
    const actual = utils.verileniTrimle({ isim: '  jane  ', yas: ' 34 ' }, 'isim')
    expect(actual.yas).toBe(' 34 ')
  })
})

describe('[Görev 3] enBuyukTamsayiyiBul', () => {
  test('[5] bir dizi nesne içindeki en büyük tamsayiyi döndürüyor', () => {
    const input = [{ tamsayi: 1 }, { tamsayi: 3 }, { tamsayi: 2 }]
    expect(utils.enBuyukTamsayiyiBul(input)).toBe(3)
  })
})

describe('[Görev 4] Sayici', () => {
  let sayici
  beforeEach(() => {
    sayici = new utils.Sayici(3)
  })
  test('[6] ilk çağırılışta başlangıç sayısını döndürüyor', () => {
    expect(sayici.asagiSay()).toBe(3)
  })
  test('[7] ikinci çağırılışta başlangıç eksi 1 döndürüyor', () => {
    sayici.asagiSay()
    expect(sayici.asagiSay()).toBe(2)
  })
  test('[8] sıfıra ulaşır ama daha aşağı saymaz', () => {
    sayici.asagiSay()
    sayici.asagiSay()
    sayici.asagiSay()
    expect(sayici.asagiSay()).toBe(0)
    expect(sayici.asagiSay()).toBe(0)
  })
})

describe('[Görev 5] Mevsimler', () => {
  let mevsimler
  beforeEach(() => {
    mevsimler = new utils.Mevsimler()
  })
  const kacinciCagri = (sayi) => {
    let sonuc
    for (let i = 0; i < sayi; i++) {
      sonuc = mevsimler.sonraki()
    }
    return sonuc
  }
  test('[9] ilk çağırılışta "yaz" döndürüyor', () => {
    expect(kacinciCagri(1)).toBe('yaz')
  })
  test('[10] ikinci çağırılışta "sonbahar" döndürüyor', () => {
    expect(kacinciCagri(2)).toBe('sonbahar')
  })
  test('[11] üçüncü çağırılışta "kış" döndürüyor', () => {
    expect(kacinciCagri(3)).toBe('kış')
  })
  test('[12] dördüncü çağırılışta "ilkbahar" döndürüyor', () => {
    expect(kacinciCagri(4)).toBe('ilkbahar')
  })
  test('[13] beşinci çağırılışta "yaz" döndürüyor', () => {
    expect(kacinciCagri(5)).toBe('yaz')
  })
  test('[14] kırkıncı çağırılışta "ilkbahar" döndürüyor', () => {
    expect(kacinciCagri(40)).toBe('ilkbahar')
  })
})

describe('[Görev 6] Araba', () => {
  let focus
  beforeEach(() => {
    focus = new utils.Araba('focus', 20, 30)
  })
  test('[15] arabayı sürünce güncellenmiş odometer döndürüyor', () => {
    expect(focus.sur(100)).toBe(100)
    expect(focus.sur(100)).toBe(200)
  })
  test('[16] arabayı sürmek benzin tüketiyor', () => {
    focus.sur(300)
    expect(focus.depo).toBe(10)
  })
  test('[17] benzin almak arabayı sürmeye izin veriyor', () => {
    focus.sur(600)
    expect(focus.sur(1)).toBe(600)
    focus.benzinal(10)
    expect(focus.sur(100)).toBe(700)
  })
  test('[18] dolu depoya benzin almak etki etmiyor', () => {
    expect(focus.benzinal(99)).toBe(600)
  })
})

describe('[Görev 7] asenkronCiftSayi', () => {
  test('[19] çift sayı verilirse true çözümlüyor', async () => {
    await expect(utils.asenkronCiftSayi(2)).resolves.toBe(true)
  })
  test('[20] tek sayı verilirse false çözümlüyor', async () => {
    await expect(utils.asenkronCiftSayi(3)).resolves.toBe(false)
  })
})
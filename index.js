function carSimulator(marka, model, kilometre, fiyat) {
    const car = {
        marka: marka,
        model: model,
        kilometre: kilometre,
        fiyat: fiyat,
        depo: 50,
        getPrice() {
            return `Arabanın güncel piyasa değeri ${this.fiyat} TL'dir.`;
        },
        refuel(eklenecekYakitMiktari) {
            const yeniDepo = this.depo + eklenecekYakitMiktari;
            if (yeniDepo <= 100) {
                this.depo = yeniDepo;
                return `Depo %${this.depo} doludur.`;
            } else {
                this.depo = 100;
                return `Depo %${this.depo} doludur.`;
            }
        },
        drive(gidilecekKilometre) {
            this.kilometre += gidilecekKilometre;
            const katSayi = Math.floor(gidilecekKilometre / 100);
            this.depo -= katSayi * 5;
            this.fiyat -= katSayi * 50;
            if (this.depo < 0) {
                this.depo = 0;
            }
            return `Araba'nın güncel kilometresi ${this.kilometre}`;
        },
    };

    return car;
}
module.exports = carSimulator;

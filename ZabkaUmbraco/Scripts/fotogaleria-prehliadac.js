$(document).ready(function () {
    var prehliadac = $('#fotogaleriaPrehliadac');
    var zoznamSlidera = $('#fotogaleriaSlider');
    var pocitadlo = $('.fotogaleria-prehliadac-pocitadlo');
    var objektSlidera = null;
    var zoznamJeNaplneny = false;

    // Koľko fotiek na každú stranu od aktuálnej sa načíta vopred (1 = len priami susedia)
    var polomerOkolia = 1;

    // Zobrazí poradie aktuálnej fotky, napríklad "3 / 20"
    function aktualizujPocitadlo(slider) {
        pocitadlo.text(slider.getCurrentSlideCount() + ' / ' + slider.getTotalSlideCount());
    }

    // Načíta veľkú verziu fotky na danom poradí (ak sa to ešte nestalo)
    function nacitajFotku(poradie) {
        if (poradie < 0) {
            return;
        }
        var obrazok = zoznamSlidera.find('img').eq(poradie);
        if (obrazok.length > 0 && !obrazok.attr('src')) {
            obrazok.attr('src', obrazok.attr('data-adresa'));
        }
    }

    // Načíta aktuálnu fotku a jej susedov podľa nastaveného polomeru
    function nacitajOkolie(poradie) {
        for (var posun = -polomerOkolia; posun <= polomerOkolia; posun++) {
            nacitajFotku(poradie + posun);
        }
    }

    // Naplní zoznam prázdnymi obrázkami len pri prvom otvorení
    function naplnZoznam() {
        if (zoznamJeNaplneny) {
            return;
        }
        $('.fotogaleria-foto-odkaz').each(function () {
            var adresaVelkejVerzie = $(this).attr('data-velka');
            var popisFotky = $(this).find('img').attr('alt');
            var obrazok = $('<img>').attr({ 'data-adresa': adresaVelkejVerzie, alt: popisFotky });
            zoznamSlidera.append($('<li>').append(obrazok));
        });
        zoznamJeNaplneny = true;
    }

    // Spustí slider na kliknutej fotke
    function otvorPrehliadac(poradie) {
        naplnZoznam();
        nacitajOkolie(poradie);

        prehliadac.fadeIn(150);
        $('body').addClass('fotogaleria-bez-skrolovania');

        objektSlidera = $('#fotogaleriaSlider').lightSlider({
            item: 1,
            loop: false,
            slideMargin: 0,
            pager: false,
            controls: true,
            keyPress: true,
            enableTouch: true,
            enableDrag: true,
            speed: 300,
            prevHtml: '<i class="fa-solid fa-arrow-left"></i>',
            nextHtml: '<i class="fa-solid fa-arrow-right"></i>',
            onSliderLoad: function (slider) {
                // Skok na kliknutú fotku bez animácie, aby slider neprelietaval od prvej
                var obal = slider.parent();
                obal.css('transition-duration', '0ms');
                slider.goToSlide(poradie);
                setTimeout(function () {
                    obal.css('transition-duration', '300ms');
                }, 60);
                aktualizujPocitadlo(slider);
            },
            onAfterSlide: function (slider) {
                aktualizujPocitadlo(slider);
                nacitajOkolie(slider.getCurrentSlideCount() - 1);
            }
        });
    }

    // Zničí slider a skryje prehliadač. Zoznam fotiek sa nemaže, načítané fotky ostanú
    function zatvorPrehliadac() {
        if (objektSlidera !== null) {
            objektSlidera.destroy();
            objektSlidera = null;
        }
        prehliadac.fadeOut(150);
        $('body').removeClass('fotogaleria-bez-skrolovania');
    }

    // Kliknutie na fotku v mriežke
    $('.fotogaleria-foto-odkaz').on('click', function (udalost) {
        udalost.preventDefault();
        otvorPrehliadac($('.fotogaleria-foto-odkaz').index(this));
    });

    // Zatvorenie tlačidlom a klávesom Esc
    $('.fotogaleria-prehliadac-zavriet').on('click', zatvorPrehliadac);
    $(document).on('keyup', function (udalost) {
        if (udalost.which === 27 && objektSlidera !== null) {
            zatvorPrehliadac();
        }
    });
});
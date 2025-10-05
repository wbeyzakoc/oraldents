$(function () {
    var $colors = $('.color'),
        $tooth = $('.teeth2 span'),
        $current = $('#currentColor'),
        $base = '#f9e69a';

    // Sayfa yüklendiğinde dişleri ve kutucuğu başlangıç rengiyle doldur
    $(window).on('load', function () {
        $tooth.add($current).css('background-color', $base);
        $current.data('current', $base);
    });

    // Renk kutucuklarını arkaplan renkleriyle doldur
    $('.color-preview').each(function () {
        $(this).css('background-color', $(this).data('pair'));
    });

    // Renk seçildiğinde tüm dişleri boyar
    $colors.click(function () {
        var $color = $(this).data('code');

        $tooth.css('background-color', $color); // tüm dişler
        $current.css('background-color', $color);
        $current.data('current', $color);

        $colors.removeAttr("disabled");
        $(this).attr('disabled', 'disabled');
    });

    // Dişlere tek tek tıklama işlevini kaldırabilirsiniz
    // $current.click ve $toothLink.click artık gerekli değil
});

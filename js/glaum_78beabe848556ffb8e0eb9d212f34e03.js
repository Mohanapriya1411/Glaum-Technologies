$(document).ready(function (e) {
    page = "";
    docurl = document.URL;
    pos1 = docurl.lastIndexOf('/') + 1;
    pos2 = docurl.indexOf('.php');
    if (pos2 >= 0) {
        page = docurl.substring(pos1, pos2);
    }
    console.log(page);
    $('.headerrmenu a').removeClass('headerrmenu_active');
    $('.headerrmenu a').each(function (index, element) {
        console.log($(this).attr('id'));
        console.log($(this));
        if (page == "" && $(this).attr('id') == "index") {
            $(this).addClass('headerrmenu_active');
        } else if ($(this).attr('id') == page) {
            $(this).addClass('headerrmenu_active');
        }
    });
    $('.footermenu a').removeClass('footermenu_active');
    $('.footermenu a').each(function (index, element) {
        console.log($(this).attr('id'));
        console.log($(this));
        if (page == "" && $(this).attr('id') == "index") {
            $(this).addClass('footermenu_active');
        } else if ($(this).attr('id') == page) {
            $(this).addClass('footermenu_active');
        }
    });
    $('.banner').slick({dots: true, infinite: true, speed: 500, slidesToShow: 1, slidesToScroll: 1, variableWidth: false, autoplay: true, autoplaySpeed: 5000});
    $('.testimony_slide').slick({dots: true, infinite: true, arrows: false, speed: 500, slidesToShow: 1, slidesToScroll: 1, variableWidth: false, autoplay: true, autoplaySpeed: 5000});
    $('.feature_slide').slick({dots: false, infinite: false, speed: 500, slidesToShow: 2, slidesToScroll: 1, variableWidth: false, autoplay: true, autoplaySpeed: 5000, responsive: [{breakpoint: 700, settings: {slidesToShow: 1, slidesToScroll: 1, infinite: true, dots: false}}, ]});
    $('.portfolio_scroll').slick({dots: false, infinite: true, speed: 500, slidesToShow: 4, slidesToScroll: 1, variableWidth: false, autoplay: true, autoplaySpeed: 5000, responsive: [{breakpoint: 700, settings: {slidesToShow: 1, slidesToScroll: 1, infinite: true, dots: false}}, ]});
    var win_height_padded = $(window).height() * 1.1;
    var time = 500;
    var rtime = 500;
    $(window).on('scroll', function () {
        var scrolled = $(this).scrollTop();
        var offsetTop = $('#pattern_bar').offset().top;
        console.log((scrolled + win_height_padded), (offsetTop));
        if (offsetTop > 100) {
            $('#header').addClass('small');
        } else {
            $('#header').removeClass('small');
        }
    });
    $('.fancybox-thumbs').fancybox({prevEffect: 'none', nextEffect: 'none', nextClick: true, helpers: {thumbs: {width: 50, height: 50}}});
    $('.buy_product').on('click', function (e) {
        e.preventDefault();
        var product = $(this).data('product');
        var type = $(this).data('type');
        if (type == 'demo') {
            $('#modal_title').html("Requesting Demo for: " + product);
            $('#header_modal').removeClass('orange_header');
            $('#header_modal').removeClass('blue_header');
            $('#header_modal').addClass('blue_header');
        } else {
            $('#modal_title').html("Purchase Form: " + product);
            $('#header_modal').removeClass('orange_header');
            $('#header_modal').removeClass('blue_header');
            $('#header_modal').addClass('orange_header');
        }
        $('#buy_dialog').modal();
    });
    resizebanner();
    $(window).resize(function () {
        resizebanner();
    });
    $(window).scroll(function () {
        var hT = $('#content').offset().top, hH = $('#content').outerHeight(), wH = $(window).height(), wS = $(this).scrollTop();
        if (wS > (hT + hH - wH)) {
            $('.trueUpTriggerEvent').addClass('animated bounceIn');
            $('.techliteTriggerEvent').addClass('animated bounceIn');
            $('.billingPosTriggerEvent').addClass('animated bounceIn');
        }
        var welcomeContentHieght = $('#welcomeContent').offset().top, wcOutherHight = $('#welcomeContent').outerHeight();
        if (wS > (welcomeContentHieght + wcOutherHight - wH)) {
            $('.welcome').addClass('animated slideInRight');
        }
        var welcomeContentHieght = $('#ourServicesContent').offset().top, wcOutherHight = $('#ourServicesContent').outerHeight();
        if (wS > (welcomeContentHieght + wcOutherHight - wH)) {
            $('.productTriggerEvent').addClass('animated slideInLeft');
            $('.designingTriggerEvent').addClass('animated slideInDown');
            $('.seoTriggerEvent').addClass('animated slideInUp');
            $('.hostingTriggerEvent').addClass('animated slideInRight');
        }
    });
});
function resizebanner() {
    var bannerW = $('.banner').width();
    var bannerH = $('.banner').height();
    console.log(bannerW, bannerH);
    if (bannerW >= bannerH) {
        $('.banner_slide').find('img').css({'width': '100%', 'height': 'auto', 'margin-left': '0'});
    } else {
        $('.banner_slide').find('img').css({'height': '100%', 'width': 'auto', 'margin-left': '-50%'});
    }
}
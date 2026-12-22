/* Main js */
(function ($) {
  "use strict";

  /*  Loader  */
  $(window).on("load", function () {
    $(".da-loader").fadeOut("slow");
  });

  /*  Aos animation on scroll  */
  AOS.init({
    once: true,
  });

  /*  Hero parallax animation on scroll  */
  if ($('.da-item-1').length > 0) {
    $(window).parallaxmouse({
      invert: true,
      range: 400,
      elms: [
        { el: $('.da-item-1'), rate: 0.1 },
        { el: $('.da-item-2'), rate: 0.4 },
        { el: $('.da-item-3'), rate: 0.7 },
        { el: $('.da-item-4'), rate: 0.2 },
        { el: $('.da-item-5'), rate: 0.3 },
        { el: $('.da-item-6'), rate: 0.25 },
        { el: $('.da-item-7'), rate: 0.19 }
      ]
    });
  }

  /*  Mobile menu sidebar JS  */
  $(".da-toggle-menu").on("click", function () {
    $(".da-mobile-menu-overlay").fadeIn();
    $(".da-mobile-menu").addClass("da-menu-open");
  });

  $(".da-mobile-menu-overlay, .da-close-menu").on("click", function () {
    $(".da-mobile-menu-overlay").fadeOut();
    $(".da-mobile-menu").removeClass("da-menu-open");
  });

  function ResponsiveMobilemsMenu() {
    var $msNav = $(".da-menu-content, .overlay-menu"),
      $msNavSubMenu = $msNav.find(".sub-menu");
    $msNavSubMenu.parent().prepend('<span class="menu-toggle"></span>');

    $msNav.on("click", "li a, .menu-toggle", function (e) {
      var $this = $(this);
      if ($this.attr("href") === "#" || $this.hasClass("menu-toggle")) {
        e.preventDefault();
        if ($this.siblings("ul:visible").length) {
          $this.parent("li").removeClass("active");
          $this.siblings("ul").slideUp();
          $this.parent("li").find("li").removeClass("active");
          $this.parent("li").find("ul:visible").slideUp();
        } else {
          $this.parent("li").addClass("active");
          $this
            .closest("li")
            .siblings("li")
            .removeClass("active")
            .find("li")
            .removeClass("active");
          $this.closest("li").siblings("li").find("ul:visible").slideUp();
          $this.siblings("ul").slideDown();
        }
      }
    });
  }

  ResponsiveMobilemsMenu();

  /*  Menu active on page url JS  */
  $(function () {
    var current = location.pathname.split('/')[2];
    $('.da-order-list a').each(function () {
      var $this = $(this);
      // if the current path is like this link, make it active
      if ($this.attr('href').indexOf(current) !== -1) {
        $this.addClass('active');
      }
    })
  })

  /*  Custom select  */
  $("select").each(function () {
    var $this = $(this),
      selectOptions = $(this).children("option").length;

    $this.addClass("hide-select");
    $this.wrap('<div class="select"></div>');
    $this.after('<div class="custom-select active"></div>');

    var $customSelect = $this.next("div.custom-select.active");
    $customSelect.text($this.children("option").eq(0).text());

    var $optionlist = $("<ul />", {
      class: "select-options",
    }).insertAfter($customSelect);

    for (var i = 0; i < selectOptions; i++) {
      $("<li />", {
        text: $this.children("option").eq(i).text(),
        rel: $this.children("option").eq(i).val(),
      }).appendTo($optionlist);
    }

    var $optionlistItems = $optionlist.children("li");

    $customSelect.on("click", function (e) {
      e.stopPropagation();
      $("div.custom-select.active")
        .not(this)
        .each(function () {
          $(this).removeClass("active").next("ul.select-options").hide();
        });
      $(this).toggleClass("active").next("ul.select-options").slideToggle();
    });

    $optionlistItems.on("click", function (e) {
      e.stopPropagation();
      $customSelect.text($(this).text()).removeClass("active");
      $this.val($(this).attr("rel"));
      $optionlist.hide();
    });

    $(document).on("click", function () {
      $customSelect.removeClass("active");
      $optionlist.hide();
    });
  });

  /*  Select product popup(Product Page) JS  */
  $(".select-all").on("click", function (e) {
    if ($(this).is(':checked')) {
      $(this).parents(".da-table").find(".product-select").attr('checked', true);
      $(this).parents(".da-table").find(".da-check").addClass("checked");
    } else {
      $(this).parents(".da-table").find(".product-select").attr('checked', false);
      $(this).parents(".da-table").find(".da-check").removeClass("checked");
    }
  });
  $(".product-select").on("click", function (e) {
    if ($(this).is(':checked')) {
      $(this).attr('checked', true);
      $(this).parents(".da-checkbox").find(".da-check").addClass("checked");
    } else {
      $(this).attr('checked', false);
      $(this).parents(".da-checkbox").find(".da-check").removeClass("checked");
    }
  });

  /*  Cart sidebar JS  */
  $(".da-cart-toggle").on("click", function (e) {
    e.preventDefault();
    $(".da-side-cart-overlay").fadeIn();
    $(".da-side-cart").addClass("da-open-cart");
  });
  $(".da-side-cart-overlay, .da-cart-close").on("click", function (e) {
    e.preventDefault();
    $(".da-side-cart-overlay").fadeOut();
    $(".da-side-cart").removeClass("da-open-cart");
  });
  $(".cart-remove-item").on("click", function (e) {
    $(this).parents(".cart-sidebar-list").remove();
    var wish_product_count = $(".cart-sidebar-list").length;
    if (wish_product_count == 0) {
      $('.da-cart-items').html('<p class="da-wishlist-msg">Your Cart is empty!</p>');
    }
  });

  /*  Category sidebar JS  */
  $(".da-category-toggle").on("click", function (e) {
    e.preventDefault();
    $(".da-category-overlay").fadeIn();
    $(".da-category-sidebar").addClass("da-open-category");
  });
  $(".da-category-overlay, .da-category-close").on("click", function (e) {
    e.preventDefault();
    $(".da-category-overlay").fadeOut();
    $(".da-category-sidebar").removeClass("da-open-category");
  });

  /*  Shop Sidebar JS  */
  $(".brand ul li").on("click", function (e) {
    $(".brand ul li").removeClass("active");
    $(this).addClass("active");
  });

  /*  Sidebar Block Toggle (Checkout & Cart page)  */
  $(document).ready(function () {
    $(".da-shop-sidebar .da-sidebar-block .da-sb-block-content,.da-shop-sidebar-2 .da-sidebar-block .da-sb-block-content, .da-blogs-leftside .da-sidebar-block .da-sb-block-content, .da-cart-rightside .da-sidebar-block .da-sb-block-content, .da-checkout-rightside .da-sidebar-block .da-sb-block-content").addClass("da-sidebar-dropdown");

    $('.da-sidebar-title').append("<div class='da-sidebar-res'><i class='ri-arrow-down-s-line'></i></div>");

    $(".da-sidebar-title .da-sidebar-res").on("click", function () {
      // alert();
      var $this = $(this).closest('.da-shop-sidebar .da-sidebar-block, .da-shop-sidebar-2 .da-sidebar-block, .da-blogs-leftside .da-sidebar-block, .da-cart-rightside .da-sidebar-block, .da-checkout-rightside .da-sidebar-wrap').find('.da-sidebar-dropdown, .da-sb-block-content');
      $this.slideToggle('slow');
    });
  });

  /*  Tools Sidebar  */
  $('.da-tools-sidebar-toggle').on("click", function () {
    $('.da-tools-sidebar').addClass("open-tools");
    $('.da-tools-sidebar-overlay').fadeIn();
    $('.da-tools-sidebar-toggle').hide();

  });
  $('.da-tools-sidebar-overlay, .close-tools').on("click", function () {
    $('.da-tools-sidebar').removeClass("open-tools");
    $('.da-tools-sidebar-overlay').fadeOut();
    $('.da-tools-sidebar-toggle').fadeIn();
  });

  /*  Dark Light Modes  */
  $(".da-tools-dark .da-tools-item").on("click", function () {
    $(".mode-dark").removeClass("active-mode");
    $(this).addClass("active-mode");
  });
  $(".light").on("click", function () {
    $("#add_dark").remove();
  });
  $(".dark").on("click", function () {
    $("head").append(
      '<link rel="stylesheet" href="assets/css/dark.css" id="add_dark">'
    );
  });

  /*  Color show  */
  $(".da-color li").on("click", function () {
    $("li").removeClass("active-variant");
    $(this).addClass("active-variant");
  });

  $(".color-primary").on("click", function () {
    $("#add_colors").remove();
  });

  $(".color-1").on("click", function () {
    $("#add_colors").remove();
    $("head").append(
      '<link rel="stylesheet" href="assets/css/color-1.css" id="add_colors">'
    );
  });
  $(".color-2").on("click", function () {
    $("#add_colors").remove();
    $("head").append(
      '<link rel="stylesheet" href="assets/css/color-2.css" id="add_colors">'
    );
  });
  $(".color-3").on("click", function () {
    $("#add_colors").remove();
    $("head").append(
      '<link rel="stylesheet" href="assets/css/color-3.css" id="add_colors">'
    );
  });
  $(".color-4").on("click", function () {
    $("#add_colors").remove();
    $("head").append(
      '<link rel="stylesheet" href="assets/css/color-4.css" id="add_colors">'
    );
  });
  $(".color-5").on("click", function () {
    $("#add_colors").remove();
    $("head").append(
      '<link rel="stylesheet" href="assets/css/color-5.css" id="add_colors">'
    );
  });
  $(".color-6").on("click", function () {
    $("#add_colors").remove();
    $("head").append(
      '<link rel="stylesheet" href="assets/css/color-6.css" id="add_colors">'
    );
  });
  $(".color-7").on("click", function () {
    $("#add_colors").remove();
    $("head").append(
      '<link rel="stylesheet" href="assets/css/color-7.css" id="add_colors">'
    );
  });
  $(".color-8").on("click", function () {
    $("#add_colors").remove();
    $("head").append(
      '<link rel="stylesheet" href="assets/css/color-8.css" id="add_colors">'
    );
  });
  $(".color-9").on("click", function () {
    $("#add_colors").remove();
    $("head").append(
      '<link rel="stylesheet" href="assets/css/color-9.css" id="add_colors">'
    );
  });

  /*  RTL-LTR Modes  */
  $(".da-tools-rtl .da-tools-item").on("click", function () {
    $(".rtl-mode").removeClass("active-mode");
    $(this).addClass("active-mode");
  });
  $(".ltr").on("click", function () {
    $("#add_rtl").remove();
  });
  $(".rtl").on("click", function () {
    $("head").append(
      '<link rel="stylesheet" href="assets/css/rtl.css" id="add_rtl">'
    );
  });

  /*  Box design  */
  $('.da-tools-item.box').on("click", function () {
    var boxModes = $(this).attr("data-box-mode-tool");
    $("#box_design").remove();
    if (boxModes == "default") {
      $("#box_design").remove();
    } else if (boxModes == "box-1") {
      $("head").append('<link id="box_design" href="assets/css/box-1.css" rel="stylesheet">');
    } else if (boxModes == "box-2") {
      $("head").append('<link id="box_design" href="assets/css/box-2.css" rel="stylesheet">');
    }
    $(this).parents(".da-tools-box").find('.da-tools-item.box').removeClass("active")
    $(this).addClass("active");
  });

  /*  Cart page Apply Coupan Toggle  */
  $(document).ready(function () {
    $(".da-cart-coupan").on("click", function () {
      $('.da-cart-coupan-content').slideToggle('slow');
    });
    $(".da-checkout-coupan").on("click", function () {
      $('.da-checkout-coupan-content').slideToggle('slow');
    });
  });

  /*  Filter Icon OnClick Open filter Sidebar on shop page  */
  $(".filter-toggle-icon").on("click", function () {
    $(".filter-sidebar-overlay").fadeIn();
    $(".da-filter-sidebar").addClass("filter-sidebar-open");
  });

  /*  Accordians toggle (faq page)  */
  $('.da-accordion-header').on("click", function () {
    if ($(this).hasClass("active-header")) {
      $(this).removeClass("active-header");
      $(this).parent().find(".da-accordion-body").slideUp();
    } else {
      $(this).addClass("active-header");
      $(this).parent().find(".da-accordion-body").slideDown();
      $(this).parent().siblings().children(".da-accordion-body").slideUp();
      $(this).parent().siblings().children(".da-accordion-header").removeClass("active-header");
    }
  });

  $(".filter-close, .filter-sidebar-overlay").on("click", function () {
    $(".da-filter-sidebar").removeClass("filter-sidebar-open");
    $(".filter-sidebar-overlay").fadeOut();
  });

  /*  Product & shop page category Toggle  */
  $(document).ready(function () {
    $(".da-sidebar-block.drop .da-sb-block-content ul li ul").addClass("da-cat-sub-dropdown");

    $(".da-sidebar-block.drop .da-sidebar-block-item").on("click", function () {
      var $this = $(this).closest('.da-sb-block-content').find('.da-cat-sub-dropdown');
      $this.slideToggle('slow');
      $('.da-cat-sub-dropdown').not($this).slideUp('slow');
    });
  });

  /*  Shop page JS  */
  $(".da-select-cancel").on("click", function (e) {
    $(this).parents(".da-select-btn").fadeOut();
  });
  $(".da-select-clear").on("click", function (e) {
    $(this).parents().parents(".da-select-bar").fadeOut();
  });

  /*  List Grid View  */
  $('.da-gl-btn').on('click', 'button', function () {
    var $this = $(this);
    $this.addClass('active').siblings().removeClass('active');
  });

  /*  Product Image Zoom  */
  $('.zoom-image-hover').zoom();

  /*  Single product Slider  */
  $('.single-product-cover').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: false,
    asNavFor: '.single-nav-thumb',
  });

  $('.single-nav-thumb').slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    asNavFor: '.single-product-cover',
    dots: false,
    arrows: true,
    focusOnSelect: true,
    responsive: [
      {
        breakpoint: 1920,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 420,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        }
      },
    ]
  });

  $('.v-single-product-cover').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: false,
    asNavFor: '.v-single-nav-thumb',
  });

  $('.v-single-nav-thumb').slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    asNavFor: '.v-single-product-cover',
    dots: false,
    arrows: false,
    focusOnSelect: true,
    vertical: true,
    verticalSwiping: true,
    responsive: [
      {
        breakpoint: 576,
        settings: {
          vertical: false,
          verticalSwiping: false,
          arrows: true,
        }
      },
      {
        breakpoint: 360,
        settings: {
          slidesToShow: 3,
          vertical: false,
          verticalSwiping: false,
          arrows: true,
        }
      },
    ]
  });

  $(".add-more-item").on("click", function (e) {
    e.preventDefault();
    if ($(this).hasClass("da-active")) {
      $(this).removeClass("da-active");
    } else {
      $(this).addClass("da-active");
    }
  });

  /*  Scroll to fixed navigation bar  */
  $(window).scroll(function () {
    if ($(this).scrollTop() > 50) {
      $(".da-header, .da-header-2").addClass("header-fixed");
    } else {
      $(".da-header, .da-header-2").removeClass("header-fixed");
    }
  });

  // for 100% width list view
  function showList(e) {
    var $gridCont = $('.shop-pro-inner');
    var $listView = $('.pro-gl-content');
    e.preventDefault();
    $gridCont.addClass('list-view');
    $listView.addClass('width-100');
  }

  function gridList(e) {
    var $gridCont = $('.shop-pro-inner');
    var $gridView = $('.pro-gl-content');
    e.preventDefault();
    $gridCont.removeClass('list-view');
    $gridView.removeClass('width-100');
  }

  $(document).on('click', '.btn-grid', gridList);
  $(document).on('click', '.btn-list', showList);

  // for 50% width list view
  function showList50(e) {
    var $gridCont = $('.shop-pro-inner');
    var $listView = $('.pro-gl-content');
    e.preventDefault();
    $gridCont.addClass('list-view-50');
    $listView.addClass('width-50');
  }

  function gridList50(e) {
    var $gridCont = $('.shop-pro-inner');
    var $gridView = $('.pro-gl-content');
    e.preventDefault();
    $gridCont.removeClass('list-view-50');
    $gridView.removeClass('width-50');
  }

  $(document).on('click', '.btn-grid-50', gridList50);
  $(document).on('click', '.btn-list-50', showList50);

  /*  Category  */
  $(".da-category-block").owlCarousel({
    margin: 24,
    loop: true,
    dots: false,
    nav: false,
    smartSpeed: 500,
    autoplay: false,
    autoplayTimeout: 3000,
    items: 3,
    responsiveClass: true,
    responsive: {
      0: {
        items: 1,
      },
      421: {
        items: 2,
      },
      768: {
        items: 3,
      },
      992: {
        items: 4,
      },
      1200: {
        items: 5,
      },
      1400: {
        items: 6,
      },
      1600: {
        items: 8,
      },
    },
  });

  /*  New Arrival section  */
  $(".da-new-product-slider").owlCarousel({
    loop: true,
    dots: false,
    margin: 24,
    nav: true,
    smartSpeed: 500,
    autoplay: false,
    autoplayTimeout: 2500,
    items: 3,
    responsiveClass: true,
    responsive: {
      0: {
        items: 1,
      },
      481: {
        items: 2,
      },
      991: {
        items: 3,
      },
      1200: {
        items: 4,
      },
      1400: {
        items: 5,
      },
    },
  });

  /*  Trending, Top Slider  */
  $('.da-trending-slider, .da-top-slider').slick({
    rows: 3,
    dots: false,
    arrows: true,
    infinite: true,
    autoplay: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 768,
        settings: {
          rows: 2,
          slidesToScroll: 1,
          slidesToShow: 1,
        }
      },
      {
        breakpoint: 540,
        settings: {
          rows: 2,
          slidesToScroll: 1,
          slidesToShow: 1,
        }
      }
    ]
  });

  /*  Trending, Top Slider  */
  $('.da-carttop-slider').slick({
    rows: 3,
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 768,
        settings: {
          rows: 2,
          slidesToScroll: 1,
          slidesToShow: 1,
        }
      },
      {
        breakpoint: 540,
        settings: {
          rows: 2,
          slidesToScroll: 1,
          slidesToShow: 1,
        }
      }
    ]
  });

  /*  Blog slider (Home Page)  */
  $('.da-blog-carousel').owlCarousel({
    margin: 24,
    loop: true,
    dots: false,
    nav: false,
    smartSpeed: 1000,
    autoplay: false,
    items: 3,
    responsiveClass: true,
    responsive: {
      0: {
        items: 1
      },
      576: {
        items: 2
      },
      768: {
        items: 2
      },
      992: {
        items: 3
      },
      1200: {
        items: 4
      },
      1400: {
        items: 5
      }
    }
  });

  /*  Testimonials  */
  $(".da-testimonials-slider").owlCarousel({
    loop: true,
    margin: 24,
    responsiveClass: true,
    dots: false,
    nav: false,
    pagination: false,
    autoplay: false,
    autoplaySpeed: 2000,
    autoplayHoverPause: false,
    responsive: {
      0: {
        items: 1,
      },
      992: {
        items: 2,
      },
    },
  });

  /*  Vendor Slider  */
  $(".da-venror-slider").owlCarousel({
    loop: true,
    margin: 24,
    responsiveClass: true,
    dots: false,
    nav: false,
    items: 2,
    pagination: false,
    autoplay: false,
    autoplaySpeed: 2000,
    autoplayHoverPause: false,
    responsive: {
      0: {
        items: 1,
      },
      768: {
        items: 2,
      },
      992: {
        items: 3,
      },
      1200: {
        items: 4,
      },
    },
  });

  /*  Product card image slide  */
  $(".inner-img-slide, .single-slide").owlCarousel({
    loop: true,
    margin: 0,
    responsiveClass: true,
    dots: false,
    nav: false,
    pagination: false,
    autoplay: true,
    items: 1,
    autoplaySpeed: 2000,
    autoplayTimeout: 5000,
    autoplayHoverPause: false,
  });
  $(".inner-img-slide-2").owlCarousel({
    loop: true,
    margin: 0,
    responsiveClass: true,
    dots: false,
    items: 1,
    nav: false,
    pagination: false,
    autoplay: true,
    autoplaySpeed: 2000,
    autoplayTimeout: 6000,
    autoplayHoverPause: false,
  });

  /*  Partner slider (Home Page)  */
  $(".da-partner-slider").owlCarousel({
    loop: true,
    margin: 24,
    responsiveClass: true,
    dots: false,
    nav: false,
    pagination: false,
    autoplay: false,
    autoplaySpeed: 2000,
    autoplayHoverPause: false,
    responsive: {
      0: {
        items: 2,
      },
      460: {
        items: 3,
      },
      576: {
        items: 3,
      },
      768: {
        items: 4,
      },
      992: {
        items: 5,
      },
      1199: {
        items: 6,
      },
      1399: {
        items: 7,
      },
    },
  });

  /*  Team (About Page)  */
  $('.da-team-slider').owlCarousel({
    margin: 30,
    loop: true,
    dots: false,
    nav: false,
    smartSpeed: 1000,
    autoplay: true,
    items: 3,
    responsiveClass: true,
    responsive: {
      0: {
        items: 1
      },
      420: {
        items: 2
      },
      768: {
        items: 3
      },
      992: {
        items: 3
      },
      1200: {
        items: 4
      },
      1400: {
        items: 5
      }
    }
  });

  /*  Newsletter popup Homepage  */
  setTimeout(function () {
    $(".da-popnews-bg").fadeIn();
    $(".da-popnews-box").fadeIn();
  }, 5000);

  $(".da-popnews-close").on("click", () => {
    $(".da-popnews-bg").fadeOut();
    $(".da-popnews-box").fadeOut();
  });

  $(".da-popnews-bg").on("click", () => {
    $(".da-popnews-bg").fadeOut();
    $(".da-popnews-box").fadeOut();
  });

  /*  Wishlist product remove JS  */
  $(".remove-product").on("click", function () {
    $(this).parents(".da-product-box").remove();
    var wishlist_product_count = $(".da-product-box").length;
    if (wishlist_product_count == 0) {
      $('.da-wishlist-products').html('<span class="da-wish-page-msg"><p>Your Wishlist is empty!</p><span>');
    }
  });

  /*  Compare page Remove Product  */
  $('.remove-compare-product').on("click", function () {
    $(this).parent(".da-compare-col").remove();
    var compare_product_count = $(".compare-product").length;
    if (compare_product_count == 0) {
      $(".da-compare-col").remove();
      $('.da-compare-box').html('<span class="da-compare-page-msg"><p>Your Compare list is empty!</p><span>');
    }
  });

  /*  Add to cart button notify js  */
  $('.add-to-cart').on("click", function () {
    $('.da-wish-notify').remove();
    $('.da-compare-notify').remove();
    $('.da-cart-notify').remove();
    var imgPath = $(this).parents().parents().children(".da-pro-img").find(".da-product-img").attr('src');
    var iscartlist = $(this).hasClass("active");
    if (iscartlist) {
      $(this).removeClass("active");
      $('footer').after('<div class="da-cart-notify"><p class="compare-note remove"><img src="' + imgPath + '" alt="product">Remove product in <a href="cart.html"> Cart</a> Successfully!</p></div>');
    } else {
      $(this).addClass("active");
      $('footer').after('<div class="da-cart-notify"><p class="compare-note add"><img src="' + imgPath + '" alt="product">Add product in <a href="cart.html"> Cart</a> Successfully!</p></div>');
    }

    setTimeout(function () {
      $('.da-cart-notify').fadeOut();
    }, 2000);
  });

  /*  Wishlist notify js  */
  $('.da-wishlist').on("click", function () {
    $('.da-wish-notify').remove();
    $('.da-compare-notify').remove();
    $('.da-cart-notify').remove();
    var imgPath = $(this).parents().parents().children(".da-pro-img").find(".da-product-img").attr('src');
    var isWishlist = $(this).hasClass("active");
    if (isWishlist) {
      $(this).removeClass("active");
      $('footer').after('<div class="da-wish-notify"><p class="wish-note remove"><img src="' + imgPath + '" alt="product">Remove product on <a href="wishlist.html"> Wishlist</a> Successfully!</p></div>');
    } else {
      $(this).addClass("active");
      $('footer').after('<div class="da-wish-notify"><p class="wish-note add"><img src="' + imgPath + '" alt="product">Add product in <a href="wishlist.html"> Wishlist</a> Successfully!</p></div>');
    }

    setTimeout(function () {
      $('.da-wish-notify').fadeOut();
    }, 2000);
  });
  $('.wishlist').on("click", function () {
    $('.da-wish-notify').remove();
    var imgPath = "assets/img/product/19.jpg";
    var isWishlist = $(this).hasClass("active");
    if (isWishlist) {
      $(this).removeClass("active");
      $('footer').after('<div class="da-wish-notify"><p class="wish-note remove"><img src="' + imgPath + '" alt="product">Remove product on <a href="wishlist.html"> Wishlist</a> Successfully!</p></div>');
    } else {
      $(this).addClass("active");
      $('footer').after('<div class="da-wish-notify"><p class="wish-note add"><img src="' + imgPath + '" alt="product">Add product in <a href="wishlist.html"> Wishlist</a> Successfully!</p></div>');
    }

    setTimeout(function () {
      $('.da-wish-notify').fadeOut();
    }, 2000);
  });

  /*  Compare notify js  */
  $('.da-compare').on("click", function () {
    $('.da-wish-notify').remove();
    $('.da-compare-notify').remove();
    $('.da-cart-notify').remove();
    var imgPath = $(this).parents().parents().children(".da-pro-img").find(".da-product-img").attr('src');
    var isCompare = $(this).hasClass("active");
    if (isCompare) {
      $(this).removeClass("active");
      $('footer').after('<div class="da-compare-notify"><p class="compare-note remove"><img src="' + imgPath + '" alt="product">Remove product on <a href="compare.html"> Compare list</a> Successfully!</p></div>');
    } else {
      $(this).addClass("active");
      $('footer').after('<div class="da-compare-notify"><p class="compare-note add"><img src="' + imgPath + '" alt="product">Add product in <a href="compare.html"> Compare list</a> Successfully!</p></div>');
    }

    setTimeout(function () {
      $('.da-compare-notify').fadeOut();
    }, 2000);
  });

  /*  Qty Plus Minus Button  */
  var QtyPlusMinus = $(".qty-plus-minus");
  QtyPlusMinus.prepend('<div class="dec da-qtybtn">-</div>');
  QtyPlusMinus.append('<div class="inc da-qtybtn">+</div>');

  $("body").on("click", ".da-qtybtn", function () {
    var $qtybutton = $(this);
    var QtyoldValue = $qtybutton.parent().find("input").val();
    if ($qtybutton.text() === "+") {
      var QtynewVal = parseFloat(QtyoldValue) + 1;
    } else {
      if (QtyoldValue > 1) {
        var QtynewVal = parseFloat(QtyoldValue) - 1;
      } else {
        QtynewVal = 1;
      }
    }
    $qtybutton.parent().find("input").val(QtynewVal);
  });

  /*  Cart Page Qty Plus Minus Button  */
  var CartQtyPlusMinus = $(".cart-qty-plus-minus");
  CartQtyPlusMinus.append('<div class="da_cart_qtybtn"><div class="inc da_qtybtn">+</div><div class="dec da_qtybtn">-</div></div>');
  $(".cart-qty-plus-minus .da_cart_qtybtn .da_qtybtn").on("click", function () {
    var $cartqtybutton = $(this);
    var CartQtyoldValue = $cartqtybutton.parent().parent().find("input").val();
    if ($cartqtybutton.text() === "+") {
      var CartQtynewVal = parseFloat(CartQtyoldValue) + 1;
    } else {

      if (CartQtyoldValue > 1) {
        var CartQtynewVal = parseFloat(CartQtyoldValue) - 1;
      } else {
        CartQtynewVal = 1;
      }
    }
    $cartqtybutton.parent().parent().find("input").val(CartQtynewVal);
  });
  $(".da-remove-cart-list").on("click", function () {
    $(this).parents().parents(".da-cart-list").remove();
    var cart_list_product_count = $(".da-cart-list").length;
    if (cart_list_product_count == 0) {
      $('.table-content').html('<p class="da-cart-list-msg">Your Cart is empty!</p>');
    }
  });

  /*  Product Weight select JS  */
  $(".da-pro-variation ul li").on("click", function (e) {
    $(".da-pro-variation ul li").removeClass("active");
    $(this).addClass("active");
  });

  /*  Replace all SVG images with inline SVG  */
  $(document).ready(function () {
    $('img.svg-img[src$=".svg"]').each(function () {
      var $img = $(this);
      var imgURL = $img.attr("src");
      var attributes = $img.prop("attributes");
      $.get(
        imgURL,
        function (data) {
          var $svg = $(data).find("svg");
          $svg = $svg.removeAttr("xmlns:a");
          $.each(attributes, function () {
            $svg.attr(this.name, this.value);
          });
          $img.replaceWith($svg);
        },
        "xml"
      );
    });
  });

  /*  back-to-top  */
  $(window).scroll(function () {
    if ($(this).scrollTop() > 50) {
      $(".back-to-top").fadeIn();
    } else {
      $(".back-to-top").fadeOut();
    }
  });

  var progressPath = document.querySelector(".back-to-top-wrap path");
  var pathLength = progressPath.getTotalLength();
  progressPath.style.transition = progressPath.style.WebkitTransition = "none";
  progressPath.style.strokeDasharray = pathLength + " " + pathLength;
  progressPath.style.strokeDashoffset = pathLength;
  progressPath.getBoundingClientRect();
  progressPath.style.transition = progressPath.style.WebkitTransition =
    "stroke-dashoffset 10ms linear";
  var updateProgress = function () {
    var scroll = $(window).scrollTop();
    var height = $(document).height() - $(window).height();
    var progress = pathLength - (scroll * pathLength) / height;
    progressPath.style.strokeDashoffset = progress;
  };
  updateProgress();
  $(window).scroll(updateProgress);
  var offset = 50;
  var duration = 550;
  jQuery(window).on("scroll", function () {
    if (jQuery(this).scrollTop() > offset) {
      jQuery(".back-to-top-wrap").addClass("active-progress");
    } else {
      jQuery(".back-to-top-wrap").removeClass("active-progress");
    }
  });
  jQuery(".back-to-top-wrap").on("click", function (event) {
    event.preventDefault();
    jQuery("html, body").animate({ scrollTop: 0 }, duration);
    return false;
  });

  /*  For Directly Run  */
  $(window).on("load", function () {
    setTimeout(function () {
      switch (window.location.protocol) {
        case 'file:':
          console.log(
            '%cPlease try to run using local server instead of Directly click or run for better experience. ',
            'font-size: 20px; background-color: black; color:white; margin-left: 15px; padding: 15px'
          );
          break;
        default:
      }
    }, 100);
  });

  /*  Price Range slider ( Shop page )  */
  const slider = document.getElementById('da_sliderPrice');
  if (slider) {
    const rangeMin = parseInt(slider.dataset.min);
    const rangeMax = parseInt(slider.dataset.max);
    const step = parseInt(slider.dataset.step);
    const filterInputs = document.querySelectorAll('input.filter__input');

    noUiSlider.create(slider, {
      start: [rangeMin, rangeMax],
      connect: true,
      step: step,
      range: {
        'min': rangeMin,
        'max': rangeMax
      },

      // make numbers whole
      format: {
        to: value => value,
        from: value => value
      }
    });

    // bind inputs with noUiSlider 
    slider.noUiSlider.on('update', (values, handle) => {
      filterInputs[handle].value = values[handle];
    });

    filterInputs.forEach((input, indexInput) => {
      input.addEventListener('change', () => {
        slider.noUiSlider.setHandle(indexInput, input.value);
      })
    });
  }

  /* Expertise Skill Progress */
  var progress = $('#progress');
  $(window).scroll(function () {
    var a = 0;
    var b = 0;
    var oTop = 0;
    if (progress.length) {
      var oTop = progress.offset().top - window.innerHeight;
      if (b == 0 && $(window).scrollTop() > oTop) {

        var max = -219.99078369140625;
        forEach(document.querySelectorAll('.progress'), function (index, value) {
          var percent = value.getAttribute('data-progress');
          value.querySelector('.fill').setAttribute('style', 'stroke-dashoffset: ' + ((100 - percent) / 100) * max);
          value.querySelector('.value').innerHTML = percent + '%';
        });

        b = 1;
      }
    }
  });
  var forEach = function (array, callback, scope) {
    for (var i = 0; i < array.length; i++) {
      callback.call(scope, i, array[i]);
    }
  };

  /*  Custom Cursor JS  */
  var da_cursor = document.querySelector('.da-cursor');
  var da_cursorinner = document.querySelector('.da-cursor-2');
  var a = document.querySelectorAll('a');

  document.addEventListener('mousemove', function (e) {
    var x = e.clientX;
    var y = e.clientY;
    da_cursor.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`
  });

  document.addEventListener('mousemove', function (e) {
    var x = e.clientX;
    var y = e.clientY;
    da_cursorinner.style.left = x + 'px';
    da_cursorinner.style.top = y + 'px';
  });

  document.addEventListener('mousedown', function () {
    da_cursor.classList.add('click');
    da_cursorinner.classList.add('da-cursorinnerhover')
  });

  document.addEventListener('mouseup', function () {
    da_cursor.classList.remove('click')
    da_cursorinner.classList.remove('da-cursorinnerhover')
  });

  a.forEach(item => {
    item.addEventListener('mouseover', () => {
      da_cursor.classList.add('da-hover-cursor');
    });
    item.addEventListener('mouseleave', () => {
      da_cursor.classList.remove('da-hover-cursor');
    });
  })

  /*  Projects  */
  $(function () {
    var filterList = {
      init: function () {
        $('.item-grid').mixItUp({
          selectors: {
            target: '.item',
            filter: '.filter'
          },
          load: {
            filter: 'all'
          }
        });
      }
    };
    filterList.init();
  });

  /*  Footer Toggle  */
  $(document).ready(function () {
    $(".da-footer-links").addClass("da-footer-dropdown");

    $(".da-footer-heading").append(
      "<div class='da-heading-res'><i class='ri-add-line'></i></div>"
    );

    $(".da-footer-heading .da-heading-res").on("click", function () {
      $(this).children("i").remove();
      var $this = $(this).closest(".footer-top .col-sm-12").find(".da-footer-dropdown");
      if ($(this).hasClass("da-active")) {
        $this.slideUp("slow");
        $(this).removeClass("da-active");
        $(this).children("i").remove();
        $(this).append(
          "<i class='ri-add-line'></i>"
        );
      } else {
        $(".da-heading-res").removeClass("da-active");
        $(this).addClass("da-active");
        $this.slideDown("slow");
        $(".da-footer-dropdown").not($this).slideUp("slow");
        $(".da-heading-res").children("i").remove();
        $(".da-heading-res").append(
          "<i class='ri-add-line'></i>"
        );
        $(this).children("i.ri-add-line").remove();
        $(this).append(
          "<i class='ri-subtract-line'></i>"
        );
      }
    });

  });

  /*  Copyright years JS  */
  var date = new Date().getFullYear();
  document.getElementById("copyright_year").innerHTML = date;

})(jQuery);


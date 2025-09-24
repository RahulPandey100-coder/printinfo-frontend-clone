var previousScroll = 0;

$(window).scroll(function() {
    // Check if the viewport width is 75rem or wider
    if ($(window).width() >= 1200) {
        var currentScroll = $(this).scrollTop();
        if (
            currentScroll > 0 &&
            currentScroll < $(document).height() - $(window).height()
        ) {
            if (currentScroll > previousScroll) {
                window.setTimeout(hideNav, 50);
            } else {
                window.setTimeout(showNav, 50);
            }
            previousScroll = currentScroll;
        }
    }
});

function hideNav() {
    $(".navbar").removeClass("is-visible").addClass("is-hidden");
    $("header").addClass("border-bottom");
}

function showNav() {
    $(".navbar").removeClass("is-hidden").addClass("is-visible");
    $("header").removeClass("border-bottom");
}

$(document).ready(function() {

    // footer accordioan
    if ($(window).width() < 768) {
        $(".accordian .accordian_title").click(function() {
            $(this).parent().find(".accordian_content").slideToggle();
            $(this).parent().siblings().find(".accordian_content").slideUp();
            $(this).parent().toggleClass("active_header");
            $(this).parent().siblings().removeClass("active_header");
        });
    }

    // Newly Added Carousel
    $('.newlyadded_product').on('init', function() {
        var maxHeight = 0;
        $('.slick-slide').each(function() {
            maxHeight = Math.max(maxHeight, $(this).outerHeight());
        });
        $('.slick-slide').height(maxHeight);
        $.ajax({
            url: 'user_qrcode_action.php', // URL of the first PHP file
            method: 'GET', // HTTP method
            success: function(response) {
                // Insert the content into the div
                $('#content-area').html(response);
            },
            error: function(xhr, status, error) {
                console.error("An error occurred: " + error);
            }
        });

    });

    $(".cart_product_select").on("change", function() {
        let totalChecked = $(".cart_product_select:checked").not(".disable").length;

        if ($(this).is(":checked")) {
            var pos = $(this).data("id");
            if ($(this).hasClass("productVoucher")) {
                // Loop through all cart_product_select checkboxes
                $(".cart_product_select").each(function() {
                    var id = $(this).data("id");

                    if (id != pos) {
                        $(this).prop("checked", false);
                        $("#pos_" + id).addClass("select_same_address");
                        $(".doNotCombine_" + id + " p").html(COMBINE_PRODUCT_MSG);
                        $(".doNotCombine_" + id).removeClass("d-none");
                        $(".errDiv_" + id).parent().removeClass("pt-3");
                        $(".errDiv_" + id).removeClass("d-none");
                        $("#select_product_" + id).addClass("disabled");
                    }
                });
                $("#selectDeselect").addClass("disabled");
            } else if ($(this).hasClass("productPreLoadedCode") && !$(this).hasClass("productVoucher") && !$(this).hasClass("donotVcShipProducts")) {
                const classList = $(this).attr("class").split(/\s+/);
                const fullClassName = classList.find(cls => cls.startsWith("productPreLoadedCode_"));
                $(".cart_product_select").each(function() {
                    const id = $(this).data("id");

                    if (!$(this).hasClass("productPreLoadedCode") || !$(this).hasClass(fullClassName)) {
                        $(this).prop("checked", false);
                        $("#pos_" + id).addClass("select_same_address");
                        $(".doNotCombine_" + id + " p").html(COMBINE_PRODUCT_MSG);
                        $(".doNotCombine_" + id).removeClass("d-none");
                        $(".errDiv_" + id).parent().removeClass("pt-3");
                        $(".errDiv_" + id).removeClass("d-none");
                        $("#select_product_" + id).addClass("disabled");
                    }
                });
                checkUncheck(pos);
                $("#selectDeselect").removeClass("disabled");
            } else if ($(this).hasClass("donotVcShipProducts") && !$(this).hasClass("productVoucher") && !$(this).hasClass("productPreLoadedCode")) {
                const classList = $(this).attr("class").split(/\s+/);
                const fullClassName = classList.find(cls => cls.startsWith("donotVcShipProducts_"));
                $(".cart_product_select").each(function() {
                    const id = $(this).data("id");

                    if (!$(this).hasClass("donotVcShipProducts") || !$(this).hasClass(fullClassName)) {
                        $(this).prop("checked", false);
                        $("#pos_" + id).addClass("select_same_address");
                        $(".doNotCombine_" + id + " p").html(COMBINE_PRODUCT_MSG);
                        $(".doNotCombine_" + id).removeClass("d-none");
                        $(".errDiv_" + id).parent().removeClass("pt-3");
                        $(".errDiv_" + id).removeClass("d-none");
                        $("#select_product_" + id).addClass("disabled");
                    }
                });
                checkUncheck(pos);
                $("#selectDeselect").removeClass("disabled");
            } else if ($(this).hasClass("donotCombineWithOtherProducts") && !$(this).hasClass("productVoucher") && !$(this).hasClass("donotVcShipProducts") && !$(this).hasClass("productPreLoadedCode")) {
                const classList = $(this).attr("class").split(/\s+/);
                const fullClassName = classList.find(cls => cls.startsWith("donotCombineWithOtherProducts_"));

                $(".cart_product_select").each(function() {
                    const id = $(this).data("id");

                    if (!$(this).hasClass("donotCombineWithOtherProducts") || !$(this).hasClass(fullClassName)) {
                        $(this).prop("checked", false);
                        $("#pos_" + id).addClass("select_same_address");
                        $(".doNotCombine_" + id + " p").html(COMBINE_PRODUCT_MSG);
                        $(".doNotCombine_" + id).removeClass("d-none");
                        $(".errDiv_" + id).parent().removeClass("pt-3");
                        $(".errDiv_" + id).removeClass("d-none");
                        $("#select_product_" + id).addClass("disabled");
                    }
                });
                checkUncheck(pos);
                $("#selectDeselect").removeClass("disabled");
            } else {
                if (!$(this).hasClass("productPreLoadedCode") && !$(this).hasClass("productVoucher") && !$(this).hasClass("donotVcShipProducts") && !$(this).hasClass("donotCombineWithOtherProducts")) {
                    $(".cart_product_select").each(function() {
                        const id = $(this).data("id");
                        const classList = $(this).attr("class").split(/\s+/);
                        const productPreLoadedCodeClassName = classList.find(cls => cls.startsWith("productPreLoadedCode_"));
                        const vcShipCodeClassName = classList.find(cls => cls.startsWith("donotVcShipProducts_"));
                        const combineCodeClassName = classList.find(cls => cls.startsWith("donotCombineWithOtherProducts_"));
                        const productVoucherCodeClassName = classList.find(cls => cls.startsWith("productVoucher"));

                        if (id != pos && ($(this).hasClass(productPreLoadedCodeClassName) || $(this).hasClass(vcShipCodeClassName) || $(this).hasClass(combineCodeClassName) || $(this).hasClass(productVoucherCodeClassName))) {
                            $(this).prop("checked", false);
                            $("#pos_" + id).addClass("select_same_address");
                            $(".doNotCombine_" + id + " p").html(COMBINE_PRODUCT_MSG);
                            $(".doNotCombine_" + id).removeClass("d-none");
                            $(".errDiv_" + id).parent().removeClass("pt-3");
                            $(".errDiv_" + id).removeClass("d-none");
                            $("#select_product_" + id).addClass("disabled");
                        }
                    });
                }
                checkUncheck(pos);
            }
        } else if (totalChecked === 0) {
            // $(".pos").removeClass('select_same_address');
            // $(".cart_product_select").removeClass('disabled');
            // $('.errDiv').parent().addClass('pt-3');
            // $(".errDiv").addClass("d-none");
            // $("#selectDeselect").addClass('disabled');
            $(".errDiv").each(function() {
                if (!$(this).hasClass("fixed")) {
                    $(this).parent().addClass("pt-3");
                    $(this).addClass("d-none");
                    $(this).siblings(".pos").removeClass("select_same_address");
                    $(this).siblings(".pos").find('.cart_product_select').removeClass("disabled");
                }
            });
            $('.cart_product_select').each(function() {
                if ($(this).hasClass('disabled')) {
                    const id = $(this).data("id");
                    $("#pos_" + id).removeClass('select_same_address');
                }
            });
            $(".singleMulti").addClass("d-none");
            $(".doNotCombine").addClass("d-none");
            $("#selectDeselect").addClass("disabled");
        } else {
            $("#selectDeselect").text(SELECT_ALL_PRODUCTS);
        }

        total = 0;
        totalProduct = 0;

        $(".cart_product_select:checked").not(".disabled").each(function() {
            let price = parseFloat($(this).val());
            if (!isNaN(price)) {
                total += price;
                totalProduct++;
            }
        });

        if (totalProduct > 0) {
            $("#showHideNoPrice").addClass("d-none");
            $("#showHideTodalprice").removeClass("d-none");
            $("#ps_checkout").removeClass("disabled");
        } else {
            $("#showHideTodalprice").addClass("d-none");
            $("#ps_checkout").addClass("disabled");
            $("#showHideNoPrice").removeClass("d-none");
        }

        $("#totalProducts").text(totalProduct);
        $("#total_price").html(CurrencyFormat(total));
    });

    if (SITE_SLIDER_MODE == 'S') {
        var slickParams = {
            elementName: 'subCat',
            slidesToShow: 7,
            slidesToScroll: 1,
            arrows: true,
            dots: true,
            infinite: false,
            autoplay: false,
            prevArrow: '<button class="slick-prev" aria-label="Previous"><i class="fa fa-chevron-left"></i></button>',
            nextArrow: '<button class="slick-next" aria-label="Next"><i class="fa fa-chevron-right"></i></button>',
            appendArrows: 'slick-arrows2',
            appendDots: 'slick-dots-container2'
        }
        slick(slickParams);


        var slickParams = {
            elementName: 'newlyadded_product',
            slidesToShow: 3,
            slidesToScroll: 1,
            arrows: true,
            dots: true,
            infinite: false,
            autoplay: false,
            prevArrow: '<button class="slick-prev" aria-label="Previous"><i class="fa fa-chevron-left"></i></button>',
            nextArrow: '<button class="slick-next" aria-label="Next"><i class="fa fa-chevron-right"></i></button>',
            appendArrows: 'slick-arrows',
            appendDots: 'slick-dots-container'
        }
        slick(slickParams);

        var slickParam = {
            elementName: 'newlyadded_product_clone',
            slidesToShow: 3,
            slidesToScroll: 1,
            arrows: true,
            dots: true,
            infinite: false,
            autoplay: false,
            prevArrow: '<button class="slick-prev" aria-label="Previous"><i class="fa fa-chevron-left"></i></button>',
            nextArrow: '<button class="slick-next" aria-label="Next"><i class="fa fa-chevron-right"></i></button>',
            appendArrows: 'slick-arrows_clone',
            appendDots: 'slick-dots-container_clone'
        }

        slick(slickParam);

        var slickParams = {
            elementName: 'bestselling_product',
            slidesToShow: 3,
            slidesToScroll: 1,
            arrows: true,
            dots: true,
            infinite: false,
            autoplay: false,
            prevArrow: '<button class="slick-prev" aria-label="Previous"><i class="fa fa-chevron-left"></i></button>',
            nextArrow: '<button class="slick-next" aria-label="Next"><i class="fa fa-chevron-right"></i></button>',
            appendArrows: 'slick-arrows_bestselling',
            appendDots: 'slick-dots-container_bestselling'
        }
        slick(slickParams);

        initProductSliders();

        var slickParams = {
            elementName: 'newlyadded_product_you_may_like',
            slidesToShow: 4,
            slidesToScroll: 1,
            arrows: true,
            dots: true,
            infinite: false,
            autoplay: false,
            prevArrow: '<button class="slick-prev" aria-label="Previous"><i class="fa fa-chevron-left"></i></button>',
            nextArrow: '<button class="slick-next" aria-label="Next"><i class="fa fa-chevron-right"></i></button>',
            appendArrows: 'slick-arrows',
            appendDots: 'slick-dots-container2'
        }
        slick(slickParams);
        var slickParams = {
            elementName: 'related_products_cart',
            slidesToShow: 4,
            slidesToScroll: 1,
            arrows: true,
            dots: true,
            infinite: false,
            autoplay: false,
            prevArrow: '<button class="slick-prev" aria-label="Previous"><i class="fa fa-chevron-left"></i></button>',
            nextArrow: '<button class="slick-next" aria-label="Next"><i class="fa fa-chevron-right"></i></button>',
            appendArrows: 'slick-arrows',
            appendDots: 'slick-dots-container2',
            responsive: [{
                    breakpoint: 1280,
                    settings: {
                        slidesToShow: 3,
                    }
                },
                {
                    breakpoint: 992,
                    settings: {
                        slidesToShow: 2,
                    }
                },
                {
                    breakpoint: 576,
                    settings: {
                        slidesToShow: 1,
                    }
                }
            ],
        }
        slick(slickParams);
    } else if (SITE_SLIDER_MODE == 'C') {

        // Function to get slides to show based on window size
        function getSlidesToShow($sliderContainer) {
            const width = $(window).width();
            if ($sliderContainer.parent().parent().hasClass('rounded-slider')) {
                if (width < 768) return 2;
                if (width < 1200) return 4;
                return 7;
            } else if ($sliderContainer.parent().parent().hasClass('arrow-up-slider')) {
                if (width <= 567) return 1;
                if (width <= 992) return 2;
                if (width <= 1200) return 3;
                return 4;
            } else if ($sliderContainer.parent().parent().hasClass('arrow-side-slider')) {
                if (width <= 567) return 1;
                if (width <= 992) return 2;
                if (width <= 1200) return 2;
                return 3;
            }
        }

        function moveSlide(direction, $sliderContainer, indexOverride = null) {
            const $slider = $sliderContainer.find('.slider');
            const slides = $slider.find('.product-box').length;
            const slidesToShow = getSlidesToShow($sliderContainer);
            let index = $sliderContainer.data('index') || 0;

            const maxIndex = Math.max(0, slides - Math.floor(slidesToShow));

            index = indexOverride !== null ? indexOverride : index + direction;
            index = Math.max(0, Math.min(index, maxIndex));

            const offset = index * (100 / slidesToShow);
            $slider.css('transform', `translateX(-${offset}%)`);

            if (index === maxIndex) {
                if ($sliderContainer.parent().parent().hasClass('arrow-side-slider with-bg') && $sliderContainer.find('.slider.mlm1').length > 0) {
                    $sliderContainer.find('.slider.mlm1').css('margin-left', '-1px');
                } else {
                    $slider.css('margin-left', '30px');
                }
                $slider.css('margin-right', '0px');
            } else {
                $slider.css('margin-right', '30px');
                if ($sliderContainer.parent().parent().hasClass('arrow-side-slider with-bg')) {
                    $slider.css('margin-left', '-1px');
                } else {
                    $slider.css('margin-left', '2px');
                }
            }

            $sliderContainer.data('index', index);
            updateIndicators($sliderContainer, index);
        }

        // Create indicators dynamically
        function createIndicators($sliderContainer) {
            const $indicatorsContainer = $sliderContainer.parent().parent().find('.indicators');
            const slides = $sliderContainer.find('.product-box').length;
            const slidesToShow = getSlidesToShow($sliderContainer);
            $indicatorsContainer.empty();
            // for (let i = 0; i <= slides - Math.floor(slidesToShow); i++) {
            //     const $indicator = $('<span>').addClass('indicator').data('index', i);
            //     $indicator.on('click', () => moveSlide(0, $sliderContainer, i));
            //     $indicatorsContainer.append($indicator);
            // }
            for (let i = 0; i <= slides - Math.floor(slidesToShow); i++) {
                const $indicator = $('<span>', {
                    class: 'indicator',
                    role: 'button',
                    tabindex: '0',
                    'aria-pressed': 'false',
                    'aria-label': `Go to slide ${i + 1}`
                }).data('index', i);

                // Click handler
                $indicator.on('click', () => moveSlide(0, $sliderContainer, i));

                $indicatorsContainer.append($indicator);
            }
            updateIndicators($sliderContainer, 0);
        }

        // Update active indicator
        // function updateIndicators($sliderContainer, index) {
        //     $sliderContainer.closest('.slider-wrapper2').find('.indicator')
        //         .removeClass('active')
        //         .eq(index).addClass('active');
        // }

        function updateIndicators($sliderContainer, index) {
            const $indicators = $sliderContainer.closest('.slider-wrapper2').find('.indicator');

            $indicators.each(function(i) {
                const isActive = i === index;
                $(this)
                    .toggleClass('active', isActive)
                    .attr('aria-pressed', isActive)
                    .attr('tabindex', isActive ? '0' : '0');
            });
        }

        // Initialize sliders
        function initializeSliders() {
            $('.slider-container').each(function() {
                const $sliderContainer = $(this);
                $sliderContainer.data('index', 0);
                createIndicators($sliderContainer);
                moveSlide(0, $sliderContainer);
            });
        }

        // Handle swipe gestures
        function handleSwipe($sliderContainer) {
            const $slider = $sliderContainer.find('.slider');
            let startX = 0;
            let isDragging = false;

            // Mouse and Touch events
            $slider.on('mousedown touchstart', (e) => {
                isDragging = true;
                startX = e.pageX || e.originalEvent.touches[0].pageX;
            });

            $slider.on('mousemove touchmove', (e) => {
                if (!isDragging) return;

                const currentX = e.pageX || e.originalEvent.touches[0].pageX;
                const diff = startX - currentX;

                if (Math.abs(diff) > 50) { // Threshold for triggering slide
                    const slides = $slider.find('.product-box').length;
                    const slidesToShow = getSlidesToShow($sliderContainer);
                    let index = $sliderContainer.data('index') || 0;
                    const maxIndex = Math.max(0, slides - slidesToShow);

                    // Prevent dragging when last slide is fully visible
                    if ((diff > 0 && index >= maxIndex) || (diff < 0 && index <= 0)) {
                        return; // Do nothing if trying to move past first or last slide
                    }

                    if (diff > 0) {
                        moveSlide(1, $sliderContainer); // Swipe left
                    } else {
                        moveSlide(-1, $sliderContainer); // Swipe right
                    }

                    isDragging = false; // Reset dragging flag
                }
            });

            $(document).on('mouseup touchend', () => {
                isDragging = false; // Stop dragging
            });
        }


        // On window resize, reinitialize sliders
        // $(window).on('resize', initializeSliders);

        // Initialize on DOM ready
        initializeSliders();

        // Add swipe handling to all sliders
        $('.slider-container').each(function() {
            handleSwipe($(this));
        });

        // Navigation button clicks
        $('body').on('click', '.slider-wrapper2 .prev', function() {
            const $sliderContainer = $(this).closest('.slider-wrapper2').find('.slider-container');
            moveSlide(-1, $sliderContainer);
        });

        $('body').on('click', '.slider-wrapper2 .next', function() {
            const $sliderContainer = $(this).closest('.slider-wrapper2').find('.slider-container');
            moveSlide(1, $sliderContainer);
        });
    }

    moveActionButton();
    renderPriceSummary();

    // Logo Slider
    $("#logoSlider").slick({
        slidesToScroll: 1,
        slidesToShow: 10,
        autoplay: true,
        autoplaySpeed: 0,
        speed: 5000,
        pauseOnHover: false,
        infinite: true,
        waitForAnimate: false,
        cssEase: "linear",
        arrows: false,
        dots: false,
        responsive: [{
            breakpoint: 1200,
            settings: {
                slidesToShow: 6,
            },
        }, ],
    }).each(function() {
        $(this).removeClass("slide-invisible");
    });

    $("#readmoreText").click(function() {
        var collapse_content_selector = $(this).attr("href");
        var toggle_switch = $(this);
        $(collapse_content_selector).toggle(function() {
            if ($(this).css("display") == "none") {
                toggle_switch.html("Read More");
            } else {
                toggle_switch.html("Read Less");
            }
        });
    });
    // Initialize Swiper Slider
    var swiper = new Swiper(".swiper", {
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 1.5,
        spaceBetween: 0,
        coverflowEffect: {
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 4,
            slideShadows: true,
        },
        loop: true,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        keyboard: {
            enabled: true,
        },
        mousewheel: {
            sensitivity: 1,
            thresholdDelta: 50,
        },
        breakpoints: {
            768: {
                slidesPerView: 2.5,
                spaceBetween: 0,
            }
        },
        // noSwiping: true, // Allow interaction inside the video
        // noSwipingClass: "swiper-no-swiping", // Class to override swiping
    });
    var login = $('#div_loginpopup').html();
    $('body').append(`
        <div class="modal fade" id="myModal" tabindex="-1"  data-bs-backdrop="static" data-bs-keyboard="false">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-body p-0">
                        ` + login + `
                    </div>
                </div>
            </div>
        </div>
    `);
    // Open the modal when the link is clicked
    $('.openModal').click(function() {
        if (FILE_FILENAME_WITH_EXT == 'express_product_additional_info.php' || FILE_FILENAME_WITH_EXT == 'product_info.php') {
            loginPopup();
        }
        if (FILE_FILENAME_WITH_EXT != 'user_login.php' && FILE_FILENAME_WITH_EXT != 'express_product_additional_info.php' && FILE_FILENAME_WITH_EXT != 'reset_password.php' && FILE_FILENAME_WITH_EXT != 'product_info.php') {
            $('#div_loginpopup').html('');
            // Show the modal
            $('#myModal').modal('show');
        }
    });

    $("#selectDeselect").click(function() {
        let $checkboxes = $(".cart_product_select").not(".disabled");
        let totalSelectable = $checkboxes.length;
        let totalChecked = $checkboxes.filter(":checked").length;

        let isChecked = totalSelectable > 0 && totalSelectable === totalChecked;

        $checkboxes.prop("checked", !isChecked).trigger('change'); // change handler recalculates total

        $(this).text(isChecked ? SELECT_ALL_PRODUCTS : DESELECT_ALL_PRODUCTS);
    });



    $("#action-btn .col-12:nth-child(1) a").addClass("btn-primary");
    $("#action-btn .col-12:nth-child(2) a").addClass("btn-secondary");
    $("#action-btn .col-12:nth-child(3) a").addClass("btn-light");

    $(".removeIsLeft").click(function() {
        $("#productSummaryPlaceQuote .isleft").removeClass("d-none");
    });
    $(".removeIsLeftAdditional").click(function() {
        $("#productSummaryPlace .isleft").removeClass("d-none");
    });
    const urlParams = new URLSearchParams(window.location.search);
    if (FILE_FILENAME_WITH_EXT == FILE_EXPRESS_PAYMENT_DETAILS && urlParams.get('page_type') != 'checkout') {
        checkUncheck();
    }

    $(document).on('show.bs.offcanvas', '#emailOffcanvasRight', function() {
        let priceSummary = $('#shortProductSummary').html();
        $('#productSummaryPlaceQuote').html(priceSummary);
        $('#productSummaryPlaceQuote').find('.d-none').removeClass('d-none');
    });
    $('body').on('click', '#srchTemplate', function(e) {
        e.preventDefault();
        performTemplateSearch();
    });
    // Trigger search on Enter key press
    $('body').on('keypress', '#template_name', function(e) {
        if (e.which === 13) {
            e.preventDefault();
            performTemplateSearch();
        }
    });
    $('body').on('click', '#srchQr', function(e) {
        e.preventDefault();
        performQrSearch();
    });
    // Trigger search on Enter key press
    $('body').on('keypress', '#searchQRData', function(e) {
        if (e.which === 13) {
            e.preventDefault();
            performQrSearch();
        }
    });
    $(".mainDropdownButton").click(function() {
        if (DATE_FILTER_VAL == '-1') {
            $('#submenuButton')[0].click();
        }
    });
    $("#submenuButton").on('click', function(e) {
        e.stopPropagation();
        $(".dropdown-item").removeClass("active");
        $('.customDateItem').addClass("active");
        submenu.classList.toggle("d-block");
    });

    if ($('#offcanvas1Bottom').length) {
        // Get references to the offcanvas elements
        var $firstOffcanvas = $('#offcanvas1Bottom');

        // Initialize Bootstrap Offcanvas instances
        var bsFirstOffcanvas = new bootstrap.Offcanvas($firstOffcanvas[0]);
    }
    if ($('#offcanvasBottom').length) {
        // Get references to the offcanvas elements
        var $secondOffcanvas = $('#offcanvasBottom');

        // Initialize Bootstrap Offcanvas instances
        var bsSecondOffcanvas = new bootstrap.Offcanvas($secondOffcanvas[0]);
    }


    if (typeof bsFirstOffcanvas !== 'undefined' && typeof bsSecondOffcanvas !== 'undefined') {
        // Open the second offcanvas when the button inside the first offcanvas is clicked
        $('#openSecondOffcanvas').on('click', function() {
            bsFirstOffcanvas.hide(); // Close the first offcanvas
            bsSecondOffcanvas.show(); // Open the second offcanvas
        });
    }

    // Optional: Return to the first offcanvas when the second one is closed
    if (typeof $secondOffcanvas !== 'undefined' && typeof bsFirstOffcanvas !== 'undefined') {
        $secondOffcanvas.on('hidden.bs.offcanvas', function() {
            bsFirstOffcanvas.show();
        });
    }

    $(".favoritebtn").click(function(e) {
        e.preventDefault();
        var btnVal = $(this).val();

        if (btnVal == '1') {
            $("#show_fav").val('f');
        } else {
            $("#show_fav").val('');
        }
        setTimeout(() => {
            $('.search_btn').click();
        }, 100); // Slight delay to ensure input updates
    });

});

function performQrSearch() {
    let searchdata = $('#searchQRData').val();
    $("#loader_user_qr").removeClass('d-none');
    $('.qrcode-list').css("opacity", "0.4");
    $.ajax({
        type: 'POST',
        data: {
            'Action': 'ajaxQrSearch',
            'searchQRData': searchdata
        },
        dataType: "json",
        success: function(response) {
            $("#loader_user_qr").addClass('d-none');
            $('.qrcode-list').css("opacity", "1");
            $('.qrcode-list').html(response.totalQrList);
            $('#qrCount').html(response.totalQrCount);
        }
    });
}

function performTemplateSearch() {
    let template_name = $('#template_name').val();
    $("#loader_user_templates").removeClass('d-none');
    $('.template-list').css("opacity", "0.4");
    $.ajax({
        type: 'POST',
        data: {
            'action': 'ajaxSearch',
            'template_name': template_name
        },
        dataType: "json",
        success: function(response) {
            $("#loader_user_templates").addClass('d-none');
            $('.template-list').css("opacity", "1");
            $('.template-list').html(response.totalTemplateList);
            $('#templateCount').html(response.totalTemplateCount);
        }
    });
}

function selectOption(element) {

    // Get the selected text and value
    var selectedText = $(element).text();
    var selectedValue = $(element).data("value");

    // Update the button text
    $(".mainDropdownButton").text(selectedText);

    // Update the hidden input value
    $("#date_filter").val(selectedValue);

    // Remove active class from all items and add to the selected one
    $(".dropdown-item").removeClass("active");
    $(element).addClass("active");
    // Ensure the form submits after updating the input
    setTimeout(() => {
        $('.search_btn').click();
    }, 100); // Slight delay to ensure input updates
}

function selectOptionMobile(element) {
    // Get the selected text and value
    var selectedText = $(element).text();
    var selectedValue = $(element).data("value");

    // Update the hidden input value
    $("#date_filter").val(selectedValue);

    // Remove active class from all items and add to the selected one
    $(".dropdown-item").removeClass("active");
    $(element).parent().addClass("active");
    // Ensure the form submits after updating the input
    // setTimeout(() => {
    //     $('.search_btn').click();
    // }, 100); // Slight delay to ensure input updates
}

function applyCustomDate(e) {
    e.preventDefault(); // Prevent default form submission
    $("#date_filter").val('-1');
    $(".dropdown-item").removeClass("active");
    $('.customDateItem').addClass("active");
    let start = $('#input_start_date').val();
    let end = $('#input_end_date').val();
    if (start && end) {
        setTimeout(() => {
            $('.search_btn').click();
        }, 100); // Slight delay to ensure input updates
    } else {
        $.bootstrapGrowl(ERR_BEFORE_AND_AFTER_DATE, {
            type: 'danger',
            'delay': 3000
        });
    }
}
// Mouse enter hover effect code
document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.querySelector('.custom-cursor');

    // Handle hover and mousemove events inside hover-scale elements
    document.querySelectorAll('.popular-picks .hover-scale').forEach((box) => {
        box.addEventListener('mouseenter', () => {
            cursor.classList.add('active');
        });

        box.addEventListener('mousemove', (e) => {
            const bounds = box.getBoundingClientRect(); // Get the element's bounding box
            const x = e.clientX; // Cursor's X position
            const y = e.clientY; // Cursor's Y position

            // Calculate the cursor's position within the box
            let cursorLeft = x - bounds.left;
            let cursorTop = y - bounds.top;

            // Restrict cursor's left position within bounds
            const maxLeft = bounds.width - cursor.offsetWidth;
            if (cursorLeft > maxLeft) {
                cursorLeft = maxLeft;
            } else if (cursorLeft < 0) {
                cursorLeft = 0; // Left edge restriction
            }

            // Restrict cursor's top position within bounds
            const maxTop = bounds.height - cursor.offsetHeight;
            if (cursorTop > maxTop) {
                cursorTop = maxTop; // Bottom edge restriction
            } else if (cursorTop < 0) {
                cursorTop = 0; // Top edge restriction
            }

            // Set the custom cursor's position
            cursor.style.left = `${cursorLeft + bounds.left}px`;
            cursor.style.top = `${cursorTop + bounds.top}px`;
        });

        box.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
        });
    });
});




//mobile menu code
$(".js-menuToggle").on('click', function() {
    $(".pushNav").toggleClass('navActive');
    $(".screen").toggleClass('pushNavIsOpen');
    $(".awesome-bar").removeClass('hide');
    $(".accountPageBody").removeClass('show');
});

$(".closeLevel ").on('click', function() {
    $(".pushNav").removeClass('navActive');
    $(".screen").toggleClass('pushNavIsOpen');
});

$(".subMenuClick").on('click', function() {
    // $(".sub_menu").removeClass('navActive');
    $(this).closest('li').find(".sub_menu").addClass('open');
});

$(".backButton").on('click', function() {
    $(this).closest(".sub_menu").removeClass('open');
});

$("#accountPage").on('click', function() {
    $(".accountPageBody").addClass('show');
    $(".offcanvas-backdrop").toggleClass('d-none');
    $(".awesome-bar").addClass('hide');
    $(".pushNav").toggleClass('navActive');
    $(".screen").toggleClass('pushNavIsOpen');
});


// header height code
// Get header height
// let headerHeight = $('header').outerHeight();

// // Calculate dynamic height for accountPageBody
// var newHeight = `calc(100vh - ${headerHeight}px)`;

// // Apply the height to accountPageBody
// $('.accountPageBody').css('height', newHeight);

// // Set the top position of the other element
// // $('.home_page_body .accountPageBody').css('top', headerHeight + 'px');

// // Recalculate on window resize (optional)
// $(window).resize(function () {
//   headerHeight = $('.header').outerHeight();
//   // $('.home_page_body .accountPageBody').css('top', headerHeight + 'px');
//   $('.accountPageBody').css('height', newHeight);
// });



// document.addEventListener('DOMContentLoaded', () => {

//   // Get references to the offcanvas elements
//   const firstOffcanvas = document.getElementById('offcanvas1Bottom');
//   const secondOffcanvas = document.getElementById('offcanvasBottom');

//   // Initialize Bootstrap Offcanvas instances
//   const bsFirstOffcanvas = new bootstrap.Offcanvas(firstOffcanvas);
//   const bsSecondOffcanvas = new bootstrap.Offcanvas(secondOffcanvas);

//   // Open the second offcanvas when the button inside the first offcanvas is clicked
//   document.getElementById('openSecondOffcanvas').addEventListener('click', () => {
//       bsFirstOffcanvas.hide(); // Close the first offcanvas
//       bsSecondOffcanvas.show(); // Open the second offcanvas
//   });

//   // Optional: Return to the first offcanvas when the second one is closed
//   secondOffcanvas.addEventListener('hidden.bs.offcanvas', () => {
//       bsFirstOffcanvas.show();
//   });
// });

function slick(params) {
    var $slider = $('.' + params.elementName);
    var totalSlides = $slider.children().length; // Count total slides

    // Adjust slidesToShow dynamically
    // if (totalSlides < params.slidesToShow) {
    //     params.slidesToShow = totalSlides;
    // }
    if (params.responsive != null) {
        var res = params.responsive;
    } else {
        var res = [{
                breakpoint: 1280,
                settings: {
                    slidesToShow: Math.min(2, totalSlides),
                }
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: Math.min(1, totalSlides),
                }
            }
        ];
    }
    $slider.slick({
        slidesToShow: params.slidesToShow,
        slidesToScroll: params.slidesToScroll,
        arrows: params.arrows,
        dots: params.dots,
        speed: 300,
        infinite: params.infinite,
        autoplaySpeed: 5000,
        autoplay: params.autoplay,
        prevArrow: params.prevArrow,
        nextArrow: params.nextArrow,
        centerMode: false,
        appendArrows: $("." + params.appendArrows),
        appendDots: $("." + params.appendDots),
        responsive: res
    }).each(function() {
        $(this).removeClass("slide-invisible");
    });
}

function quantityShowMoreLess(event, btn) {
    event.preventDefault(); // Prevent default action
    var action = $(btn).attr("data-id"); // Use attr() instead of data()

    if (action == 'more') {
        $(".extraQuantity").removeClass("d-none");
        $(btn).html("Less Quantities <i class='fa-solid fa-minus ms-2'></i>").attr("data-id", "less"); // Update data-id to 'less'
    } else {
        $(".extraQuantity").addClass("d-none");
        $(btn).html("More Quantities <i class='ps_Plus ms-2'></i>").attr("data-id", "more"); // Update data-id to 'more'
    }
}

function checkoutFlow(element) {
    if (!$(element).hasClass("disabled") && ERROR_ON_CART != '1') {
        let selectedPos = $(".cart_product_select:checked")
            .map(function() {
                return $(this).data("id");
            })
            .get()
            .join(",");
        $.ajax({
            url: FILE_CART,
            type: 'POST',
            data: {
                'selected_pos': selectedPos,
                'action': 'checkout_flow'
            },
            success: function(response) {
                if (response = 'success') {
                    window.location.href = FILE_SHOPPING_CART + '?page_type=checkout';
                } else {
                    $.bootstrapGrowl(COMMON_GENERAL_ERROR, {
                        type: 'danger',
                        'delay': 3000
                    });
                }
            }
        });
    }
}

function checkUncheck(selected_pos = null) {
    var data = {
        'action': 'check_uncheck'
    };

    if (selected_pos !== null) {
        data.selected_pos = selected_pos;
    }
    $.ajax({
        url: FILE_CART,
        type: 'POST',
        data: data,
        dataType: "json",
        success: function(response) {

            if (selected_pos == null) {

                const $products = $(".cart_product_select");
                const hasVoucher = $products.hasClass("productVoucher");
                const hasDonotCombine = $products.hasClass("donotCombineWithOtherProducts");
                const hasDonotShip = $products.hasClass("donotVcShipProducts");
                const hasPreLoadedCode = $products.hasClass("productPreLoadedCode");

                const donotCombineClasses = $products.map(function() {
                    return $(this).attr("class").match(/donotCombineWithOtherProducts_\d+/) ? .[0];
                }).get().filter(Boolean);

                const donotShipClasses = $products.map(function() {
                    return $(this).attr("class").match(/donotVcShipProducts_\d+/) ? .[0];
                }).get().filter(Boolean);

                const donotPreLoadedCode = $products.map(function() {
                    return $(this).attr("class").match(/productPreLoadedCode_\d+/) ? .[0];
                }).get().filter(Boolean);

                const allDonotCombineSame = donotCombineClasses.length === $products.length &&
                    donotCombineClasses.every((v, _, a) => v === a[0]);

                const allDonotShipSame = donotShipClasses.length === $products.length &&
                    donotShipClasses.every((v, _, a) => v === a[0]);

                const allPreLoadedCodeSame = donotPreLoadedCode.length === $products.length &&
                    donotPreLoadedCode.every((v, _, a) => v === a[0]);

                let validProduct;
                if (!hasVoucher) {
                    if ((!hasDonotCombine || allDonotCombineSame) && (!hasDonotShip || allDonotShipSame) && (!hasPreLoadedCode || allPreLoadedCodeSame)) {
                        validProduct = true;
                    }
                    if (hasPreLoadedCode && allPreLoadedCodeSame) {
                        validProduct = true;
                    }
                } else if ($products.length === 1) {
                    validProduct = true;
                }

                if (validProduct) {
                    if (typeof response['type'] != 'undefined' && response['type'] != null && response['type'].trim() !== "mixed") {
                        // $(".cart_product_select").prop('checked', true);
                        $(".cart_product_select").not('.disabled').prop('checked', true);
                        $(".cart_product_select").trigger('change');
                        $("#selectDeselect").removeClass('disabled');
                    } else {
                        $("#selectDeselect").addClass('disabled');
                    }
                } else {
                    $.bootstrapGrowl(COMBINE_PRODUCT_MSG, {
                        type: 'danger',
                        'delay': 0
                    });
                }
            } else {
                if (response['otherKeys'] != '' && response['otherKeys'] != 'undefined') {
                    response['otherKeys'].forEach(element => {
                        $("#pos_" + element).addClass('select_same_address');
                        let replacements = ["Single Address", "Multiple Address"];
                        if (response['type'] === 'sl') {
                            replacements.reverse();
                        }
                        let updatedMessage = RESTRICT_MIXED_PRODUCT_HELP.replace(/%d%/g, () => replacements.shift());
                        $(".displaysingleMultiMsg_" + element + ' p').html(updatedMessage);
                        $(".displaysingleMultiMsg_" + element).removeClass("d-none");
                        $(".errDiv_" + element).parent().removeClass('pt-3');
                        $(".errDiv_" + element).removeClass("d-none");
                        $("#select_product_" + element).addClass("disabled");
                    });
                }
                if (response['otherKeys'] == '' && response['otherKeys'] != 'undefined') {
                    let $checkboxes = $(".cart_product_select").not(".disabled"); // Exclude disabled checkboxes
                    let totalSelectable = $checkboxes.length;
                    let totalChecked = $checkboxes.filter(":checked").length;

                    let isChecked = totalSelectable > 0 && totalSelectable === totalChecked; // Check if all are selected

                    $("#selectDeselect").text(isChecked ? DESELECT_ALL_PRODUCTS : SELECT_ALL_PRODUCTS);
                }
                $("#selectDeselect").removeClass('disabled');
            }
            let checked = $(".cart_product_select:checked").not(".disabled").length;
            let enabled = $(".cart_product_select").not(".disabled").length;
            $("#selectDeselect").text(checked === enabled ? DESELECT_ALL_PRODUCTS : SELECT_ALL_PRODUCTS);

        }
    });
}

moveActionButton = () => {
    if (typeof calc_orientation !== 'undefined' && calc_orientation == '0' && (typeof product_predefined_kit_type_id == 'undefined' || product_predefined_kit_type_id != '2')) {
        $("#action-btn").appendTo($('#right_price_summary #action_button_calc_div'));
        $(".upload_artwork_letter").appendTo($('#right_price_summary #action_button_calc_div'));
        $(".summarybtn").appendTo($('#right_price_summary #action_button_calc_div'));
        $("form#frmadditionalinfo").appendTo($('#right_price_summary'));
    }
}

renderPriceSummary = () => {
    let qtyHtml = '';
    if (typeof $("#summaryProductQuantity").html() !== 'undefined') {
        qtyHtml = '<span class="fw-medium fs-3 lh-1">' + $("#summaryProductQuantity").html() + '</span> | ';
    }
    $('#small_summary').html(qtyHtml + '<span class="fw-medium fs-3 lh-1">' + $("#disp_product_price").html() + '</span>');
    $("#priceSummaryPlace").html($("#productSummaryPlace #summaryPrice").html());
    $("#additionalInfoSelectedOptionPlace").html($("#additionalInfoSelectedOption").html());
    $('#kit_product_options').html($('#kit_calc_summary').html());
    if ($('#group_add_on').length && $('#group_add_on').html() != '') {
        $('#add_on_container').removeClass('d-none');
        $('#add_on_container').html($('#group_add_on').html());
    } else {
        $('#add_on_container').addClass('d-none');
    }
    if ($('.kit_product_info .lastPrd .uploader-col button i.ps_upload_img').length == 0) {
        $('.kit_product_info .lastPrd .uploader-col button').prepend('<i class="ps_upload_img fa-lg me-1 align-middle"></i>');
    }
    if ($('#price_error').length > 0 && $('#price_error').val() == '1') {
        $('#action-btn a.btn').attr('disabled', true).addClass('disabled');
    } else {
        $('#action-btn a.btn').attr('disabled', false).removeClass('disabled');
    }

    let priceSummaryHtml = $('.mobile-price-amount').prop('outerHTML');
    if (typeof $('#action-btn').prop('outerHTML') !== 'undefined') {
        priceSummaryHtml += $('#action-btn').prop('outerHTML');
    }
    if (typeof $('.upload_artwork_letter').prop('outerHTML') !== 'undefined') {
        priceSummaryHtml += $('.upload_artwork_letter').prop('outerHTML');
    }
    if (typeof $('form#frmadditionalinfo').prop('outerHTML') !== 'undefined') {
        priceSummaryHtml += $('form#frmadditionalinfo').prop('outerHTML');
    }
    $('#mobile-summary-div').html(priceSummaryHtml);
}

initProductSliders = () => {
    $('div[id^="custom-slick"]:not(.slick-initialized)').each(function() {
        let slickIdentifier = $(this).attr('id').split('custom-slick')[1];

        let slickParams = {
            elementName: 'custom-slick' + slickIdentifier,
            slidesToShow: 4,
            slidesToScroll: 1,
            arrows: true,
            dots: true,
            infinite: false,
            autoplay: false,
            prevArrow: '<button class="slick-prev" aria-label="Previous"><i class="fa fa-chevron-left"></i></button>',
            nextArrow: '<button class="slick-next" aria-label="Next"><i class="fa fa-chevron-right"></i></button>',
            appendArrows: 'custom-slick-arrows' + slickIdentifier,
            appendDots: 'custom-slick-dots' + slickIdentifier,
        }
        slick(slickParams);
    });
}

//////// Algoliya searchbar position code
function positionAAPanel() {
    var $search = $('.algolia-search');
    var $panel = $('.aa-Panel');

    if ($search.length && $panel.length) {
        var topOffset = $search.offset().top + 32;

        $panel.css({
            'position': 'absolute',
            'top': topOffset + 'px'
        });
    }
}

// Run after DOM is ready
$(document).ready(function() {
    positionAAPanel();

    $(window).on('scroll resize', function() {
        positionAAPanel();
    });

    $('.algolia-search input').on('input', function() {
        setTimeout(positionAAPanel, 50);
    });

    // MutationObserver fallback for dynamically created .aa-Panel
    const observer = new MutationObserver(positionAAPanel);
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
});
//////// Algoliya searchbar position code
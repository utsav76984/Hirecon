(function ($) {
    "use strict";
    // *******************************
    // All Window Scroll Functions
    // ****************************
    $(window).on("scroll", function () {
        // header sticky
        if ($("header").length) {
            var headerScrollPos = 300;
            var stricky = $(".main-header");
            if ($(window).scrollTop() > headerScrollPos) {
                setTimeout(function () {
                    stricky.addClass("sticky-fixed");
                })
                stricky.addClass("sticky-header--cloned");
            } else if ($(this).scrollTop() <= headerScrollPos) {
                stricky.removeClass("sticky-fixed");
                stricky.removeClass("sticky-header--cloned");
            }
        }
        // Scroll To Top
        handleScrollbar();
        var scrollToTopBtn = ".scroll-to-top";
        if (scrollToTopBtn.length) {
            if ($(window).scrollTop() > 500) {
                $(scrollToTopBtn).addClass("show");
            } else {
                $(scrollToTopBtn).removeClass("show");
            }
        }
    });
    if ($('.header-right-end').length) {
        // mobile nav
        $(".header-right-end").on("click", function () {
            $(".mobile-nav-wrapper").addClass("expanded");
            $("body").addClass("locked");
        });
        $(".mobile-nav-toggler").on("click", function () {
            $(".mobile-nav-wrapper").removeClass("expanded");
            $("body").removeClass("locked");
        });
    }
    // Sidemenu
    if ($('.side-menu').length) {
        $(".side-menu").on("click", function () {
            $(".side-menu-wrapper").addClass("expanded");
            $("body").addClass("locked");
        });
        $(".side-menu-toggler").on("click", function () {
            $(".side-menu-wrapper").removeClass("expanded");
            $("body").removeClass("locked");
        });
    }
    if ($(".mobile-nav-container .mobile-menu-list").length) {
        // mobaile nav bar 
        let dropdownAnchor = $(
            ".mobile-nav-container .mobile-menu-list .menu-item-has-children > a"
        );
        dropdownAnchor.each(function () {
            let self = $(this);
            let toggleBtn = document.createElement("BUTTON");
            toggleBtn.setAttribute("aria-label", "dropdown toggler");
            toggleBtn.innerHTML = "<i class='icon icon-chevron-right'></i>";
            self.append(function () {
                return toggleBtn;
            });
            self.find("button").on("click", function (e) {
                e.preventDefault();
                let self = $(this);
                self.toggleClass("expanded");
                self.parent().toggleClass("expanded");
                self.parent().parent().children("ul").slideToggle();
            });
        });
    }
    /*-- Handle Scrollbar --*/
    function handleScrollbar() {
        const bodyHeight = $("body").height();
        const scrollPos = $(window).innerHeight() + $(window).scrollTop();
        let percentage = (scrollPos / bodyHeight) * 100;
        if (percentage > 100) {
            percentage = 100;
        }
    }
    if ($('.about-box-details-one').length) {
        // about details
        $('.about-box-details-one').each(function () {
            var $details = $(this).find(".about-box-info-one");
            var elementHeight = $details.outerHeight() + 0;
            $details.css("margin-bottom", "-" + elementHeight + "px");
        });
    }
    if ($('.features-counter-one, .service-counter-three').length) {
        //counter
        $('.counter').each(function () {
            $(this).prop('Counter', 0).animate({
                Counter: $(this).text()
            }, {
                duration: 4000,
                easing: 'swing',
                step: function (now) {
                    $(this).text(Math.ceil(now));
                }
            });
        });
    }
    if ($('.why-choose-testimonial-one').length) {
        // testimonial-one slider
        $('.why-choose-testimonial-one').slick({
            speed: 500,
            autoplay: true,
            autoplaySpeed: 5000,
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: false,
            arrows: true,
            prevArrow: '<button type="button" class="slick-prev"><i class="icon icon-left-arrow-1"></i></button>',
            nextArrow: '<button type="button" class="slick-next"><i class="icon icon-right-arrow-1"></i></button>'
        })
    }
    if ($('.testimonial-slider-one').length) {
        // testimonial-one slider
        $('.testimonial-slider-one').slick({
            speed: 500,
            autoplay: true,
            autoplaySpeed: 5000,
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
            arrows: false,
        })
    }
    if ($('.service-slider-three').length) {
        // testimonial-one slider
        $('.service-slider-three').slick({
            speed: 500,
            autoplay: true,
            autoplaySpeed: 5000,
            slidesToShow: 4,
            slidesToScroll: 1,
            dots: false,
            arrows: false,
            responsive: [
                {
                    breakpoint: 1400,
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 1,
                    }
                },
                {
                    breakpoint: 991,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 1
                    }
                },
                {
                    breakpoint:768,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1
                    }
                },
                
            ]
        })
    }
    if ($('.testimonial-slider-two').length) {
        // testimonial-two slider
        $('.testimonial-slider-two').slick({
            speed: 500,
            autoplay: true,
            autoplaySpeed: 5000,
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
            arrows: false,
            variableWidth: true,
        })
    }
    if ($('.brand-slider-two').length) {
        //brand-slider two
        $('.brand-slider-two').slick({
            speed: 5000,
            autoplay: true,
            autoplaySpeed: 0,
            cssEase: 'linear',
            slidesToShow: 6,
            slidesToScroll: 1,
            dots: false,
            arrows: false,
            responsive: [
                {
                    breakpoint: 1400,
                    settings: {
                        slidesToShow: 5,
                        slidesToScroll: 1,
                    }
                },
                {
                    breakpoint: 1199,
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 1
                    }
                },
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 1
                    }
                }
            ]
        })
    }
    // *******************************
    // All Document Ready Functions
    // ****************************
    $(document).ready(function() {
        // On page load, set default active class on .monthly
        if ($('.sweech-box').length) {
            $('.monthly').addClass('active'); // Set default active class on .monthly
            $('.monthly-box').show(); // Show .monthly-box by default
            $('.yearly-box').hide();  // Hide .yearly-box by default
        }
        // On .check-toggle click
        $('.check-toggle').on('click', function() {
            // Toggle the active class on .check-toggle
            $(this).toggleClass('active');  
            // Check if .check-toggle has the active class
            if ($(this).hasClass('active')) {
                // If .check-toggle has 'active', set .yearly as active and .monthly as inactive
                $('.yearly').addClass('active');
                $('.monthly').removeClass('active');
                // Show .yearly-box and hide .monthly-box
                $('.yearly-box').show();
                $('.monthly-box').hide();
            } else {
                // If .check-toggle does not have 'active', set .monthly as active and .yearly as inactive
                $('.monthly').addClass('active');
                $('.yearly').removeClass('active');  
                // Show .monthly-box and hide .yearly-box
                $('.monthly-box').show();
                $('.yearly-box').hide();
            }
        });        
        // On .monthly click
        $('.monthly').on('click', function() {
            // Set .monthly as active and .yearly as inactive
            $('.monthly').addClass('active');
            $('.yearly').removeClass('active');   
            // Show .monthly-box and hide .yearly-box
            $('.monthly-box').show();
            $('.yearly-box').hide();  
            // Remove the active class from .check-toggle
            $('.check-toggle').removeClass('active');
        });
        // On .yearly click
        $('.yearly').on('click', function() {
            // Set .yearly as active and .monthly as inactive
            $('.yearly').addClass('active');
            $('.monthly').removeClass('active');
            // Show .yearly-box and hide .monthly-box
            $('.yearly-box').show();
            $('.monthly-box').hide();
            // Add the active class to .check-toggle
            $('.check-toggle').addClass('active');
        });
        // services js
        $('.services-block .service-category-widget ul').on('click', 'li', function() {
            // Remove 'active' class from all <li> elements
            $('.services-block .service-category-widget ul li').removeClass('active');
        
            // Add 'active' class to the clicked <li>
            $(this).addClass('active');
        });   
    });
    // Hover Image
    if ($('.team-box-one').length) {
        $(".team-box-one").each(function (index) {
            $(this).on("mousemove", function (e) {
                const $linkHoverReveal = $(".team-image-one").eq(index);
                const $linkImage = $(".team-image-one img").eq(index);

                const offset = $(this).offset();
                const mouseX = e.pageX - offset.left;
                const width = $(this).width();

                const leftPosition = (mouseX / width) * 100;

                // Set the styles on mousemove
                $linkHoverReveal.css({
                    "opacity": 1,
                    "transform": "translate(10%, -50%)",
                    "left": leftPosition + "%"
                });

                $linkImage.css("transform", "scale(1, 1)");
            });
            $(this).on("mouseleave", function () {
                const $linkHoverReveal = $(".team-image-one").eq(index);

                $linkHoverReveal.css({
                    "opacity": 0,
                    "transform": "translate(-50%, -50%)",
                    "left": "50%"
                });
            });
        });
    }
    if ($('.theme-btn').length) {
        $('.theme-btn').each(function() {
            var text = $(this).text();  
            var newContent = '';       
            var spaceAdded = false;    
        
            for (var i = 0; i < text.length; i++) {
                var char = text.charAt(i);
                
                if (char === ' ') {
                    if (!spaceAdded) {
                        newContent += '<span class="space"></span>';
                        spaceAdded = true;  
                    }
                } else {
                    newContent += '<span>' + char + '</span>';
                    spaceAdded = false;  
                }
            }
        
            $(this).html(newContent);
        });
    } 
    // *******************************
    // All Window Load Functions
    // ****************************
    $(window).on('load', function () {
        if ($(".preloader").length) {
            $('.preloader').fadeOut(0);
        }
    });    
})
    (window.jQuery);
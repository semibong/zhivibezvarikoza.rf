$(document).ready(function() {
    Fancybox.bind('[data-fancybox]');

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            $('.burger').removeClass('burger-opened');
            $('body').removeClass('noscroll');
            window.scroll(0, scrollTop);

            if (targetElement) {
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                const startPosition = window.pageYOffset;
                const distance = targetPosition - startPosition;
                const duration = 800;

                let startTimestamp = null;

                function animation(timestamp) {
                    if (!startTimestamp) startTimestamp = timestamp;

                    const elapsed = timestamp - startTimestamp;
                    const progress = Math.min(elapsed / duration, 1);
                    const easeInOut = progress < 0.5
                    ? 2 * progress * progress
                    : -1 + (4 - 2 * progress) * progress;

                    window.scrollTo(0, startPosition + distance * easeInOut);

                    if (elapsed < duration) {
                        window.requestAnimationFrame(animation);
                    }
                }
            }

            window.requestAnimationFrame(animation);
        });
    });

    let scrollTop = 0;
    window.addEventListener('scroll', function () {
        if (!$('body').hasClass('noscroll')) {
            scrollTop = window.scrollY;
        }
    });

    $('.header__burger-btn').on('click', function () {
        const burger = $('.burger');
        const body = $('body');
        
        burger.toggleClass('burger-opened');

        if (burger.hasClass('burger-opened')) {
            body.addClass('noscroll');
            body.css('top', `-${scrollTop}px`);
        } else {
            body.removeClass('noscroll');
            window.scroll(0, scrollTop);
        }
    });

    $('.burger__close').on('click', function () {
        $('.burger').removeClass('burger-opened');
        $('body').removeClass('noscroll');
        window.scroll(0, scrollTop);
    });

    $(document).on('scroll', function() {
        if ($(window).scrollTop() >= 800) {
            $('.up').removeClass('up-invisible');
        } else {
            $('.up').addClass('up-invisible');
        }
    });

    $('.up').on('click', () => {
        const body = $("html, body");
        body.animate({
            scrollTop: 0
        }, 500, 'swing');
    });

    $(document).on('scroll', function() {
        let scrollTop = $(window).scrollTop();
        let docHeight = $(document).height();
        let winHeight = $(window).height();
        let scrollBottom = scrollTop + winHeight;
        
        if (scrollBottom >= docHeight - 900) {
            $('.bottom-bar').addClass('bottom-bar-invisible');
        } else {
            $('.bottom-bar').removeClass('bottom-bar-invisible');
        }
    });

    if ($('.sections').length) {
        $('.sections__item').on('click', function() {
            $('.sections__item').removeClass('active');
            $(this).addClass('active');
        });
    }

    if ($('.specialists').length) {
        const specialistsSlider = new Swiper('.specialists__slider .swiper', {
            speed: 1000,
            slidesPerView: 'auto',
            spaceBetween: 20,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
            },
            navigation: {
                prevEl: '.specialists__slider .slider-arrow-prev',
                nextEl: '.specialists__slider .slider-arrow-next'
            },
            pagination: {
                el: '.specialists__slider .slider-progressbar',
                type: 'progressbar'
            },
            breakpoints: {
                993: {
                    slidesPerView: 4
                }
            }
        });
    }

    if ($('.results').length) {
        const resultsSlider = new Swiper('.results__slider .swiper', {
            speed: 1000,
            slidesPerView: 'auto',
            spaceBetween: 20,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
            },
            navigation: {
                prevEl: '.results__slider .slider-arrow-prev',
                nextEl: '.results__slider .slider-arrow-next'
            },
            pagination: {
                el: '.results__slider .slider-progressbar',
                type: 'progressbar'
            },
            breakpoints: {
                993: {
                    slidesPerView: 3
                }
            }
        });
    }

    if ($('.reviews').length) {
        const reviewsSlider = new Swiper('.reviews__slider .swiper', {
            speed: 1000,
            slidesPerView: 'auto',
            spaceBetween: 20,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
            },
            navigation: {
                prevEl: '.reviews__slider .slider-arrow-prev',
                nextEl: '.reviews__slider .slider-arrow-next'
            },
            pagination: {
                el: '.reviews__slider .slider-progressbar',
                type: 'progressbar'
            }
        });

        function reviewsSliderHandler() {
            if (window.outerWidth > 992) {
                reviewsSlider.disable();
            } else {
                reviewsSlider.enable();
            }
        }

        reviewsSliderHandler();
        $(window).on('resize', reviewsSliderHandler);
    }

    if ($('.faq').length) {
        $('.faq__item-question').on('click', function() {
            const item = $(this).parent();
            item.toggleClass('active');

            if (item.hasClass('active')) {
                $(this).next().slideDown(300);
            } else {
                $(this).next().slideUp(300);
            }
        });
    }

    if ($('.articles').length) {
        const articlesSlider = new Swiper('.articles__slider .swiper', {
            speed: 1000,
            slidesPerView: 'auto',
            spaceBetween: 20,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
            },
            navigation: {
                prevEl: '.articles__slider .slider-arrow-prev',
                nextEl: '.articles__slider .slider-arrow-next'
            },
            pagination: {
                el: '.articles__slider .slider-progressbar',
                type: 'progressbar'
            },
            breakpoints: {
                993: {
                    slidesPerView: 3,
                    spaceBetween: 24
                }
            }
        });
    }

    if ($('.documents').length) {
        const documentsSlider = new Swiper('.documents__slider .swiper', {
            speed: 1000,
            slidesPerView: 4,
            spaceBetween: 15,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
            },
            navigation: {
                prevEl: '.documents__slider .slider-arrow-prev',
                nextEl: '.documents__slider .slider-arrow-next'
            },
            pagination: {
                el: '.documents__slider .slider-progressbar',
                type: 'progressbar'
            }
        });

        function documentsSliderHandler() {
            if (window.outerWidth > 992) {
                documentsSlider.enable();
            } else {
                documentsSlider.disable();
            }
        }

        documentsSliderHandler();
        $(window).on('resize', documentsSliderHandler);
    }
});
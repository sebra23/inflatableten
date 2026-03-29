var $j = jQuery.noConflict();

var lastScrollTop = 0;

var closest_content_page_toc_element = null;

var dd_hs_v2__has_started = false;

$j( document ).ready( function($) {

	//$j("body").addClass("mob-nav-active"); // DEBUG

	var langValue = $("html").attr("lang").toLowerCase().split("-")[0];
	$j("body").addClass("site-lang-" + langValue);

	// Enable lazyload script
	$j('.lazy').lazyload();

	// Enable fancybox
	Fancybox.bind("[data-fancybox]");

	
	// If url contains hash, scroll to element
	if( window.location.hash !== ''  ) {

		var hash = window.location.hash;

		if( hash.length > 1 && $j(hash).length > 0 )
			scrollToElement(hash);
	}


	// Add class to element if is in viewport
	$j('.animated-view').each(function() {
	 
		if( isInViewport( $j(this) ) ) {
	
			$j(this).addClass('in-view');
	
		} else {
	
			$j(this).removeClass('in-view');
		}
	
	});


	// Animated scroll to element (anchor linking)
	$j('.anchor-link, .anchor-link-wrap a').click( function() {

		var target 			= $j(this).attr('href'); 
		scrollToElement(target);	
		return false;

	});

	$j('.mob-links ul li a, .mobile-navigation__menu-wrap ul li a').click(function(){ 
		$j('body').removeClass('mob-nav-active');
	});
	

	// Responsive video wrapper activate
	$j('.responsive-video-wrapper .play-button').on( 'click', function( button ) {

		button.preventDefault();
		var iframe  =  $j(this).parent().find( '.lazy-iframe' );

		iframe.attr( 'src', iframe.data( 'src' ) );
		$j(this).parent().addClass( 'clicked' );
		$j(this).parent().find( '.fa-play' ).fadeOut(200);
		$j(this).fadeOut( 2000 );
		
		return false;

	});

	if( $j(".flex-recent-projects .projects-container li").length > 0 ) {
			
			$j(".flex-recent-projects .projects-container li").hover(function() {
				if($j(window).width() > 750) {
					$j(this).parent().find("li").each(function() {
						$j(this).removeClass("active");
					});
					$j(this).addClass("active");
				}
			});
			
			$j(".flex-recent-projects .projects-container li").on("click", function() {
				if($j(window).width() < 751) {
					var clickedItem = parseInt($j(this).attr("data-project"));
					$j(".flex-recent-projects .projects-container li").each(function() {
						if (parseInt($j(this).attr("data-project")) != clickedItem) {
							$j(this).removeClass("active");
							$j(this).find(".project-content").slideUp();
						}
					});
					$j(this).addClass("active");
					$j(this).find(".project-content").slideDown();
				}
			});

	}

	dd_update_check_form_filled();

	$j(".faq-container .single-faq").on("click", function() {
		var clickedItem = parseInt($j(this).attr("data-faq-item"));
		$j(".faq-container .single-faq").each(function() {
			if(parseInt($j(this).attr("data-faq-item")) != clickedItem) {
				$j(this).removeClass("active");
				$j(this).find(".answer").slideUp();
			}
		});
		$j(this).toggleClass("active");
		$j(this).find(".answer").stop().slideToggle();
	});

	$j(".product-collapsibles .product-container-properties .label").on("click", function() {
		$j(this).closest(".product-collapsibles").find(".product-container-properties").each(function() {
			$j(this).removeClass("active");
			$j(this).find(".properties-container").stop().slideUp();
		});

		$j(this).closest(".product-container-properties").addClass("active");
		$j(this).closest(".product-container-properties").find(".properties-container").stop().slideDown();
	});

	//Trigger scroll window
	$j(window).resize(function() {
		windowResize();
	});

	windowResize();

	//Trigger scroll window
	$j(window).scroll( function() {
		windowScroll();
	});

	windowScroll();

	// Track whatsapp click event
	$('.header-url.phone').on('click', function(){
		dataLayer.push({
			'event': 'clickTel',
			'phoneNumber': '+31742340505',
		});
	});
	
	// Track whatsapp click event
	$('.header-url.email').on('click', function(){
		dataLayer.push({
			'event': 'clickEmail',
			'email': 'info@ebstructures.com',
		});
	});
	
});

function windowResize() {
    if($j(window).width() < 1023) {
        dd_hs_v2.start();
    } else if($j(window).width() > 1022) {
        dd_hs_v2.stop();
    }
}

var dd_hs_v2__func = function() {

	var self = this;

	this.start = function() {

		this.data.elements.each(function() {
			var dd_hs_v2__width = $j(this).find('.dd-hs-v2-usps-original').width();
			if(!$j(this).find('.dd-hs-v2-usps-clone').length) {
				$j(this).find('.dd-hs-v2-usps-original').clone().addClass("dd-hs-v2-usps-clone").removeClass("dd-hs-v2-usps-original").appendTo($j(this));
			}

			$j(this).find('.dd-hs-v2-usps-original').css("left", "0px");
			$j(this).find('.dd-hs-v2-usps-clone').css("left", dd_hs_v2__width + "px");
		});

		self.stop();
		self.data.status = 'running';
		self.loop();

		return 'The scroller has started';
	}

	this.loop = function() {

		self.data.elements.each(function() {
	
			var refresh = true;
	
			var dd_hs_v2__width = ( $j(this).find('.dd-hs-v2-usps-original').length ? $j(this).find('.dd-hs-v2-usps-original').outerWidth(true) : false );
			var dd_hs_v2__original_left = ( $j(this).find('.dd-hs-v2-usps-original').length ? $j(this).find('.dd-hs-v2-usps-original').offset().left : false );
			var dd_hs_v2__clone_left = ( $j(this).find('.dd-hs-v2-usps-clone').length ? $j(this).find('.dd-hs-v2-usps-clone').offset().left : false );
	
			if( dd_hs_v2__width === false || dd_hs_v2__original_left === false || dd_hs_v2__clone_left === false ) {
				return;
			}
	
			if(dd_hs_v2__original_left < 0) {
				if(dd_hs_v2__original_left < ( dd_hs_v2__width * -1 ) ) {
					$j(this).find('.dd-hs-v2-usps-original').css("left", (dd_hs_v2__width) + "px");
					refresh = false;
				}
			}
			if(dd_hs_v2__clone_left < 0) {
				if(dd_hs_v2__clone_left < ( dd_hs_v2__width * -1 ) ) {
					$j(this).find('.dd-hs-v2-usps-clone').css("left", (dd_hs_v2__width) + "px");
					refresh = false;
				}
			}
	
			if(refresh) {
				$j(this).find('.dd-hs-v2-usps-original').css("left", (dd_hs_v2__original_left - 1.5) + "px");
				$j(this).find('.dd-hs-v2-usps-clone').css("left", (dd_hs_v2__clone_left - 1.5) + "px");
			}
			
		});
		
		self.data.loop = window.requestAnimationFrame(self.loop);
	}

	this.stop = function() {
		self.data.status = 'idle';
		window.cancelAnimationFrame(self.data.loop);

		return 'The scroller has been stopped';
	}

	this.data = {
		'status' : 'idle',
		'loop' : null,
		'elements' : $j(".dd-hs-v2"),
	};

}

var dd_hs_v2 = new dd_hs_v2__func();

function dd_update_check_form_filled() {
	$j(".gform_wrapper .gform_fields .gfield").each(function() {
		var gfield = this;

		var field = $j(gfield).find("input, textarea");

		$j(field).on("input", function() {
			dd_check_form_filled(gfield, field);
		});

		dd_check_form_filled(gfield, field);
	});
}

function dd_check_form_filled(gfield, field) {
	if($j(field).val() == '') {
		$j(gfield).removeClass('dd-field-filled');
	} else {
		$j(gfield).addClass('dd-field-filled');
	}

	if($j(field).prop('nodeName') == 'TEXTAREA') {
		$j(field).css("height", 45);
		$j(field).css("height", $j(field).prop('scrollHeight'));
	}
}

// Handler of when another color is clicked
function design_3d_change_color(color_button) {
	var image_key = 'image-' + $j(color_button).attr("data-image");

	$j(color_button).closest(".color-controls").find(".active").removeClass("active"); // Remove "active" class of current active color
	$j(color_button).addClass('active'); // Add "active" class on clicked color

	$j(color_button).closest('.flex-create-your-3d-design').find(".bg-image.active").removeClass('active'); // Remove "active" class of current active image
	$j(color_button).closest('.flex-create-your-3d-design').find(".bg-image[data-key='" + image_key + "']").addClass("active"); // Add "active" class on clicked color image
}

// Handler of when another type is selected
function design_3d_change_type(select) {
	$j(select).closest(".controls-container").find(".color-controls.active").removeClass('active'); // Remove "active" class of current active color-control
	$j(select).closest(".controls-container").find(".color-controls[data-key='" + $j(select).val() + "']").addClass('active'); // Add "active" class to selected color-control

	var image_key = 'image-' + $j(select).closest(".controls-container").find(".color-controls.active").find(".single-color:first-child").attr("data-image"); // Get the image_key of first color in the selected color-control
	$j(select).closest(".controls-container").find(".color-controls.active").find(".single-color.active").removeClass("active"); // Remove "active" class of current active color in the current active color-control
	$j(select).closest(".controls-container").find(".color-controls.active").find(".single-color:first-child").addClass("active"); // Add "active" class to the first color in current color-controls 

	$j(select).closest('.flex-create-your-3d-design').find(".bg-image.active").removeClass('active'); // Remove "active" class to current active image
	$j(select).closest('.flex-create-your-3d-design').find(".bg-image[data-key='" + image_key + "']").addClass("active"); // Add "active" class to the image with the image_key of first color in the selected color-control
}

function update_last_direction_scrolled() {
    var st = $j(this).scrollTop();
    
    if (Math.abs(st - lastScrollTop) > 400) {  // Check if the scroll offset is more than 400px
        if (st > lastScrollTop) {
            $j("body").removeClass("last-direction-scrolled-up");
            $j("body").addClass("last-direction-scrolled-down");
        } else {
            $j("body").removeClass("last-direction-scrolled-down");
            $j("body").addClass("last-direction-scrolled-up");
        }
        lastScrollTop = st;
    }
}

// Selectbox to URL
function selectToUrl( elem ) {

	url = $j(elem).val();
	if( url !== '' ) {
		window.location.href = url;
	}
}


// Toggle mobile navigation
function toggleMobNav() {

	$j('body').toggleClass('mob-nav-active');

}

function update_content_page_toc() {
	if($j(".content-page-toc").length > 0) {
		var contentPageToc = $j(".content-page-toc");
		//var distanceFromTop = $j(".content-page-toc").offset().top - $j(window).scrollTop();
		var minDistance = Number.MAX_VALUE;
		
		$j(".content-page-title").each(function(i, val) {
			var currentElement = $j(val);
			var distance = Math.abs(currentElement.offset().top - contentPageToc.offset().top);

			if (distance < minDistance) {
				minDistance = distance;
				closest_content_page_toc_element = currentElement;
			}
		});
		
		$j('.content-page-toc li').each(function() {
			$j(this).removeClass('active');
		});
		$j('.content-page-toc li[data-toc-id="' + $j(closest_content_page_toc_element).attr("id") + '"]').addClass("active");
	}
}

// Functions to execute by scrollv
function windowScroll() {

	update_last_direction_scrolled();

	update_content_page_toc();

	var scrollPosition = $j(window).scrollTop();

	// Set scrolled class on body after scrolled
	if( scrollPosition > 0 ) {
		$j('body').addClass('scrolled');
	} else {
		$j('body').removeClass('scrolled');
	}

	// Add class to element if is in viewport
	$j('.animated-view').each(function() {
	 
		if( isInViewport( $j(this) ) ) {
	
			$j(this).addClass('in-view');
	
		} else {
	
			$j(this).removeClass('in-view');
		}
	
	});

}


// Scroll to function
function scrollToElement(target) {

	var headerHeight	= ( $j('.nav-bar').outerHeight() + 80 );
	var newPos 			= 0;

	if( target === parseInt( target, 10 ) ) {
		newPos = target;
	} else {
		newPos = jQuery(target).offset().top;
	}

	newPos = newPos - headerHeight;
	$j("html, body").animate({ scrollTop: newPos }, 1000);

	return false;

}

// Toggle mobile submenu
function toggleMobNavItem( button ) {

	var button = $j(button);
	var subMenu = button.parent().next();

	button.toggleClass('active');
	subMenu.slideToggle('fast');

}


function toggleAnswer( el ) {

	$j(el).toggleClass('active').parent().next().slideToggle('fast');

}


// Check if element is in viewport
function isInViewport( elem ) {

	var elementTop 		= $j(elem).offset().top;
	var elementBottom 	= elementTop + $j(elem).outerHeight();
	var viewportTop 	= $j(window).scrollTop();
	var viewportBottom 	= viewportTop + $j(window).height();

	return elementBottom > viewportTop && elementTop < viewportBottom;

}

var products_summary_images_swiper = new Swiper('.products-images-swiper', {
	slidesPerView: 1,
	loop: false,
	spaceBetween: 0,
	pagination: {
		el: ".products-images-pagination",
		clickable: true,
	},
});

var featured_products_swiper = new Swiper('.featured-products-swiper', {
	slidesPerView: 1.1,
	loop: false,
	spaceBetween: 10,
	scrollbar : {
		el: '.featured-products-pagination',
		hide: false,
		draggable: true,
		snapOnRelease: false,
	},
	breakpoints: {
		640: {
			slidesPerView: 'auto',
			spaceBetween: 20,
		},
		1023: {
			slidesPerView: 'auto',
			spaceBetween: 40,
		},
	},
});

var testimonials_swiper = new Swiper(".testimonials-swiper", {
	effect: "coverflow",
	grabCursor: true,
	centeredSlides: true,
	slidesPerView: 1.2,
	initialSlide: 0,
	spaceBetween: -1,
	coverflowEffect: {
		rotate: 0,
		stretch: 0,
		depth: 0,
		modifier: 1.5,
		slideShadows: false,
	},
	scrollbar : {
		el: '.testimonials-pagination',
		hide: false,
		draggable: true,
		snapOnRelease: false,
	},
	breakpoints: {
		1023: {
			initialSlide: 1,
			slidesPerView: 'auto',
			coverflowEffect: {
				depth: 90,
			},
		},
		640: {
			initialSlide: 1,
			slidesPerView: 1.4,
			coverflowEffect: {
				depth: 130,
			},
		},
	},
});

var images_slider_swiper = new Swiper('.images-slider-swiper', {
	slidesPerView: "auto",
	loop: false,
	spaceBetween: 10,
	scrollbar : {
		el: '.images-slider-pagination',
		hide: false,
		draggable: true,
		snapOnRelease: false,
	},
	breakpoints: {
		640: {
			spaceBetween: 20,
		},
		1023: {
			spaceBetween: 40,
		},
	},
});

var brands_slider_swiper = new Swiper('.brand-slider-swiper', {
	slidesPerView: 3,
	loop: false,
	spaceBetween: 15,
	breakpoints: {
		640: {
			spaceBetween: 22,
			slidesPerView: 4,
		},
		1023: {
			spaceBetween: 30,
			slidesPerView: 5,
		},
	},
});
var $j = jQuery.noConflict();

$j( document ).ready( function($) {

	// Check dif cart has products with Ajax
	if( $j('a.cart-button').length > 0 ) {

		var data = { 'action': 'load_woo_cart' };
		
		$j.post( woocommerce_params.ajax_url, data, function( response ) {

			$j( '.cart-button' ).each(function() {

				$j(this).append( response );
				setTimeout(function() {
					$j( '.cart-button').each(function() {
						$j(this).addClass('loaded');
					});
				}, 300);

			});

		});
	}

	wrapNumberFields();

	enableUpdateCartButton();

});



// Script trigger after Ajax update cart
$j( document.body ).on( 'updated_cart_totals', function(){
   	
   	wrapNumberFields();

   	enableUpdateCartButton();

});



// Function always enable update cart button
function enableUpdateCartButton() {
	$j('button[name="update_cart"]').removeAttr('disabled').removeAttr('aria-disabled');
}


// Input type="number" functions
function wrapNumberFields() {

	// Optimize number field layout
	$j('input[type="number"]').each(function() {
		if( !$j(this).parent().hasClass('input-number-wrap') && !$j(this).is('#billing_house_number') ) {
			$j(this).wrap('<div class="input-number-wrap"></div>');
			$j('<span class="number-plus" onclick="numberUp(this);">+</span>').insertAfter($j(this));
			$j('<span class="number-min" onclick="numberDown(this);">-</span>').insertBefore($j(this));
		}
	});

}

function numberUp(button) {
	const currentVal = parseInt($j(button).prev().val());
	$j(button).prev().val( currentVal + 1 );
	$j('body').trigger( 'productdetail_variations_form_update_price' );
}

function numberDown(button) {
	const currentVal = parseInt($j(button).next().val());
	const newVal = 1;
	if( currentVal <= 1 ) {
		$j(button).next().val( ( $j(button).next().attr('data-min') ? $j(button).next().attr('data-min') : 1 ) );
	} else {
		$j(button).next().val( currentVal - 1 );
	}
	$j('body').trigger( 'productdetail_variations_form_update_price' );
}
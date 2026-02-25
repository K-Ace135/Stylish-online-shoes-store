(function ($) {

  "use strict";

  // init jarallax parallax
  var initJarallax = function () {
    jarallax(document.querySelectorAll(".jarallax"));

    jarallax(document.querySelectorAll(".jarallax-img"), {
      keepImg: true,
    });
  }

  // input spinner
  var initProductQty = function(){

    $('.product-qty').each(function(){

      var $el_product = $(this);
      var quantity = 0;

      $el_product.find('.quantity-right-plus').click(function(e){
          e.preventDefault();
          var quantity = parseInt($el_product.find('.quantity').val());
          $el_product.find('.quantity').val(quantity + 1);
      });

      $el_product.find('.quantity-left-minus').click(function(e){
          e.preventDefault();
          var quantity = parseInt($el_product.find('.quantity').val());
          if(quantity>0){
            $el_product.find('.quantity').val(quantity - 1);
          }
      });

    });

  }

  // init Chocolat light box
	var initChocolat = function () {
		Chocolat(document.querySelectorAll('.image-link'), {
			imageSize: 'contain',
			loop: true,
		})
	}

  // Animate Texts
  var initTextFx = function () {
    $('.txt-fx').each(function () {
      var newstr = '';
      var count = 0;
      var delay = 0;
      var stagger = 10;
      var words = this.textContent.split(/\s/);
      
      $.each( words, function( key, value ) {
        newstr += '<span class="word">';

        for ( var i = 0, l = value.length; i < l; i++ ) {
          newstr += "<span class='letter' style='transition-delay:"+ ( delay + stagger * count ) +"ms;'>"+ value[ i ] +"</span>";
          count++;
        }
        newstr += '</span>';
        newstr += "<span class='letter' style='transition-delay:"+ delay +"ms;'>&nbsp;</span>";
        count++;
      });

      this.innerHTML = newstr;
    });
  }

  $(document).ready(function () {

    initProductQty();
    initJarallax();
    initChocolat();
    initTextFx();

    $(".user-items .search-item").click(function () {
      $(".search-box").toggleClass('active');
      $(".search-box .search-input").focus();
    });
    $(".close-button").click(function () {
      $(".search-box").toggleClass('active');
    });

    var breakpoint = window.matchMedia('(max-width:61.93rem)');

    if (breakpoint.matches === false) {
      
      var swiper = new Swiper(".main-swiper", {
        slidesPerView: 1,
        spaceBetween: 48,
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        breakpoints: {
          900: {
            slidesPerView: 2,
            spaceBetween: 48,
          },
        },
      });

      // homepage 2 slider
      var swiper = new Swiper(".thumb-swiper", {
        direction: 'horizontal',
        slidesPerView: 6,
        spaceBetween: 6,
        breakpoints: {
          900: {
            direction: 'vertical',
            spaceBetween: 6,
          },
        },
      });
      var swiper2 = new Swiper(".large-swiper", {
        spaceBetween: 48,
        effect: 'fade',
        slidesPerView: 1,
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        thumbs: {
          swiper: swiper,
        },
      });

    }

    // product single page
    var thumb_slider = new Swiper(".product-thumbnail-slider", {
      slidesPerView: 5,
      spaceBetween: 10,
      // autoplay: true,
      direction: "vertical",
      breakpoints: {
        0: {
          direction: "horizontal"
        },
        992: {
          direction: "vertical"
        },
      },
    });

    // product large
    var large_slider = new Swiper(".product-large-slider", {
      slidesPerView: 1,
      // autoplay: true,
      spaceBetween: 0,
      effect: 'fade',
      thumbs: {
        swiper: thumb_slider,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });

    

  }); // End of a document

  $(window).load(function(){
    $('.preloader').fadeOut();
  });

})(jQuery);

$(document).ready(function() {

  // --- 1. Check Logged-In State on Page Load ---
  if (localStorage.getItem('isLoggedIn') === 'true') {
    // If logged in, change the User Icon to act as a Logout button
    var userIcon = $('.user-items a[data-bs-target="#modallogin"]');
    
    // Remove the modal triggers and change functionality
    userIcon.removeAttr('data-bs-toggle');
    userIcon.removeAttr('data-bs-target');
    userIcon.attr('href', '#');
    userIcon.attr('id', 'logout-btn');
    userIcon.attr('title', 'Logout');

    // Add logout functionality
    $(document).on('click', '#logout-btn', function(e) {
      e.preventDefault();
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('userEmail');
      alert('You have been logged out successfully.');
      window.location.reload(); // Reload to reset the UI
    });
  }

  // --- 2. Validation Regex Patterns ---
  // standard email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
  // Minimum 6 characters, at least 1 number
  const passwordRegex = /^(?=.*\d).{6,}$/; 


  // --- 3. Handle Login Form ---
  $('#login-submit-btn').on('click', function(e) {
    e.preventDefault();
    
    // Grab values (your template uses name="username" for the email field)
    var email = $('#login-form input[name="username"]').val();
    var password = $('#login-form input[name="password"]').val();

    // Validate Email
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Validate Password
    if (!passwordRegex.test(password)) {
      alert("Invalid password. Password must be at least 6 characters long and include at least one number.");
      return;
    }

    // Simulate successful login by saving to local storage
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userEmail', email);
    
    alert("Login successful! Redirecting...");
    
    // Redirect to home page
    window.location.href = 'index.html';
  });


  // --- 4. Handle Register Form ---
  $('#register-form').on('submit', function(e) {
    e.preventDefault();
    
    var email = $('input[name="email"]').val();
    var password = $('input[name="password"]').val();
    var confirmPassword = $('input[name="confirm_password"]').val();

    // Validate Email
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Validate Password
    if (!passwordRegex.test(password)) {
      alert("Password must be at least 6 characters long and include at least one number.");
      return;
    }

    // Check if passwords match
    if(password !== confirmPassword) {
      alert("Passwords do not match. Please try again.");
      return;
    }

    // Simulate successful registration & auto-login
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userEmail', email);

    alert("Registration successful! Logging you in...");
    
    // Redirect to home page
    window.location.href = 'index.html';
  });

});
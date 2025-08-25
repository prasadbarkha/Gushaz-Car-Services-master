(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner(0);
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 200) {
            $('.sticky-top').addClass('shadow-sm').css('top', '0px');
        } else {
            $('.sticky-top').removeClass('shadow-sm').css('top', '-100px');
        }
    });


    // Car Categories
    $(".categories-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        dots: false,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="fas fa-chevron-left"></i>',
            '<i class="fas fa-chevron-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:1
            },
            992:{
                items:2
            },
            1200:{
                items:3
            }
        }
    });


    // testimonial carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        center: false,
        dots: true,
        loop: true,
        margin: 25,
        nav : false,
        navText : [
            '<i class="fa fa-angle-right"></i>',
            '<i class="fa fa-angle-left"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:1
            },
            992:{
                items:2
            },
            1200:{
                items:2
            }
        }
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 5,
        time: 2000
    });


   // Back to top button
   $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
        $('.back-to-top').fadeIn('slow');
    } else {
        $('.back-to-top').fadeOut('slow');
    }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });

  
$(document).ready(function () {
  function showError(input, message) {
    const $input = $(input);
    const $parent = $input.closest(".col-12");
    $parent.find(".form-control-error").remove();
    $parent.append(`<div class="form-control-error text-danger mt-1" style="font-size: 0.85em;">${message}</div>`);
  }

  function clearError(input) {
    const $input = $(input);
    const $parent = $input.closest(".col-12");
    $parent.find(".form-control-error").remove();
  }

  function validateField($input) {
    const name = $input.attr("name");
    const value = $input.val().trim();

    switch (name) {
      case "fullName":
        const fullNameRegex = /^[A-Za-z\s]{1,100}$/;
        if (!value) {
          showError($input, "Full Name is required.");
          return false;
        } else if (!fullNameRegex.test(value)) {
          showError($input, "Only letters and spaces allowed, max 100 characters.");
          return false;
        }
        break;

      case "number":
        if (!value) {
          showError($input, "Phone number is required.");
          return false;
        }
        break;

       case "carType":
  if (!value || value.trim() === "") {
    showError($select, "Car Type is required.");
    return false;
  }
  break;
  
      case "pickupLocation":
        if (!value) {
          showError($input, "Pickup location is required.");
          return false;
        }
        break;

      case "dropoffLocation":
        if (!value) {
          showError($input, "Drop-off location is required.");
          return false;
        }
        break;

      case "pickupDate":
        if (!value) {
          showError($input, "Pickup date is required.");
          return false;
        }
        break;

      case "pickupTime":
        if (!value) {
          showError($input, "Pickup time is required.");
          return false;
        }
        break;

      case "dropoffDate":
        if (!value) {
          showError($input, "Drop-off date is required.");
          return false;
        }
        break;

      case "dropoffTime":
        if (!value) {
          showError($input, "Drop-off time is required.");
          return false;
        }
        break;
    }

    clearError($input);
    return true;
  }

  // Validate inputs on blur
  $('#carReservationForm input, #carReservationForm select').on('blur change input', function () {
    validateField($(this));
  });

  $("#carReservationForm").submit(async function (e) {
    e.preventDefault();

    $(".form-control-error").remove();

    const $inputs = $('#carReservationForm input, #carReservationForm select');
    let isValid = true;

    $inputs.each(function () {
      const valid = validateField($(this));
      if (!valid) isValid = false;
    });

    const fullName = $('input[name="fullName"]').val().trim();
    const number = $('input[name="number"]').val().trim();
    const carType = $('select[name="carType"]').val();
    const pickupLocation = $('input[name="pickupLocation"]').val().trim();
    const dropoffLocation = $('input[name="dropoffLocation"]').val().trim();
    const pickupDate = $('input[name="pickupDate"]').val();
    const pickupTime = $('input[name="pickupTime"]').val();
    const dropoffDate = $('input[name="dropoffDate"]').val();
    const dropoffTime = $('input[name="dropoffTime"]').val();

    if (!carType || carType === "Select Your Car type") {
      showError('select[name="carType"]', "Please select a car type.");
      isValid = false;
    } else {
      clearError('select[name="carType"]');
    }

    if (!isValid) return;

    const formData = {
      fullName,
      number,
      carType,
      pickupLocation,
      dropoffLocation,
      pickupDate,
      pickupTime,
      dropoffDate,
      dropoffTime,
    };

    const $submitBtn = $("#reservationSubmitBtn");
    const originalText = $submitBtn.text();

    $submitBtn.prop("disabled", true).text("Submitting...");

    try {
      const response = await fetch("https://gushaztourscarrentalsbackend.gushaztourscarrentals.com/api/car-reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        alert("Your request has been submitted successfully. We will get back to you soon!");
        document.getElementById("carReservationForm").reset();
      } else {
        alert("Reservation failed: " + (result.message || "Server error"));
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
      console.error("Error:", error);
    } finally {
      $submitBtn.prop("disabled", false).text(originalText);
    }
  });
});




    $("#subscribe").submit(async function (e) {
        e.preventDefault()
        const subscribeEmail = $('input[name="subscribeEmail"]').val().trim();
        
         try {
        const response = await fetch("https://gushaztourscarrentalsbackend.gushaztourscarrentals.com/api/contact/UserSubcribe", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({email:subscribeEmail}),
        });

        const result = await response.json();

        if (response.ok) {
           
            alert("Thank you for Subscribing our NewsLetter");
document.getElementById("subscribe").reset();
        } else {
            console.error("subscription failed failed:", result);
            alert("subscription failed: " + (result.message || "Server error"));
             document.getElementById("subscribe").reset();
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Something went wrong. Please try again.");
    } 
    })


    $('#contactUsForm').on('submit', function (e) {
      e.preventDefault();

      const name = $('#name').val().trim();
      const email = $('#email').val().trim();
      const phone = $('#phone').val().trim();
      const project = $('#project').val().trim();
      const subject = $('#subject').val().trim();
      const message = $('#message').val().trim();

      if (!name || !email || !phone || !project || !subject || !message) {
        alert("Please fill in all fields.");
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      const phoneRegex = /^[0-9+\-\s]{7,15}$/;
      if (!phoneRegex.test(phone)) {
        alert("Please enter a valid phone number.");
        return;
      }

      const formData = {
        name,
        email,
        phone,
        project,
        subject,
        message
      };

      alert("Form submitted:", formData); // Replace this with AJAX if needed

      
    });


})(jQuery);


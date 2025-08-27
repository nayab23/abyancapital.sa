jQuery(document).ready(function () {


            jQuery('#hdn_percent').val('0.12');
            jQuery('#btn_agg').addClass('active_btn');



            //jQuery('#error_msg').hide();	
            //jQuery('#div_amount').hide();

            draw_chart();

        });

        jQuery(".cls-home-calc").change(function () {

            jQuery('#div_amount1').hide();



        });

        function set_percent(percent) {
            //jQuery('#error_msg').hide();

            jQuery('.btn_percent').removeClass('active_btn');

            if (percent == "0.18") {
                jQuery("#btn_jawda").addClass("active_btn");
            } else if (percent == "0.12") {
                jQuery("#btn_agg").addClass("active_btn");
            } else if (percent == "0.08") {
                jQuery("#btn_ba").addClass("active_btn");
            } else if (percent == "0.04") {
                jQuery("#btn_con").addClass("active_btn");
            } else if (percent == "0.056") {
                jQuery("#btn_cash").addClass("active_btn");
            }

            jQuery('#hdn_percent').val(percent);

            var dep = jQuery('#deposit').val();
            var per_month = jQuery('#monthly').val();

            if (dep <= 0 || per_month <= 0) {
                //	jQuery('#error_msg').show();
            }

            draw_chart();
        }

        function addThousandSeparator(value) {
            var result = ('' + value).replace(/^(-?\d+)(\d{3})/, '$1,$2');
            return value == result ? result : addThousandSeparator(result);
        }
        var chartInstance;

        function draw_chart() {
            var dep = jQuery('#deposit').val();
            var per_month = jQuery('#monthly').val();


            //jQuery('#div_amount').hide();

            if (chartInstance) {
                chartInstance.destroy();
            }

            dep = parseInt(dep.replace(/,/g, ""));

            per_month = parseInt(per_month.replace(/,/g, ""));

            var total_deposit = 0;
            var total_return = 0;
            if (dep > 0 && per_month >= 0) {
                //jQuery('#error_msg').hide();

                var portfolio_return = jQuery('#hdn_percent').val();

                if (portfolio_return == "") {
                    return false;
                }

                const mobileThreshold = 768;
                // Get the current screen width
                const screenWidth = window.innerWidth;
                var charts_years = 10;
                if (screenWidth <= mobileThreshold) {
                    charts_years = 7;
                }

                var account_value = parseInt(dep);
                per_month = parseInt(per_month);
                portfolio_return = parseFloat(portfolio_return);

                const per_year_names_arr = [];
                const per_year_arr = [];
                var currentYear = new Date().getFullYear();

                for (let i = 1; i <= charts_years; i++) {
                    var per_year = 0;

                    for (let j = 1; j <= 12; j++) {
                        account_value = (account_value + per_month) * (1 + (portfolio_return / 12));
                        total_deposit = total_deposit + per_month;

                    }
                    var per_year_round = account_value.toFixed(0);
                    per_year_round = per_year_round.toLocaleString();
                    //per_year_names_arr.push(currentYear + " سنة");
                    per_year_names_arr.push(currentYear);

                    currentYear++;
                    per_year_arr.push(per_year_round);
                    total_return = total_return + parseFloat(per_year_round);

                }

                if (total_return > 0) {

                    //jQuery('#div_amount').show();

                    var deposit_amount_value = parseInt(dep);
                    total_deposit_res = total_deposit + deposit_amount_value;
                    per_year_round = parseInt(per_year_round);

                    jQuery('#total_deposit').text(total_deposit_res.toLocaleString());
                    jQuery('#total_returns').text(per_year_round.toLocaleString());

                    jQuery('#total_deposit_mobile').text(total_deposit_res.toLocaleString());
                    jQuery('#total_returns_mobile').text(per_year_round.toLocaleString());

                }

                var barColors = "blue";

                var ctx = document.getElementById('myChart').getContext('2d');

                // Create gradient
                var gradient = ctx.createLinearGradient(0, 0, 0, 350);
                gradient.addColorStop(0, 'rgb(14, 128, 231)');
                gradient.addColorStop(0.5, 'rgb(14 128 231)');
                gradient.addColorStop(1, 'rgb(54, 70, 232)');

                Chart.defaults.font.family = "Roboto";

                chartInstance = new Chart(ctx, {
                    type: "bar",
                    data: {
                        labels: per_year_names_arr,
                        datasets: [{
                            backgroundColor: gradient,
                            data: per_year_arr,
                            borderWidth: 1,
                            borderRadius: 20
                        }]
                    },

                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        layout: {
                            padding: {
                                top: 20 // Add padding to the top
                            }
                        },
                        plugins: {
                            datalabels: {
                                anchor: 'end',
                                align: 'end',
                                color: '#fff',
                                formatter: function (value) {
                                    return addThousandSeparator(value);
                                },
                                font: function (context) {
                                    var avgSize = Math.round((context.chart.height + context.chart.width) /
                                        2);
                                    var size = Math.round(avgSize / 32);
                                    size = size > 12 ? 12 : size; // setting max limit to 12
                                    return {
                                        size: size
                                    };
                                },
                            },
                            tooltip: {
                                enabled: false, // Disable tooltips
                            },
                            legend: {
                                display: false // Hide the legend
                            },
                            title: {
                                display: false // Hide the title
                            }
                        },
                        scales: {
                            x: {
                                grid: {
                                    display: false // Hide the grid lines for x-axis
                                },
                                ticks: {
                                    color: '#fff'
                                }
                            },
                            y: {
                                display: false
                            }
                        }
                    },
                    plugins: [ChartDataLabels]
                });
            } else {
                //jQuery('#error_msg').show();
            }

        }

        jQuery("#dep_plus").click(function () {

            var dep_val = jQuery('#deposit').val();
            if (dep_val == "") {
                dep_val = 0;
            }
            var res = parseInt(dep_val.replace(/,/g, ""));
            res = res + 500;
            jQuery('#deposit').val(res.toLocaleString());

            draw_chart();
        });

        jQuery("#dep_minus").click(function () {

            var dep_val = jQuery('#deposit').val();
            dep_val = parseInt(dep_val.replace(/,/g, ""));
            if (dep_val > 0) {
                res = (dep_val != 500) ? dep_val - 500 : 500;
                jQuery('#deposit').val(res.toLocaleString());
            }


            draw_chart();
        });

        jQuery("#month_plus").click(function () {

            var dep_val = jQuery('#monthly').val();
            if (dep_val == "") {
                dep_val = 0;
            }

            var res = parseInt(dep_val.replace(/,/g, ""));
            res = res + 500;
            jQuery('#monthly').val(res.toLocaleString());

            draw_chart();
        });

        jQuery("#month_minus").click(function () {

            var dep_val = jQuery('#monthly').val();
            dep_val = parseInt(dep_val.replace(/,/g, ""));
            if (dep_val > 0) {
                res = (dep_val != 500) ? dep_val - 500 : 0;
                jQuery('#monthly').val(res.toLocaleString());
            }

            draw_chart();
        });

        jQuery('.cls-initial-deposit').keyup(function (e) {

            draw_chart();

        });

        jQuery('.cls-monthly-deposit').keyup(function (e) {

            draw_chart();

        });



        // =================== counter ==============
         function animateCounter(el) {
      const duration = parseInt(el.getAttribute('data-duration'), 10);
      const toValue = parseFloat(el.getAttribute('data-to-value'));
      const fromValue = parseFloat(el.getAttribute('data-from-value'));
      const delimiter = el.getAttribute('data-delimiter');
      const isFloat = toValue % 1 !== 0;

      let startTimestamp = null;

      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const currentValue = fromValue + progress * (toValue - fromValue);

        const displayValue = isFloat 
          ? currentValue.toFixed(1) 
          : Math.floor(currentValue);

        el.textContent = delimiter
          ? displayValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, delimiter)
          : displayValue;

        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };

      window.requestAnimationFrame(step);
    }

    // document.addEventListener('DOMContentLoaded', () => {
    //   const counters = document.querySelectorAll('.counter-number, .counter');
    //   counters.forEach(animateCounter);
    // });
$(document).ready(function () {
    let animated = false;

    $(window).on('scroll', function () {
      const sectionTop = $('.start-journey').offset().top - $(window).scrollTop();

      if (sectionTop <= 0 && !animated) {
        $('.start-journey').find('.counter-number, .counter').each(function () {
          animateCounter(this);
        });
        animated = true;
      }
    });
  });


//   -----------------------------------------------------------
// ----------------------------------------------------------------
 jQuery(document).ready(function () {

            jQuery('#div_amount1').hide();

            draw_amount();

        });

        function draw_amount() {
            var dep = jQuery('#deposit').val();
            var per_month = jQuery('#monthly').val();

            jQuery('#div_amount1').hide();

            dep = parseInt(dep.replace(/,/g, ""));
            per_month = parseInt(per_month.replace(/,/g, ""));

            var total_return = 0;
            if (dep > 0 && per_month >= 0) {


                var portfolio_return = "0.056";

                var account_value = dep;

                portfolio_return = parseFloat(portfolio_return);


                var per_year = 0;
                for (let j = 1; j <= 12; j++) {
                    account_value = (account_value + per_month) * (1 + (portfolio_return / 12));


                }

                if (account_value > 0) {

                    var monthly_tot_al_dep = per_month * 12;
                    var total_depoit = monthly_tot_al_dep + dep;

                    var yearly_profit = account_value - total_depoit;

                    jQuery('#div_amount1').show();

                    monthly_return = (yearly_profit / 12);
                    daily_return = (yearly_profit / 365);

                    var per_year_round = account_value.toLocaleString('en-US', {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 0
                    });
                    monthly_return = monthly_return.toLocaleString('en-US', {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 0
                    });
                    daily_return = daily_return.toLocaleString('en-US', {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 0
                    });

                    yearly_profit = yearly_profit.toLocaleString('en-US', {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 0
                    });

                    // jQuery('#annaul_return').text(per_year_round);
                    jQuery('#annaul_income').text(yearly_profit);
                    jQuery('#monthly_return').text(monthly_return);
                    jQuery('#daily_return').text(daily_return);

                }

            } else {
                //jQuery('#error_msg').show();
            }

        }

        jQuery("#dep_plus1").click(function () {

            var dep_val = jQuery('#deposit').val();
            if (dep_val == "") {
                dep_val = 0;
            }

            var res = parseInt(dep_val.replace(/,/g, ""));
            res = res + 500;
            jQuery('#deposit').val(res.toLocaleString());

            draw_amount();
        });

        jQuery("#dep_minus1").click(function () {

            var dep_val = jQuery('#deposit').val();
            dep_val = parseInt(dep_val.replace(/,/g, ""));
            if (dep_val > 0) {
                res = (dep_val != 500) ? dep_val - 500 : 500;
                jQuery('#deposit').val(res.toLocaleString());
            }

            draw_amount();
        });

        jQuery("#month_plus1").click(function () {

            var dep_val = jQuery('#monthly').val();
            if (dep_val == "") {
                dep_val = 0;
            }
            var res = parseInt(dep_val.replace(/,/g, ""));
            res = res + 500;
            jQuery('#monthly').val(res.toLocaleString());

            draw_amount();
        });

        jQuery("#month_minus1").click(function () {

            var dep_val = jQuery('#monthly').val();
            dep_val = parseInt(dep_val.replace(/,/g, ""));
            if (dep_val > 0) {
                res = (dep_val != 500) ? dep_val - 500 : 0;
                jQuery('#monthly').val(res.toLocaleString());
            } else {
                jQuery('#monthly').val(0);
            }

            draw_amount();
        });

        jQuery('.cls-initial-deposit-inner').keyup(function (e) {

            draw_amount();

        });

        jQuery('.cls-monthly-deposit-inner').keyup(function (e) {

            draw_amount();

        });



// -----------------------------------------------------
// ----------------------------------------

$(document).ready(function() {
        // Initial state

        $(".nav-menu").click(function() {
            if ($(".mb-menu").is(":visible")) {
                // If mb-menu visible, hide it & toggle svg icons
                //   $(".mb-menu").slideUp(100).removeClass( "dis-flex-menu" );
                $(".mb-menu").addClass( "mb-menu-hide" ).removeClass( "dis-flex-menu");
                $(".close-menu").show();
                $(".open-menu").hide();
            } else {
                // If mb-menu hidden, show it & toggle svg icons
                $(".mb-menu").removeClass( "mb-menu-hide" ).slideDown(100).addClass( "dis-flex-menu" );
                $(".close-menu").hide();
                $(".open-menu").show();
            }
        });
    });
    
    
    // -----------------------------------------------------
    // ----------------------------------------

    document.getElementById('ast-scroll-top').addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth' // for smooth scrolling
    });
  });
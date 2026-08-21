$(function(){
    let timerId = null;
    let startTime = 0;
    let elapsedTime = 0;

    $("#stop").prop("disabled", true)
    $("#reset").prop("disabled", true)

    function updateDisplay(){
        const ms = Math.floor((elapsedTime % 1000) / 100);
        const totalSeconds = Math.floor(elapsedTime / 1000);
        const s = totalSeconds % 60;
        const m = Math.floor(totalSeconds / 60)%60;
        const h = Math.floor(totalSeconds / 3600);

        $("#hours").text(h)
        $("#minutes").text(m)
        $("#seconds").text(s)
        $("#milliseconds").text(ms)

    }

        $("#start").click(function(){
            startTime = Date.now() - elapsedTime;

            timerId = setInterval(function(){
                elapsedTime = Date.now() - startTime;
                updateDisplay();
            }, 100);

            $("#start").prop("disabled", true);
            $("#stop").prop("disabled", false);
            $("#reset").prop("disabled", false);
        });

        $("#stop").click(function(){
            clearInterval(timerId);

            $("#start").prop("disabled", false);
            $("#stop").prop("disabled", true);
            $("#reset").prop("disabled", false);
        });

        $("#reset").click(function(){
            clearInterval(timerId);
            elapsedTime = 0;
            updateDisplay();

            $("#start").prop("disabled", false);
            $("#stop").prop("disabled", true);
            $("#reset").prop("disabled", true);
        });

});
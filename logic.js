


    let display = document.getElementById("display");

    function addValue(value){
      display.value += value;
    }

    function clearDisplay(){
      display.value = "";
    }

    function calculate(){
      try{
        display.value = eval(display.value);
      }
      catch{
        display.value = "Error";
      }
    }



    let seconds = 0;
    let minutes = 0;
    let hours = 0;

    let timer = null;

    function updateTime(){

      seconds++;

      if(seconds == 60){
        seconds = 0;
        minutes++;
      }

      if(minutes == 60){
        minutes = 0;
        hours++;
      }

      let h = String(hours).padStart(2,'0');
      let m = String(minutes).padStart(2,'0');
      let s = String(seconds).padStart(2,'0');

      document.getElementById("time").innerText = `${h}:${m}:${s}`;
    }

    function startTimer(){

      if(timer !== null) return;

      timer = setInterval(updateTime,1000);
    }

    function stopTimer(){
      clearInterval(timer);
      timer = null;
    }

    function resetTimer(){

      stopTimer();

      seconds = 0;
      minutes = 0;
      hours = 0;

      document.getElementById("time").innerText = "00:00:00";
    }
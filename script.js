let input = document.getElementById("input");
        let btn = document.getElementById("btn");
        let clear = document.getElementById("clear");
        let list = document.getElementById("list");

        let data = [];

        function sapa(){
          if (input === ""){
            list.innerText = "jangan kosonng";
          } else {
            list.innerText = "welcome" + input;
          }
        }

        btn.addEventListener("click", function(){
            sapa();
        })
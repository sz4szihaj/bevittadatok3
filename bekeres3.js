
        function bekuld(){
            let nev=document.getElementById("nev").value;
            let isz=document.getElementById("isz").value;
            let telepules=document.getElementById("telepules").value;
            let utca=document.getElementById("utca").value;
            let hazsz=document.getElementById("hazsz").value;
            // console.log(nev)
            // console.log(isz)
            // console.log(telepules)
            // console.log(utca)
            // console.log(hazsz)
            
            
            
            localStorage.setItem("telep",telepules)
            localStorage.setItem("utca",utca)
            localStorage.setItem("hsz",hazsz)

            let ujnev = "nincs adat"
            if(nev==""){
                localStorage.setItem("name",ujnev)             
            }
            else{   
                localStorage.setItem("name",nev)
            }
            

            let ujiszam = "nincs adat"
            if(isz==""){
                localStorage.setItem("iszam",ujiszam)
            }
            else{
                localStorage.setItem("iszam",isz)
            }
            
            let ujtelep = "nincs adat"
            if(telepules==""){
                localStorage.setItem("telep",ujtelep)
            }
            else{
                localStorage.setItem("telep",telepules)
            }
            

            let ujutca = "nincs adat"
            if(utca==""){
                localStorage.setItem("utca",ujutca)
            }
            else{
                localStorage.setItem("utca",utca)
            }
            
            let ujhsz = "nincs adat"
            if(hazsz==""){
                localStorage.setItem("hsz",ujhsz)
            }
            else{
                localStorage.setItem("hsz",hazsz)
            }
            
            
            
           
            const tartalom=document.getElementById("tartalom")
            tartalom.innerHTML=`
            <p>Név: ${localStorage.getItem("name")}</p>
            <p>Irányítószám: ${localStorage.getItem("iszam")}</p>
            <p>Település: ${localStorage.getItem("telep")}</p>
            <p>Utca: ${localStorage.getItem("utca")}</p>
            <p>Házszám: ${localStorage.getItem("hsz")}</p>
        
            `
            
        }

        
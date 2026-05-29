let imagenes = document.getElementsByClassName('I');
            let img = 0;

            function finicio(){
                for(i=1; i<imagenes.length; i++){
                imagenes[i].style.display='none';
    
                }
                 setTimeout("pasarImagenes()",1000); 
            }
            function fpasar(){
                imagenes[img].style.display='none';
 
                if (img == imagenes.length - 1) {
                    img = 0;
                } else {
                    img++;
                    
                }

                imagenes[img].style.display='';

                 setTimeout("pasarImagenes()",1000); 
               
            }

            function fañadir(){
                let mob = document.getElementById("mob").value;
            }

            function fmoddia(){
                document.getElementById('estilos').href = '../Css/CSS_Mobs.css'
            }
            function fmodnoche(){
                document.getElementById('estilos').href = '../Css/CSS_Mobs_Noche.css'
            }
            window.addEventListener('load', function(){
                let modoGuardado = localStorage.getItem('modo_pagina');
                if (modoGuardado === 'noche'){
                    document.getElementById('estilos').href = '../Css/CSS_Mobs_Noche.css';
                } else {
                    document.getElementById('estilos').href = '../Css/CSS_Mobs.css';
                }
            });
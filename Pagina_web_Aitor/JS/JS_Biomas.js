            function fmoddia(){
                document.getElementById('estilos').href = '../Css/CSS_Biomas.css'
            }
            function fmodnoche(){
                document.getElementById('estilos').href = '../Css/CSS_Biomas_Noche.css'
            }
            window.addEventListener('load', function(){
                let modoGuardado = localStorage.getItem('modo_pagina');
                if (modoGuardado === 'noche'){
                    document.getElementById('estilos').href = '../Css/CSS_Biomas_Noche.css';
                } else {
                    document.getElementById('estilos').href = '../Css/CSS_Biomas.css';
                }
            });

            document.getElementById('buscador').addEventListener('input', function(){
                let texto = this.value.toLowerCase().trim();
                let bloques = document.querySelectorAll('.imagenes h3');
                let encontrados = 0;

                bloques.forEach(function(h3){
                    let img = h3.nextElementSibling;
                    let p   = img ? img.nextElementSibling : null;

                    let coincide = h3.textContent.toLowerCase().includes(texto) ||
                                (p ? p.textContent.toLowerCase().includes(texto) : false);

                    h3.style.display  = coincide ? '' : 'none';
                    if (img) img.style.display = coincide ? '' : 'none';
                    if (p)   p.style.display   = coincide ? '' : 'none';

                    if (coincide) encontrados++;
                });

                document.getElementById('sinResultados').style.display = (encontrados === 0 && texto !== '') ? '' : 'none';
            });